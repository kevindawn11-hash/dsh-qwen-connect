# dsh-qwenwork-connect-patched

`dsh-qwenwork-connect` **1.2.1** 的本地修补版，只改一处：恢复 `ImageRequestTarget.maxBytes`，让插件在 DSH **0.2.2-rc.5**（当前桌面稳定版）上带图请求不再必失败。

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

- 已验证：同一份 target 形状在 0.2.2-rc.5 与 0.2.3-alpha.3 的两套 `validateTarget` 下都通过；上游 1.2.1 原样在 0.2.2-rc.5 上复现该报错。
- 未验证：没有真实带图往返的自动化用例。宿主 0.2.2-rc.5 的整条图片链路（`validateTarget` → `probeImage` → 编码 → base64 装箱）逐项比对过签名与字段，但真机带图请求仍需人工确认。

## 上游状态

`AlaIchhe/dsh-qwenwork-connect` 的 [issue #5](https://github.com/AlaIchhe/dsh-qwenwork-connect/issues/5) 是**反方向**的报告（0.2.3 上缺新字段），已 closed。本仓库针对的是那次修复引入的稳定线回归，尚未向上游提交。

## 许可

与原包一致，MIT。原始版权归 `AaIchhe`。
