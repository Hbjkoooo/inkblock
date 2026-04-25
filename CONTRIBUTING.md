# 贡献指南

感谢你对 Inkblock 的兴趣！本文档将帮助你顺利参与到项目贡献中。

## 我能做些什么

- 🐛 **报告 Bug**：发现问题请在 [Issues](../../issues) 中提交
- 💡 **建议功能**：有新想法？欢迎在 Issues 中讨论
- 🎨 **贡献模板**：设计新的排版模板
- 🧩 **贡献特色块**：为编辑器增加新的块类型
- 📝 **改进文档**：修正错别字、补充说明、翻译
- 💻 **修复 Bug / 实现功能**：直接提 PR

## 开发流程

### 1. Fork 并克隆项目

```bash
git clone https://github.com/your-username/inkblock.git
cd inkblock
```

### 2. 安装依赖

推荐使用 pnpm：

```bash
pnpm install
```

### 3. 创建分支

```bash
git checkout -b feat/your-feature-name
# 或
git checkout -b fix/your-bug-fix
```

### 4. 开发与测试

```bash
pnpm dev    # 启动开发服务器
pnpm test   # 运行测试
pnpm lint   # 代码检查
```

### 5. 提交代码

提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复 Bug
- `docs:` 文档变更
- `style:` 代码格式（不影响功能）
- `refactor:` 重构
- `perf:` 性能优化
- `test:` 测试相关
- `chore:` 杂项（构建、依赖等）

示例：

```bash
git commit -m "feat(editor): 添加脚注块的快捷键支持"
git commit -m "fix(template): 修复杂志风模板的图片对齐问题"
```

### 6. 提交 Pull Request

- 推送分支到你的 Fork
- 打开 PR，关联相关 Issue
- 在 PR 描述中说明改动内容和动机
- 等待 review

## 代码风格

- TypeScript 严格模式
- 使用 ESLint + Prettier 自动格式化
- 组件命名：PascalCase
- 函数与变量：camelCase
- 常量：SCREAMING_SNAKE_CASE

## 模板贡献指南

如果你想贡献新的排版模板，请：

1. 阅读 PRD 中关于模板系统的章节（`docs/PRD.md` 第 4.3 节）
2. 在 `src/templates/` 下创建新目录
3. 提供完整的样式定义（字体、色彩、间距、装饰、特殊效果）
4. 提供模板预览图
5. 在 PR 中附上设计说明（适用场景、设计灵感）

## 行为准则

- 友善、尊重、包容
- 对事不对人
- 鼓励新手提问
- 接受建设性批评

## License

提交贡献即表示同意你的代码以 [Apache 2.0](./LICENSE) 协议发布。

---

有任何问题，欢迎在 Issues 中讨论。
