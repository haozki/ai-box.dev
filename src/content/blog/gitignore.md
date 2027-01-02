---
category: "资源导航"
title: "github/gitignore：社区维护的 .gitignore 模板集合"
name: "gitignore"
description: "GitHub 官方维护的 .gitignore 模板库，按语言、框架、编辑器、构建工具与操作系统分类，CC0 许可，也是新建仓库模板功能的数据来源。"
pubDate: 2027-01-02T02:24:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "Git", "模板", "GitHub", "开源"]
icon: "/icons/gitignore.png"
---

每个新项目都要配 `.gitignore`，逐条列举依赖目录、构建产物和本地配置既琐碎又容易漏。github/gitignore 把经过社区验证的模板按技术栈备好，复制一份就能用，也是 GitHub 网页端「新建仓库时选择 .gitignore」功能背后的数据源。

## 什么是 github/gitignore？

github/gitignore 是 [github/gitignore](https://github.com/github/gitignore)（约 176.0K Star，CC0-1.0）的 `.gitignore` 模板集合。模板按编程语言、框架、编辑器、构建工具与操作系统分类存放，提供根目录下的组合式模板（如 `Node.gitignore`、`Python.gitignore`、`macOS.gitignore`），另设 *Versioned templates* 与 *Specialized templates* 两节收录针对特定工具链的细化规则；模板之间标注包含关系，同一项目需要多份时可对照合并。CC0-1.0 许可允许自由复制、修改并并入任意项目，无署名义务。

### 核心优势

1. **覆盖主流技术栈**：语言、框架、编辑器、系统一应俱全
2. **社区验证**：避免漏掉常见产物与本地配置
3. **组合式与包含关系说明**：多模板可按说明合并
4. **CC0-1.0**：零负担自由使用

### 市场定位

项目配置模板资源：

- **忽略规则模板**：github/gitignore，Git 官方维护
- **项目脚手架模板**：各类 create-* 工具，通常内置但更新滞后

要一份可靠、跟得上新工具链变化的忽略规则，官方这份模板库是默认答案。

## 快速上手

### 基本使用

无需安装。按技术栈找到对应模板（如 Node 项目取 `Node.gitignore`），把内容复制到项目根目录的 `.gitignore`；需要多类规则时把多个模板依次追加到同一文件。

## 使用建议

- **技术栈叠加就合并模板**：如 Node + macOS + VS Code 三份拼接
- **首次提交前检查 `git status`**：确认敏感文件（`.env`、密钥）已被忽略
- **已跟踪文件不会被忽略**：加规则前需先用 `git rm --cached` 移出跟踪

## 注意事项

- 无独立官网，以 GitHub 仓库为准
- 模板是通用基线，项目特有的产物与私密目录需自行补充
- 规则只影响未跟踪文件，不会自动清理已提交进仓库的历史文件

## 总结

github/gitignore 用一份 CC0 模板库把「配忽略规则」变成了复制粘贴的小事，且背靠 GitHub 官方持续更新。几乎是每个新仓库都值得先翻一眼的基础资源。

---

*本文最后更新于 2027 年 1 月 2 日*
