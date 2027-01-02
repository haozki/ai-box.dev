---
category: "Agent"
title: "Freebuff：免费 AI 编码 Agent，覆盖终端、桌面、浏览器与 GitHub 仓库四种入口"
name: "Freebuff"
description: "全面解析 Freebuff 的零成本模式、专用 Agent 分工与五种使用入口，帮助开发者免订阅上手编码 Agent。"
pubDate: 2027-01-01T18:20:30+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "CLI", "编码助手"]
icon: "/icons/freebuff.png"
---

编码 Agent 好用，但订阅费、点数、API Key 三座大山挡住了不少人。Freebuff 由 CodebuffAI 出品，主打「无需订阅、无需点数、无需 API Key」的免费编码 Agent，内置模型由文本广告支撑，还把终端、桌面、网页、GitHub 仓库与对话五种入口全铺了一遍。

## 什么是 Freebuff？

Freebuff 是 CodebuffAI 开源的免费 AI 编码 Agent（Apache-2.0，约 12.4K Star），提供桌面、命令行、网页、云端仓库与对话五种入口，无需订阅、点数或 API 密钥，内置模型由文本广告支撑。与「单模型单提示词」不同，它按任务拆分专用 Agent：先由找文件的 Agent 摸清项目上下文，再分别执行实现、审查、调研与浏览器实测，桌面端可并行跑多个 Agent 并各自隔离工作区。

### 核心优势

1. **零成本多入口**：Desktop（本地并行 Agent）、CLI、Web（构建并部署全栈应用）、Cloud（接入任意 GitHub 仓库）、Chat
2. **专用 Agent 分工**：分别负责代码库上下文、实现与审查、调研与浏览器使用、并行本地工作
3. **内置免费模型目录**：如 GLM 5.3 Flash、DeepSeek V4.1 Flash、MiMo 2.5、Solar Pro 4 等
4. **可驱动自有 CLI**：桌面端能调用本机已装的 Claude Code 与 Codex，沿用用户自己的供应商账号
5. **沙箱与部署流程**：Web 与 Cloud 提供沙箱、预览、终端与部署，推荐与悬赏可赚额外额度

### 市场定位

编码 Agent 里，绝大多数要么闭源订阅（[Claude Code](/project/claude-code/)、[Cursor](/project/cursor/)），要么开源但要自备模型 Key（[OpenCode](/project/opencode/)、[Codex](/project/codex/)）：

- **订阅/自带 Key 类**：质量稳定但需付费或配置密钥
- **Freebuff**：以广告支撑的免费内置模型 + 多入口覆盖，降低尝鲜门槛

与库内 [CowAgent](/project/cowagent/)、[MonkeyCode](/project/monkeycode/) 同属 AI 编码 Agent，差异点是「零成本 + 广告支撑 + 五入口覆盖」。

## 快速上手

### 安装 CLI

```bash
npm install -g freebuff
```

桌面端可在 [freebuff.com/desktop](https://freebuff.com/desktop) 下载 macOS / Windows / Linux 版本；Web、Cloud、Chat 直接网页使用，无需安装。

### 描述需求并让它执行

```bash
npm install -g freebuff
cd ~/my-project
freebuff
```

进入对话后直接描述想要什么。Agent 会自行定位相关文件、完成改动，并运行该项目对应的检查（构建、测试、类型校验等），不必手动指定要改哪些文件。

## 使用建议

- **先明确任务边界**：把需求说清楚，让找文件 Agent 与实现 Agent 各司其职，减少返工
- **并行任务用桌面端**：多个独立改动可开多个隔离工作区并行推进
- **留意数据使用标注**：开始前看清会话上限与模型级数据使用说明，敏感代码谨慎提交

## 注意事项

- **免费口径**：受支持地区获 full access，其余地区及 VPN 用户为 limited access；内置模型由文本广告支撑，数据是否用于训练取决于具体模型或功能的标注
- **模型口径易变**：默认模型为 GLM 5.3 Flash，DeepSeek V4 Pro 已从目录下架，深度推理位由 GLM 5.3 Flash 接替——以官方最新说明为准
- **同名易混**：`Quorinex/Freebuff2API` 等把免费模型反代成 OpenAI 兼容 API 的项目属第三方旁支，非本尊

## 总结

Freebuff 用「广告支撑的免费模型 + 专用 Agent 分工 + 五种入口」把编码 Agent 的门槛压到了最低。想零成本体验多 Agent 协作编码、又不想先配密钥和订阅，它是很合适的起点；对数据与稳定性要求高时再考虑付费或自托管方案。

---

*本文最后更新于 2027 年 1 月 1 日*
