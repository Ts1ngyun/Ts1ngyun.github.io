# 终末地官网设计研究 · Portfolio

2026-12-12（上海），研究对象为鹰角《明日方舟：终末地》中文官网。以下图像仅用于分析版式与交互，版权归原权利人，项目页面不引用这些截图。[官方世界观章节](https://endfield.hypergryph.com/#lore)

## 采集与验证

环境未检出 Firecrawl MCP、CLI 或已配置的 Key。使用官方云 API v2 的匿名 scrape，请求 HTML、screenshot，等待 3 秒。HTTP 200，HTML 共 629,205 个字符，获得 135 个 SVG、3 个 video 和 1 个 canvas 元素。服务返回的最终 URL 是 #home，截图也是首页。追加浏览器 action 的请求被 Firecrawl 区域权限拒绝。详见 [响应摘要](firecrawl.json)、[云端截图](firecrawl.jpg) 和 [API 文档](https://docs.firecrawl.dev/features/scrape)。

本机 Playwright 1.62.1 / Chromium 在 1440×900 及触屏模拟 390×844，等待脚本和主要素材加载，再通过章节导航或 hashchange 切换。世界观截图确认出现帝江号、英文名与结构图，桌面 scrollY 为 1810。角色、首页、影像也逐章检查。

| 章节 | 桌面 | 手机 | 观察 |
|---|---|---|---|
| 首页 | [截图](desktop-home.jpg) | [截图](mobile-home.jpg) | 横向插画铺满右侧，白色侧栏隔离控制；手机裁出纵向人物构图，将下载入口置于图下。 |
| 干员 | [截图](desktop-operator.jpg) | [截图](mobile-operator.jpg) | 白底与纯黄矩形构成基准面，人物轮廓跨越平面。桌面低位密排资料，手机给角色整行宽度，缩略选择器落在下方。 |
| 世界观 | [截图](desktop-lore.jpg) | [截图](mobile-lore.jpg) | 深色暗场里，点状结构占左、坐标圆弧提示旋转空间，标题、对象切换与短说明靠右。手机改为结构、标题、选择、文字的纵向顺序。 |
| 影像 | [截图](desktop-information.jpg) | [截图](mobile-information.jpg) | 运动背景裁为整章画面，下方较小的影像索引承担选择职责；黄条只提示当前项。 |
| 导航 | [悬停](desktop-navigation.jpg) | [展开](mobile-navigation.jpg) | 桌面侧轨受空间约束而缩为符号，悬停后出现文字。手机独立白色菜单层，当前行用黄色贯穿。 |

## 字体、材料与运动

世界观的英文对象名采用 Gilroy-Light，1440px 宽时测得 67.5px；章节中文标题约 27px，灰色说明 13.5px。数字、英文对象名、中文正文分别承担定位、识别、解释。黑白底随章节变化，黄约为 rgb(255,240,0)。细线、边界和空隙划分编辑层级。导航图标／辅助文字的变色、横移和透明度过渡约 0.2–0.3s。滚轮一次从 #lore 到 #information，scrollY 由约 1810 增至 2600。锚点标识参与长文档的位置同步。[交互测量](interaction.json)

命中测试识别到世界观 canvas 的 data-engine 为 Three.js r178；影像章节直接命中 video，切章后可观察到暂停状态变化。SVG 用于轮廓与界面符号。上述证据不能单独确认每个像素所用的着色或渲染管线。

## 在本站的应用

研究区沿用个人网站原有的深色背景、系统字体与蓝色链接，通过细分隔线和较窄正文呈现两份公开研究。项目的补充材料靠近原有预览，标题、简介与链接在手机上按阅读次序排列。参考站的截图仅作为本目录中的观察记录。
