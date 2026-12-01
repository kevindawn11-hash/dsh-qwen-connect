# dsh-qwenwork-connect-patched

`dsh-qwenwork-connect` **1.2.1** 的兼容性修补 fork，只改一处：恢复 `ImageRequestTarget.maxBytes`，让插件在 DSH **0.2.2-rc.5**（当前桌面稳定版）上带图请求不再必失败。

**原作者：[AaIchhe](https://github.com/AlaIchhe)**（[AlaIchhe/dsh-qwenwork-connect](https://github.com/AlaIchhe/dsh-qwenwork-connect)）。
本 fork 的全部代码、架构与文档均出自原作者；本仓库只做下述一处兼容性修补，不改变任何功能行为，MIT 许可与版权声明原样保留。
维护者：[kevindawn11-hash](https://github.com/kevindawn11-hash)。

## 版本历史

| 版本 | 内容 |
| --- | --- |
| `1.2.1` | 上游原版（AaIchhe），发布于 npm，2026-11-29 |
| `1.2.1-patched.1` | 本 fork 首版：`imageRequestTarget()` 三键双写，修复 0.2.2 稳定线带图必失败 |
| `1.2.1-patched.2` | 补充 fork 声明与原作者署名；`package.json` 的 `repository`/`homepage`/`bugs` 指向本仓库，新增 `contributors`，`files` 纳入 `PATCH.md`。**代码与 .1 完全相同** |

## 为什么

上游 v1.0.2（commit `8376d51`，为修 [issue #5](https://github.com/AlaIchhe/dsh-qwenwork-connect/issues/5)）把 `imageRequestTarget()` 单向切换到 DSH 0.2.3 的字段形状，删掉了 0.2.2 仍在强制校验的 `maxBytes`。

两条宿主线的契约是互斥的：

| 宿主版本 | `ImageRequestTarget` | 宿主侧校验 |
| --- | --- | --- |
| `<= 0.2.2-rc.5` | `{ width, height, maxBytes }` | `checkedInteger(target.maxBytes, "Image request maxBytes")` |
| `>= 0.2.3-alpha.1` | `{ width, height, maxImageBytes, imageTargetBytes }` | 校验 `maxImageBytes` + `imageTargetBytes`，且要求 `imageTargetBytes <= maxImageBytes` |

所以在 0.2.2-rc.5 上，`readRequestImageFile()` 第一行的 `validateTarget()` 就抛：

```
Image request maxBytes must be a positive integer.  (INVALID_ATTACHMENT_REF)
```

触发面比"视觉模型"更宽：`isVl` 取自 `entry?.supportsImages ?? true`，未知模型默认为 `true`，因此任何**非视觉**模型只要会话历史里还有图片，也会走进同一条路径。

## 改了什么

`src/host/adapter.ts` 的 `imageRequestTarget()`：

```diff
     return {
       width,
       height,
+      // DSH <= 0.2.2-rc.5 validates `maxBytes`; DSH >= 0.2.3-alpha.1 validates
+      // `maxImageBytes` + `imageTargetBytes`. Each host ignores keys it does not
+      // know, so emitting all three keeps one build working on either line.
+      maxBytes: perImageMax,
       maxImageBytes: perImageMax,
       imageTargetBytes: perImageMax,
     };
```

两个宿主都忽略自己不认识的键，所以同时输出三个键即可让同一份构建同时工作；`imageTargetBytes === maxImageBytes` 满足 0.2.3 的软目标约束。

`dist/host/index.js` 已按同一处改动修补（`2211-2218` 行）。`dist` 是运行时真正加载的产物，`src` 是从发布包 sourcemap 还原的源码，仅供对照与后续重建。

## 怎么用

```bash
dsh plugin --profile desktop add file:D:/千问办公/dsh-qwenwork-connect
```

或在 profile 的 `package.json` 里把依赖改成：

```json
"dsh-qwenwork-connect": "file:D:/千问办公/dsh-qwenwork-connect"
```

改完必须重启 DSH。

## 已验证 / 未验证

**契约层（可复现）**：从官方 `app.asar` 抽出宿主真实的 `@deepseek-ai/dsh-attachment-local@0.2.2-rc.5`，按其 `lib/index.js:754-762` 的 `validateTarget()` 逐行复刻校验逻辑，喂给本 fork `imageRequestTarget()` 的真实返回值：

```
target = {"width":2364,"height":1773,"maxImageBytes":1048576,"maxBytes":1048576,"imageTargetBytes":1048576}
0.2.2-rc.5 validateTarget: PASS
0.2.3-alpha.x contract:  PASS
```

对照组（上游 1.2.1 原样形状，无 `maxBytes`）：

```
upstream 1.2.1 shape on 0.2.2-rc.5: FAIL -> Image request maxBytes must be a positive integer. | code=INVALID_ATTACHMENT_REF
```

**运行时层**：已在本机把两个 profile（desktop / web）的依赖从 npm `^1.2.1` 换成 `file:D:/千问办公/dsh-qwenwork-connect`，重启后宿主加载的是本仓库产物——`dist/host/index.js` 的 sha256 在三处（仓库、desktop、web）均为 `39723fab0cc7763b7621401d02579708196685d69f3d5b0bf0c7429778dba8a9`，插件路由 `/plugins/dsh-qwenwork-connect/status` 返回 200 且账号态正常。

**未验证**：没有真实带图往返的自动化用例。`validateTarget()` 之后还有 `probeImage` → 编码阶梯 → base64 装箱，这些环节的签名与字段已逐项比对，但真机带图请求仍需人工确认。

**注意**：`file:` 依赖是**整树复制**而非软链，改仓库代码后必须重新 `pnpm install` 才生效。

## 上游状态

`AlaIchhe/dsh-qwenwork-connect` 的 [issue #5](https://github.com/AlaIchhe/dsh-qwenwork-connect/issues/5) 是**反方向**的报告（0.2.3 上缺新字段），已 closed。本仓库针对的是那次修复引入的稳定线回归，尚未向上游提交 issue 或 PR。

如果上游愿意采用，最小改动就是上面那段 diff——两个宿主都忽略未知键，因此对 0.2.3 方向零风险。

## 许可

与原包一致，MIT。原始版权归原作者 **AaIchhe** 所有，见 `LICENSE` 与 `THIRD-PARTY-NOTICES.md`。
本 fork 的修补部分同样以 MIT 发布。

## 如何反馈

本 fork 只维护这一处兼容性修补。**功能问题、新特性请提给上游** [AlaIchhe/dsh-qwenwork-connect](https://github.com/AlaIchhe/dsh-qwenwork-connect)。
只有当问题明确是"0.2.2 稳定线上带图失败"时，才提到本仓库。
