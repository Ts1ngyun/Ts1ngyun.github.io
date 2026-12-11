# Portfolio · 原版风格修订验收

第一轮将原桌面、语言建筑、项目卡与主分支逐项对照，发现 3D 建筑铭牌对比度偏低；第二轮调整铭牌后复查，并在手机测试中发现语言和资源链接的点击区域较窄。最终版扩大了热区、修正控件的可读名称，并验证键盘导航的焦点与动态时钟。

| 版本 | 桌面 1440×900 | 手机 390×844 |
|---|---|---|
| 原版 | [桌面全页](baseline/1440x900.webp) | [手机全页](baseline/390x844.webp) |
| 第一轮 | [桌面全页](first/1440x900.webp) | [手机全页](first/390x844.webp) |
| 第二轮 | [桌面全页](second/1440x900.webp) | [手机全页](second/390x844.webp) |
| 最终版 | [桌面全页](final/1440x900.webp) | [手机全页](final/390x844.webp) |

## 最终七档截图

[1920×1080](final/1920x1080.webp) · [2560×1440](final/2560x1440.webp) · [1440×900](final/1440x900.webp) · [1280×720](final/1280x720.webp) · [768×1024](final/768x1024.webp) · [390×844](final/390x844.webp) · [375×667](final/375x667.webp)

## 实测记录

桌面 1440px、平板 768px、手机 390px 的首屏标题与主体通过同视口布局对照。核对了边界框、字号、字体、颜色及背景。完整页面另在七档 Chromium 视口和两档 WebKit 视口渲染。

[首屏原版与本次并排对照、功能与性能报告](acceptance/README.md) · [逐元素布局测量](acceptance/geometry.json) · [独立评审](review.md)

[上一套独立视觉提案的历史验收](https://github.com/Ts1ngyun/Ts1ngyun.github.io/tree/648c071fa446d956f10605864fd894430975c167/docs/qa)
