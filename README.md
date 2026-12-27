<p align="center">
  <a href="https://linjunwu985-alt.github.io/hmi-skill-gallery/">
    <img src="og-cover.jpg" alt="HMI 技能图鉴 · 十门手艺，一屏一门" width="100%">
  </a>
</p>

# HMI 技能图鉴 · 十门手艺，一屏一门

**10 门车载 HMI 核心技能，一屏只看一门。** 每门配一张原创绘制的 SVG 主视觉图版、三条方法要点、4 个编辑精选项目，以及按方向整理的全部真实项目参考。

- 在线网站：<https://linjunwu985-alt.github.io/hmi-skill-gallery/>
- 源码仓库：<https://github.com/linjunwu985-alt/hmi-skill-gallery>
- 内容来源：[HMI Folio · 全球车载设计师作品集](https://linjunwu985-alt.github.io/hmi-folio/)（2026-12-13 快照）
- 设计语言参考：[LINJUN Blog](https://wulinjun007.github.io/linjun-blog/)（钴蓝极简、编辑式大标题、左侧进度刻度、页脚描边字标）

![HMI 技能图鉴首页预览](preview.jpg)

## 一屏讲一门技能

- **封面**：一句主张「十门手艺，一屏一门。」、一句说明、两个行动按钮，右侧是三张原创图版叠成的展台。
- **逐门浏览**：10 门技能各占一屏。左栏只放编号、技能名、一句主张、说明、三条方法要点、统计数字和两个按钮；右栏是一张 1200×800 的原创主视觉、图版说明与 4 个编辑精选项目。奇偶屏左右交替。
- **主视觉**：10 张图版全部为本项目绘制的独立 SVG 文件（`assets/art/*.svg`），不是截图，也不是 AI 生成图；每张都按对应技能单独构图（双环仪表、长屏桌面、AR 抬头显示、五屏角色图、缓动曲线与时间线、图标与令牌规范、语音光环、感知目标框、路线导航、研究墙）。
- **全部相关项目**：每屏主按钮打开该技能的完整项目清单（如仪表 68 条、中控 145 条），可按设计师、品牌或项目名即时筛选；编辑精选置顶并标注，其余按公开关系（车企经历 → 合作项目 → 项目署名 → 供应商专题 → 个人概念）排序。
- **大图灯箱**：点任意图版放大查看，`←` `→` 或滑动切换十张图版，`Esc` 关闭。
- **技能地图**：最后一屏是 10 行纯文字索引。点行跳到对应屏，点右侧列表图标展开该技能的全部项目。
- **主题**：默认深色，可一键切换到浅色，选择写入 `localStorage`。
- **键盘**：`J` / `K` 切换下一门 / 上一门技能；灯箱内 `←` `→` 切换、`Esc` 关闭。

## 10 门技能

统计口径：HMI Folio 中 `kind = 项目` 且带该方向标签的记录，按项目 URL 去重。

| # | 技能 | 英文 | 领域 | 相关项目 | 设计师 | 品牌 | 编辑精选（节选） |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| 01 | 仪表 | Instrument Cluster | 视觉 · Display | 68 | 48 | 36 | BMW iDrive 5 · Corvette CX · Honda Prologue 与 Acura ZDX 仪表 |
| 02 | 中控 | Center Display | 界面 · Interface | 145 | 102 | 67 | 小鹏 P7 · Xmart OS · 阿维塔 OS · Porsche Driver Experience |
| 03 | HUD | Head-Up Display | 视野 · Vision | 14 | 13 | 12 | Corvette 赛道座舱与 HUD · Lotus Eletre · Super Duty AR 抬头显示概念 |
| 04 | 多屏 | Multi-Screen | 架构 · Architecture | 69 | 55 | 37 | 蔚来 ES8 座舱架构 · 奔驰 VLE 后排影院与分屏 · 领克 900 后排控制屏 |
| 05 | 动效 | Motion & Feedback | 节奏 · Rhythm | 37 | 32 | 27 | Gravity 动效规范与交互原型 · 集度 01 · Honda Super-ONE 仪表动效 |
| 06 | 设计系统 | Design System | 规范 · System | 60 | 46 | 39 | MB.OS Main Icons · 阿维塔 OS · 小鹏 P7 Xmart OS |
| 07 | 语音 | Voice & Multimodal | 对话 · Dialogue | 16 | 15 | 13 | Star × NIO · NOMI · 你好小沃 Volvo VPA · Audi Q6 Interactive Discovery |
| 08 | 辅助驾驶 | Assisted Driving | 信任 · Trust | 28 | 22 | 23 | 集度 01 辅助驾驶状态与视觉语言 · Cruise Bolt 与 Origin · 小米汽车辅助驾驶 UX |
| 09 | 导航 | Navigation & Map | 路径 · Wayfinding | 28 | 26 | 23 | Air 车载导航从概念到量产 · Charge Assist 公共充电流程 · Google Maps 车机集成 |
| 10 | 研究 | Research & Concept | 方法 · Method | 91 | 77 | 47 | BMW Advanced Design · 蔚来 ES8 座舱架构 · GEN.TRAVEL |

同一项目可能同时属于多个技能，所以各行相加（556 条）大于去重后的 251 条独立项目链接。

## 视觉系统

沿用 `linjun-blog` 的 Cobalt Kinetic Minimalism：

- 主强调色 `#2338c9`（深色模式提亮为 `#809aff`），中性底色 `#fafaf9` / `#090a0e`。
- 自托管 Roboto Variable（拉丁字符），中文回退到 PingFang SC / Hiragino Sans GB / Microsoft YaHei。
- 72px 固定导航 + 滑动胶囊高亮；桌面端（≥1360px）左侧 12 格进度刻度；右下角回到顶部按钮。
- 无第三方脚本、无外部字体请求、无追踪；全部为静态文件，不需要构建即可浏览。

## 文件结构

```text
index.html                 页面骨架（封面、导语、面板容器、技能地图、关于、页脚、弹层、灯箱）
assets/css/styles.css      全部样式（主题变量、响应式、动效）
assets/js/data.js          生成的数据（window.HMI_ATLAS）
assets/js/app.js           渲染与交互（10 屏、导航、筛选弹层、灯箱、键盘）
assets/art/*.svg           10 张原创主视觉图版（1200×800）
assets/fonts/              自托管 Roboto Variable（woff2）
data/source-people.json    HMI Folio 快照（287 条记录）
scripts/skills.config.mjs  10 门技能的编辑文案与精选项目
scripts/build-data.mjs     由快照生成 assets/js/data.js
scripts/art-lib.mjs        SVG 绘制辅助函数
scripts/plates-a.mjs       图版 01–05（仪表 / 中控 / HUD / 多屏 / 动效）
scripts/plates-b.mjs       图版 06–10（设计系统 / 语音 / 辅助驾驶 / 导航 / 研究）
scripts/generate-art.mjs   生成 10 张 SVG 到 assets/art/
og-cover.jpg / preview.jpg 社交分享封面与首页预览
404.html / robots.txt / sitemap.xml / llms.txt / favicon.svg / .nojekyll
```

## 数据与重新生成

数据快照来自 `hmi-folio` 的 `data.js`（2026-12-13），已提取为 `data/source-people.json`。需要 Node.js ≥ 22，无需安装依赖：

```sh
# 重新生成 assets/js/data.js（统计数字、精选匹配、全部项目清单）
node scripts/build-data.mjs

# 重新生成 10 张原创 SVG 主视觉
node scripts/generate-art.mjs
```

- 本地预览：在本目录运行 `python3 -m http.server 8000`，打开 `http://localhost:8000/`。
- 部署：GitHub Pages 从 `main` 分支根目录发布（纯静态）。

## 收录与版权

- 主视觉图版 `assets/art/*.svg` 为本站原创绘制的概念示意，不代表任何品牌实车界面，与任何车企或设计师无关。
- 每门技能的要点文案是编辑整理的学习线索；项目标题、设计师、品牌、项目说明与链接来自 HMI Folio 的公开目录（`kind = 项目`），点击均直达原作者页面，作品版权归各自权利人所有。
- 原目录说明：HMI Folio 的信息来自公开作品页与作者自述，未逐人求证现职；外部链接与页面可能随时间改变。
