# Migo 作品集 Astro MVP

状态：2026-12-09 已推送源码至 `Migo1203/migo-portfolio` 的 `codex/astro-mvp-20261209` 分支，供浏览审阅。该分支不触发现有 GitHub Pages 部署；线上仍为线框审阅 V03。此 MVP 不代表视觉定稿、整站验收或正式上线。

首轮中文浏览版采用「Sommerseth 分析驱动首页 V01」A 版作为视觉起点。首页 Hero 用灰白底、黑字、钴蓝块状图形、网格与选择框表达画板，精选项目图片从首页下方开始展示。

## 本地启动

需要 Node.js 22.23.4 或更高版本、npm，以及 Python 3.9 或更高版本。命令从网站仓库根目录执行。Windows 上如果默认 `python` 指向系统占位程序，将 `MIGO_PYTHON` 设为实际的 Python 可执行文件路径。

```powershell
npm ci --prefix mvp
$env:ASTRO_TELEMETRY_DISABLED = '1'
npm run build --prefix mvp
npm run preview --prefix mvp -- --host 127.0.0.1 --port 4182
```

访问 [本地首页](http://127.0.0.1:4182/migo-portfolio/)。实时改稿用 `npm run dev --prefix mvp -- --host 127.0.0.1 --port 4182`。构建输出位于 `mvp/dist/`，沿用 GitHub Pages 的 `/migo-portfolio/` 路径前缀。当前 Pages 继续提供[交互审阅 V03](https://migo1203.github.io/migo-portfolio/)。

## 页面与维护入口

| 页面 | 内容 | 维护入口 |
| --- | --- | --- |
| 首页 `/` | Hero、个人介绍、精选作品、联系入口 | `src/pages/index.astro`、`src/components/Hero.astro` |
| 项目档案 `/projects/` | NED 与小度音箱的完整案例入口 | `src/pages/projects/index.astro`、`src/site.ts` |
| NED `/projects/ned/` | 用户指定的 V03 个人网站审阅版 | `src/pages/projects/ned.astro`、[`首屏A.html`](../UI设计/NED网页展示/V03/首屏A.html) |
| 小度音箱 `/projects/xiaodu/` | 生活场景、商品图组、三种海报画幅 | `src/pages/projects/xiaodu.astro`、[展示规划](小度音箱展示页规划.md) |
| 联系 `/contact/` | 公开 GitHub 链接及待补充的联系邮箱 | `src/pages/contact.astro` |

通用导航、页脚和基础页面信息位于 `src/layouts/Site.astro`，色彩、间距和字体栈集中在 `src/styles/site.css`。Astro 使用静态输出，配合 CSS 与少量 TypeScript 脚本。

桌面在首页顶部点击 **Projects** 时，原画板居中拉远，随后横移，再放大项目画板。窄屏、首页已滚动和启用「减少动态效果」时使用普通导航。

NED 使用 `首屏A.html?embed=site` 和原有相对资源。`prepare:ned` 调用网站现有的发布脚本复制经过检查的案例文件，Astro 外层负责同步嵌入高度、章节定位和大图开关后的滚动。`首屏A_独立审阅.html` 保留作为对照稿。

## 本轮验证与后续

- `npm run build` 通过。旧发布包的 88 个文件逐一比对一致，Astro 中的 85 个 NED 文件与旧发布包相同。
- Chrome 实测 1440、1024、820、768、390 和 320px 的首页及项目档案。检查键盘跳转、桌面转场、手机导航、减少动态效果、返回浏览、联系页和 404。
- NED 在 1440 和 390px 检查了封面位置、图片加载、昼夜选择、参考色、八图大图查看与 Esc、Listing 往返、品牌故事、高级 A+、Banner 和复盘。
- 后续内容包括正式联系邮箱、PA 案例和英文页面。B03 作为独立视觉迭代继续审阅。
