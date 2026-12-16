# 小克 30 秒剪完一条片

[MotionFace 参考片段](https://motionface.cc/?recording=bfa66bb1-df13-4166-88a0-54a8b7fd531f) 的独立 Remotion 重绘。1920 × 1080，900 帧。用可编辑的画布路径重画界面、角色和素材。镜头以手机中心为锚点，角色手臂与工具共用同一个目标位置，素材栏、播放器和时间线复用同一组绘制函数。

| 时间 | 动作 |
| --- | --- |
| 0–5 秒 | 输入代码，剪辑台展开，小克落地后把四条素材甩入时间线 |
| 5–9 秒 | 拉动播放头，拉面失焦，剪掉废片并合拢间隙 |
| 9–12 秒 | 拖入转场，手机画面旋转切换、放大和色差闪切 |
| 12–16 秒 | 字幕逐字出现，小克跳上撤销键，画面盖上已修正印章 |
| 16–20 秒 | 调节闪光、饱和度和缩放，戴上墨镜 |
| 20–24 秒 | 标记音乐节拍，踩点跳向导出按钮 |
| 24–30 秒 | 导出卡住后撞头，播放回顾并写完便签 |

`title` 控制尾部标签，`model` 控制便签和署名文字。可在 `paint.js` 调整镜头关键帧及动作轨迹。帧号从 0 开始。

## 预览与导出

使用 Node.js 22 或更新版本，在仓库根目录执行以下命令。

```sh
npm ci
npm start
# 另开终端导出 out.mp4
npm run render
```

macOS 上如默认 Headless Shell 退出，可使用本机 Chrome，已用此命令验证。

```sh
npm run render -- --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

## 复用

在 Studio 修改 Scene 的 props，或编辑 src.jsx 中的 defaultProps。paint.js 导出的 paint(context, seconds, options) 可单独调用，调用方需提供原尺寸 2D 画布并在每帧前后保存和恢复上下文。30 fps，无声，无需原视频或网络资源。字体使用系统回退，建议安装中文字体。图形、字形与镜头轨迹为近似还原。
