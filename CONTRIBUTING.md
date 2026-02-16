# Contributing to JSON Diff Tool

感谢您对 JSON Diff Tool 的贡献！/ Thank you for your interest in contributing to JSON Diff Tool!

## 🌟 如何贡献 / How to Contribute

### 报告问题 / Reporting Issues

1. 在 [Issues](https://github.com/beigang-123/json-diff/issues) 页面搜索已有问题
2. 如果问题不存在，创建新的 Issue，包含：
   - 清晰的标题和描述 / Clear title and description
   - 复现步骤 / Steps to reproduce
   - 预期行为 vs 实际行为 / Expected vs actual behavior
   - 截图（如果适用）/ Screenshots if applicable
   - 环境信息（浏览器、操作系统）/ Environment info (browser, OS)

### 提交代码 / Submitting Code

1. **Fork 项目** / Fork the repository
2. **创建特性分支** / Create feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **进行更改** / Make your changes
4. **提交更改** / Commit your changes
   ```bash
   git commit -m "feat: add some feature"
   ```
5. **推送到分支** / Push to branch
   ```bash
   git push origin feature/your-feature-name
   ```
6. **创建 Pull Request** / Create Pull Request

## 📝 代码规范 / Code Style

### TypeScript / Vue

- 使用 TypeScript 进行类型检查 / Use TypeScript for type checking
- 遵循 Vue 3 Composition API 最佳实践 / Follow Vue 3 Composition API best practices
- 使用有意义的变量和函数名 / Use meaningful variable and function names
- 添加必要的注释 / Add necessary comments

### 命名规范 / Naming Conventions

- **组件** / Components: PascalCase (e.g., `DiffResult.vue`)
- **函数** / Functions: camelCase (e.g., `formatDiffToLines`)
- **常量** / Constants: UPPER_SNAKE_CASE (e.g., `STORAGE_KEYS`)
- **类型/接口** / Types/Interfaces: PascalCase (e.g., `DiffLine`)

### Git 提交信息 / Commit Messages

使用语义化提交信息 / Use semantic commit messages:

- `feat:` 新功能 / New feature
- `fix:` 修复 bug / Bug fix
- `docs:` 文档更新 / Documentation update
- `style:` 代码格式调整 / Code style changes
- `refactor:` 代码重构 / Code refactoring
- `test:` 测试相关 / Test related
- `chore:` 构建/工具相关 / Build/tooling changes

示例 / Example:
```bash
git commit -m "feat: add support for array diff highlighting"
git commit -m "fix: correct statistics for nested object changes"
```

## 🧪 测试 / Testing

在提交 PR 前，请确保 / Before submitting a PR, make sure:

- ✅ 代码可以通过 TypeScript 编译 / Code compiles with TypeScript
- ✅ `npm run build` 成功 / `npm run build` succeeds
- ✅ `npm run type-check` 无错误 / `npm run type-check` has no errors
- ✅ 在主流浏览器中测试 / Tested in mainstream browsers
- ✅ 响应式设计正常工作 / Responsive design works

## 🎨 设计原则 / Design Principles

- 保持 Apple 简约风格 / Maintain Apple minimalist style
- 确保中英文双语支持 / Ensure Chinese/English bilingual support
- 优先考虑用户体验 / Prioritize user experience
- 保持代码简洁可读 / Keep code clean and readable

## 📧 联系方式 / Contact

如有问题，请通过以下方式联系 / For questions, reach out via:

- GitHub Issues: [beigang-123/json-diff](https://github.com/beigang-123/json-diff/issues)
- Email: your@email.com

---

**再次感谢您的贡献！/ Thank you for contributing!** 🙏
