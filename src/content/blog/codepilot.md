---
category: "Agent"
title: "CodePilot：多模型 AI Agent 桌面客户端，支持 MCP 与手机远程控制"
name: "CodePilot"
description: "全面解析 CodePilot 的多模型切换、远程桥接与技能系统，帮助用户用桌面 Agent 联动手机与 IM 渠道。"
pubDate: 2027-01-01T18:19:43+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "桌面应用", "MCP"]
icon: "/icons/codepilot.png"
---

一个桌面 Agent，如果能随时切换十几家模型、装技能、连 MCP，还能从 Telegram 或微信用手机远程发指令，就等于把「办公室里的 AI 工位」随身带着走。CodePilot 正是这样一款 Electron + Next.js 构建的多模型 Agent 桌面客户端。

## 什么是 CodePilot？

CodePilot 是 op7418 开源的多模型 AI Agent 桌面客户端（BSL-1.1，约 6.5K Star），可连接 Anthropic、OpenRouter、Bedrock、智谱 GLM、Kimi、Ollama 等 17+ 提供商，对话中随时切换模型且不丢上下文。它支持 MCP 服务器、自定义与市场技能、远程桥接（Telegram / 飞书 / Discord / QQ / 微信）及手机远程控制，并内置生成式 UI 与媒体工作室。

### 核心优势

1. **17+ 提供商、切换不丢上下文**：对话中途换模型，保留已有对话脉络
2. **助手工作区**：人格文件、持久记忆、每日签到，可养成一个长期助手
3. **远程桥接**：从 Telegram / 飞书 / Discord / QQ / 微信控制桌面 Agent
4. **技能与 MCP**：支持自定义技能、技能市场与 MCP 服务器扩展
5. **会话检查点**：支持暂停 / 恢复 / 回退检查点，本地 SQLite 存储
6. **生成式 UI 与媒体工作室**：内置 Gemini 生图等能力

### 市场定位

多模型 Agent 桌面客户端里，[Cherry Studio](/project/cherry-studio/) 走「知识库 + 工作台」路线，[AionUi](/project/aionui/) 主打「本地多 CLI + 定时自动化」，而 CodePilot 的侧重是：

- **模型自由 + 远程桥接**：17+ 提供商随时切换，多个 IM 渠道远程遥控桌面 Agent
- **人格与技能体系**：把助手当长期伙伴来养成，配合技能市场与检查点回退

如果你的核心诉求是「手机/IM 远程指挥一台桌面多模型 Agent」，CodePilot 会更对味。

## 快速上手

### 安装客户端

从 [GitHub Releases](https://github.com/op7418/CodePilot/releases) 下载 macOS / Windows / Linux 桌面安装包并安装。

### 配置模型并开始对话

1. 打开客户端，在设置中添加 AI 提供商的 API Key（如 Anthropic、智谱 GLM 或本地 Ollama）
2. 新建会话，通过 `@` 调用技能，或直接用自然语言下达任务
3. 需要手机控制时，在远程桥接中绑定 Telegram / 飞书等渠道，随后即可远程追加指令、查看运行状态

## 使用建议

- **善用检查点**：执行多步改动前留一个检查点，回退比重做省事
- **给助手写人格文件**：明确输出风格与偏好，长期对话体验更稳定
- **远程渠道加白名单**：绑定 IM 遥控时限制可触发的用户，避免误操作

## 注意事项

- 许可为 **Business Source License 1.1**：个人 / 学术 / 非商用免费且不受限，商用需单独授权；变更日期 2029-03-16 后转为 Apache-2.0。源码公开但非 OSI 标准开源许可
- 远程控制依赖桌面端保持在线，电脑关机后无法响应手机指令
- 接入多家提供商时需自行管理各平台密钥与计费

## 总结

CodePilot 把「多模型自由切换 + 技能/MCP 扩展 + IM 远程遥控」装进了一个桌面客户端，适合想拥有一台可随时从手机指挥的多模型 Agent 的用户。商用场景请先核对 BSL-1.1 的授权要求。

---

*本文最后更新于 2027 年 1 月 1 日*
