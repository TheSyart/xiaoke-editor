# 小克 30 秒剪完一条片

[MotionFace 参考片段](https://motionface.cc/?recording=bfa66bb1-df13-4166-88a0-54a8b7fd531f) 的独立 Remotion 重绘。1920 × 1080，900 帧。米白底色、墨线、朱红角色和薄荷色控件。0–2 秒输入代码并展开剪辑台，2–10 秒拖片和删废片，10–16 秒加转场、字幕与撤销，16–24 秒推近滑杆、调色和裁音频，24–30 秒导出并转入便签结尾。可修改 title（结尾标签）和 model（便签文字）。角色、食物、夜景和时间线都由几何图形重绘。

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
