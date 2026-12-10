# Migo 个人网站｜Lucenta 样稿

本样稿以 [Lucenta v1.0.0](https://github.com/xocothemes/lucenta/releases/tag/v1.0.0) 为底座，沿用原模板的排版、导航、项目列表和动效。PA 暂停，样稿使用现有 NED 与小度内容。模板与第三方资源许可见 [LICENSE](LICENSE)。

## 本地预览

从 `lucenta-preview` 目录运行。需要 Node.js 22.12 或以上版本，以及 Python 3.9 或以上版本。开发和构建均使用上一级仓库的发布脚本准备 NED 资源。Windows 上 `python` 不在 PATH 时可先设置 `$env:MIGO_PYTHON` 为 Python 可执行文件的绝对路径。

```powershell
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4186
```

[打开本地首页](http://127.0.0.1:4186/migo-portfolio/)。编辑时可用 `npm run dev -- --host 127.0.0.1 --port 4186`。

## 内容与维护入口

- `src/config/home.ts` 管理品牌标语、首页介绍、品牌主张、能力范围和工作方式。Hero 胶囊用两帧 Migo 文字，项目画面从首屏下方开始呈现。
- `src/content/work/` 管理 NED、小度的项目简介、封面、分类和图组。项目资料按实际情况标明概念项目。
- 项目卡片图可以过渡到 Lucenta 案例封面。NED 封面之下嵌入完整 V03，展示保留章节点位和交互。小度目前用模板原生图组呈现。
- `src/config/site.ts` 管理导航、页脚和公开联系入口。联系页先提供 GitHub，公开邮箱待补。英文站留待译文准备完成后接入。
