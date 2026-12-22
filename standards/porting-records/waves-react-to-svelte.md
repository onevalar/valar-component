# DistortionWave：React → Svelte

2026-12-22，Amp，规范 1.0，未独立审阅，部分验收。来源 [Libraries.dev](https://github.com/Jakubantalik/Libraries.dev/tree/d25a1ec56affa146096b509626b2eb87ce8d1587/packages/distortion-waves/src) 0.1.0，MIT © 2026 Jakub Antalik。目标 `docs/src/lib/registry/ui/distortion-waves`，Svelte 5.57.2，入口保留许可。SDK beta.17 无对应的 DOM 快照和 WebGL 转场引擎。

| React 能力 | Svelte 表达 | 验收 |
| --- | --- | --- |
| 两层视图、按钮浮层 | children、revealedContent、overlay snippets；浮层不参与快照 | 两侧 380 × 447，按钮 338 × 48；320 px 窄栏无横向溢出 |
| revealed、source、focus、waveStyle | 绑定真实按钮，以按钮边界为起点；官网默认 orientation 为 0，组件自身默认仍为 0.5 | 确认后向上推进，成功层显示，Done 反向恢复；不发请求 |
| scrub、减动 | 非零进度在示例中优先于播放；归零交还控制。组件接受 0、1 或 null | Home、正反向终点及模拟减动触控已验 |
| 引用与生命周期 | bind:this 暴露 play、reverse、reset、prepare、element、controller；卸载销毁控制器 | 多次切换无页面异常；中途反转、后台恢复及快照异常路径待测 |

官网与本地分别在动画起点、200 ms、820 ms 和完成后取帧，核对文字色散、彩色波峰和成功层。取帧前等待快照准备，未比较首次点击的加载耗时。修复快照丢失零宽边框导致的文字白框；独立安装测试用仅左侧有 1 px 白边的黑块，确认其余三边保持黑色。

控制器管理透明度和可访问状态，`onFinish` 仅在终点触发，不双向写回。服务端只输出初始层，浏览器接管画布。未覆盖自定义捕获、全部调色与方向、RTL、实体手机、跨浏览器性能。见[集成验收](libraries-effects.md)。
