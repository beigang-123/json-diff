# JSON Diff Tool

> 简洁优雅的 JSON 对比工具 / A minimalist JSON comparison tool

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Vue 3](https://img.shields.io/badge/Vue-3.4.0-42b883)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3.0-3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF)](https://vitejs.dev/)

## ✨ 特性 / Features

- 🚀 **极速对比** - 秒出结果 / Fast comparison with instant results
- 🔒 **隐私保护** - 数据本地处理 / All data processed locally
- 🎨 **简约设计** - Apple 风格 / Apple-style minimalist design
- 📱 **PWA 支持** - 离线可用 / Works offline
- 🌍 **双语支持** - 中英文 / Chinese & English
- 📊 **差异可视化** - 颜色标记 / Color-coded diff display
- 📥 **文件上传** - 100KB 限制 / 100KB file size limit
- 📋 **一键导出** - 复制或下载 / Copy or download results

### 核心功能 / Core Features

- ✅ 双输入框 JSON 对比 / Dual-input JSON comparison
- ✅ 实时格式校验 / Real-time JSON validation
- ✅ 差异高亮显示 / Highlighted diff display
  - 🟢 新增 / Added (green)
  - 🔴 删除 / Removed (red)
  - 🟡 修改 / Modified (yellow)
- ✅ 差异统计 / Diff statistics (added/removed/modified counts)
- ✅ 文件上传支持 / File upload support
- ✅ 结果导出（复制、下载）/ Export results (copy/download)

### UI/UX

- ✅ 亮色/暗色主题切换 / Light/Dark theme toggle
- ✅ 中英文双语切换 / Chinese/English language toggle
- ✅ 响应式设计 / Responsive design (mobile-friendly)
- ✅ 平滑动画效果 / Smooth animations
- ✅ PWA 支持 / PWA support (offline usage)

## 🚀 在线使用 / Online

访问项目主页查看演示：[https://github.com/beigang-123/json-diff](https://github.com/beigang-123/json-diff)

## 📦 本地运行 / Local Development

```bash
# 克隆项目 / Clone the repository
git clone https://github.com/beigang-123/json-diff.git
cd json-diff

# 安装依赖 / Install dependencies
npm install

# 启动开发服务器 / Start development server
npm run dev

# 构建生产版本 / Build for production
npm run build

# 预览生产构建 / Preview production build
npm run preview
```

## 🛠 技术栈 / Tech Stack

- **框架 / Framework**: [Vue 3](https://vuejs.org/) + [Vite](https://vitejs.dev/)
- **语言 / Language**: [TypeScript](https://www.typescriptlang.org/)
- **样式 / Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Diff 引擎 / Diff Engine**: [jsondiffpatch](https://github.com/benjamine/jsondiffpatch)
- **编辑器 / Editor**: [Monaco Editor](https://github.com/microsoft/monaco-editor)
- **部署 / Deployment**: [Vercel](https://vercel.com/)

## 📖 使用说明 / Usage

1. **输入 JSON** / Input JSON
   - 在左右两个输入框中粘贴 JSON 数据 / Paste JSON data in both input boxes
   - 或点击上传按钮选择 JSON 文件 / Or click upload button to select JSON files

2. **开始对比** / Start Comparison
   - 点击"开始对比"按钮 / Click "Compare" button
   - 查看差异结果 / View diff results

3. **导出结果** / Export Results
   - 点击"复制差异"复制到剪贴板 / Click "Copy" to copy to clipboard
   - 点击"下载差异"保存为文件 / Click "Download" to save as file

## 🔒 隐私保护 / Privacy

本工具完全在浏览器本地运行 / This tool runs entirely in your browser:

- ✅ 所有数据处理均在本地完成 / All data processed locally
- ✅ 不上传任何数据到服务器 / No data uploaded to servers
- ✅ 不收集任何用户信息 / No user data collected
- ✅ 完全开源，代码可审计 / Fully open-source and auditable

## 📄 License

[MIT License](LICENSE) - 详见 / See [LICENSE](LICENSE) file

## 🤝 贡献 / Contributing

欢迎提交 Issue 和 Pull Request！/ Issues and Pull Requests are welcome!

1. Fork 本仓库 / Fork the repository
2. 创建特性分支 / Create feature branch (`git checkout -b feature/AmazingFeature`)
3. 提交更改 / Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 / Push to branch (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request / Open a Pull Request

## 📧 联系方式 / Contact

- GitHub: [@beigang-123](https://github.com/beigang-123)

## 🙏 致谢 / Acknowledgments

- [jsondiffpatch](https://github.com/benjamine/jsondiffpatch) - 强大的 JSON diff 库 / Powerful JSON diff library
- [Monaco Editor](https://github.com/microsoft/monaco-editor) - VS Code 的编辑器组件 / VS Code's editor component
- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架 / Progressive JavaScript framework
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架 / Utility-first CSS framework

---

**享受简洁的 JSON 对比体验！/ Enjoy simple JSON comparison!** 🎉

