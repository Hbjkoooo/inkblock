<div align="center">

# Inkblock 墨块

**面向微信公众号作者的块编辑器 · 所见即所得 · 一键发布**

写作像 Notion 一样顺手，排版比 Markdown 工具更自由，一键复制到公众号后台即可发布。

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](./LICENSE)
[![Status](https://img.shields.io/badge/status-WIP-yellow.svg)]()
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)]()

[功能特性](#-功能特性) · [快速开始](#-快速开始) · [技术栈](#-技术栈) · [路线图](#-路线图) · [贡献](#-贡献)

</div>

---

## 📖 项目背景

公众号排版是内容创作者的普遍痛点：

- 公众号原生编辑器排版能力弱，样式单调
- Markdown 工具（如 mdnice）要求用户写 Markdown，非技术用户门槛高
- 商业编辑器广告多、素材质量参差、交互陈旧
- **缺少"所见即所得 + 结构化块 + 美观模板"三者兼备的开源方案**

Inkblock 的定位是填补这个空白：像 Notion 一样写作，像杂志一样精美，一键复制到公众号即用。

## ✨ 功能特性

### Notion 式块编辑器

- 基于 Tiptap，所见即所得
- 斜杠命令（`/`）快速插入块
- 块级拖拽重排
- 丰富的基础块：标题、段落、列表、引用、代码块、表格、分隔线…
- 完整行内格式：加粗、斜体、颜色、高亮、链接等

### 专为公众号设计的特色块

- 📸 **图片块**：支持图注、对齐方式
- 📚 **脚注引用**：正文角标自动编号，文末引用列表联动
- 👤 **作者信息卡**：头像、昵称、简介、二维码，字段按需显示
- 💬 **装饰引用块**：适合文章开头金句引用
- 💡 **提示框**：info / warning / tip 三种样式

### 精心设计的模板

首发 4 套模板，覆盖主要内容方向：

- 📐 **极简学术风** —— 技术、科普、深度分析
- 📖 **杂志文艺风** —— 人文、书评、散文
- 🗂️ **卡片分段风** —— 教程、指南、知识分享
- 🌙 **氛围叙事风**（含深浅双主题）—— 生活、情感、故事
目前没有ha，目前是我喜欢的风格，之后这些再说吧，慢慢更新ing
一键切换，内容不变样式变。

### 本地优先的数据管理

- 所有文章存本地 IndexedDB，**不依赖任何服务器**
- 自动保存（2 秒防抖）
- JSON 导入导出，方便备份和迁移
- 文章复制、归档、搜索
- 容量使用提醒

### 一键复制到公众号

- 复制后直接粘贴到公众号后台即可
- 所有样式内联到 HTML，兼容公众号编辑器
- 图片以 base64 嵌入，粘贴时公众号会自动上传

## 🚀 快速开始

> 项目正在开发中，以下命令在首个可用版本发布后生效。

```bash
# 克隆项目
git clone https://github.com/your-username/inkblock.git
cd inkblock

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build
```

在线体验：[https://inkblock.app](#) *（即将上线）*

## 🛠️ 技术栈

| 类别 | 选型 |
|---|---|
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite |
| 编辑器核心 | [Tiptap](https://tiptap.dev/)（基于 ProseMirror） |
| 样式方案 | Tailwind CSS + CSS Modules |
| 状态管理 | Zustand |
| 本地存储 | IndexedDB（Dexie.js 封装） |
| 图标 | Lucide React |
| 部署 | Vercel / Cloudflare Pages |

## 📋 路线图

### v1.0（MVP）当前开发中

- [x] 产品设计与 PRD
- [ ] Tiptap 块编辑器集成
- [ ] 5 个特色块（图片、脚注、作者卡、引用、提示框）
- [ ] 4 套首发模板
- [ ] 文章管理与本地存储
- [ ] 预览与复制发布

### v1.1

- [ ] 更多模板（商务简报风、代码博客风）
- [ ] 更多特色块（折叠块、双列布局）
- [ ] 首次使用引导与示范文档
- [ ] 中英文混排间距优化

### v1.2

- [ ] 移动端完整优化
- [ ] PWA 离线支持

### v2.0（可选）

- [ ] 可选云同步与账号系统
- [ ] AI 辅助（润色、标题建议、封面图生成）

## 📄 文档

- [产品需求文档（PRD）](./docs/PRD.md)
- 设计稿链接（待补充）

## 🤝 贡献

欢迎任何形式的贡献：

- 🐛 **报告 Bug**：提 [Issue](../../issues)
- 💡 **功能建议**：提 [Issue](../../issues)，打上 `enhancement` 标签
- 🎨 **提交模板**：欢迎贡献新的模板设计
- 📝 **改进文档**：直接 PR

贡献流程参考 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 📜 License

[Apache License 2.0](./LICENSE)

Copyright © 2026 Inkblock Contributors

## 🙏 致谢

本项目受以下优秀产品启发：

- [Notion](https://notion.so/) —— 块编辑器的标杆
- [飞书文档](https://feishu.cn/) —— 中文场景的块编辑器实践
- [mdnice](https://editor.mdnice.com/) —— 公众号排版领域的先行者
- [Tiptap](https://tiptap.dev/) —— 本项目的编辑器核心

---

<div align="center">

**写作是思考的一种方式。让排版不再是写作的阻碍。**

</div>
