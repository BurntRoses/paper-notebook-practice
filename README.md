# 纸间 Practice

**从完整试卷到可编辑、可打印的个人题库。**

纸间 Practice 将试卷检索、AI 辅助组卷、卷面编辑与多格式导出集中在一个工作台中。可以直接查看已有试卷，也可以将教材、题库和自己的出题要求整理成新的试卷。

[在线使用](https://burntroses.github.io/paper-notebook-practice/) · [下载离线版](https://github.com/BurntRoses/paper-notebook-practice/releases/latest) · [完整使用说明](docs/practice.md)

## 特色功能

- **完整试卷库**：按考试、科目、地区、方向与语言筛选，区分真题和原创模拟；在同一条目查看题本、可用答案和原配答题卡，并追溯发布单位与材料来源。
- **AI 辅助组卷**：将首页提示词与教材、题库或考试范围交给 Agent，按提问完善要求，生成可导入的 `practice.json`。无需在工作台配置模型密钥。
- **题库整理**：导入已有纸间 JSON、Word、纯文本和 Markdown；PDF 或扫描件先通过本机 Skill 提取和核对。
- **卷面编辑**：调整纸型、方向、栏数、字体、题距与页边距，预览实际排版。
- **多格式导出**：Word 用于继续编辑正文、编号、表格和公式；PDF 用于打印；另支持可编辑文件、PNG、离线 HTML 与整套试卷包。
- **离线使用**：导入资料保存在当前浏览器，完整离线包不需要账号或 API 密钥。

## 通用 AI 指令

不确定该选择哪种出卷方式时，直接复制[通用提示词](skills/paper-notebook-practice/prompts/universal-presets.md)，连同资料发送给自己的兼容 AI。AI 按[统一任务入口](START.md)识别期末模拟、错题重练、教师组卷、OCR 数字化、专项训练等需求，不需要先选技术流程。

## 开始使用

1. 在「完整试卷」查找已有卷，或复制首页出卷指令交给 AI。
2. 将生成的纸间 JSON 导入「我的试卷」。
3. 调整版式，确认预览后选择需要的导出格式。

## 本地运行

需要 Node.js 20.19+、npm 和 Python 3。

```sh
git clone https://github.com/BurntRoses/paper-notebook-practice.git
cd paper-notebook-practice
npm ci
npm run build:site
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist/site
```

打开 `http://localhost:4173/`。运行 `npm run build` 可在 `dist/practice/` 生成离线版。命令行用法与文件格式见 [Skill](skills/paper-notebook-practice/SKILL.md)。

制作与阅读图文学习笔记，请使用 [纸间 Paper Notebook](https://github.com/BurntRoses/paper-notebook)。

## 许可

软件及项目原创题文采用 [MIT](LICENSE)。其他材料按各自的[第三方许可](THIRD_PARTY_NOTICES.txt)和[试题许可](docs/exam-materials.md)使用。
