---
category: "Agent"
title: "MonkeyCode：面向团队的开源企业级 AI 开发平台，云端环境与 AI 编码任务管理"
name: "MonkeyCode"
description: "全面解析 MonkeyCode 的云端开发环境、需求与任务管理、私有化部署能力，帮助工程团队把 AI 编码纳入可管理流程。"
pubDate: 2027-01-01T18:21:05+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "编码助手", "自托管"]
icon: "/icons/monkeycode.png"
---

个人「氛围编程」靠一个 CLI 就够了，但团队要的是另一套东西：统一的环境、可分配的需求、能审阅的任务流、数据留在内网。长亭科技开源的 MonkeyCode 正是冲着企业级团队协作来的——给一个需求，任务在真实云端开发环境里从开发推进到验证，构建、测试、预览全在服务端完成。

## 什么是 MonkeyCode？

MonkeyCode 是长亭科技（Chaitin Tech）开源的企业级 AI 开发平台（AGPL-3.0，约 4.7K Star），内置开发环境、AI 模型、AI 任务与项目需求管理，面向专业工程团队而非个人。给出需求后，任务在真实云端开发环境中从开发推进到验证，构建、测试与预览都在服务端完成；既可部署在企业内网供团队共享，也可直接用在线环境，并原生支持手机端。

### 核心优势

1. **浏览器即用 + 云端开发环境**：无需下载客户端或配本地环境，每个任务都在真实服务端环境运行
2. **需求与 SPEC 管理 + AI 任务管理**：把 AI 编码变成可管理的持续工作流
3. **广泛模型支持**：集成 GLM、Kimi、MiniMax、Qwen、DeepSeek 等主流模型，可按任务类型切换
4. **原生移动端**：iOS / Android 与 PC 数据同步，离开工位也能继续跑任务
5. **完全开源 + 私有化离线部署**：企业内网部署、数据留本地，含自动化 PR / MR 代码评审与团队协作

### 市场定位

相较 [Cursor](/project/cursor/)、[Claude Code](/project/claude-code/)、[Codex](/project/codex/) 这类个人工具，MonkeyCode 的差异点是：

- **在线 + 云端开发环境 + 需求/SPEC 管理 + 团队协作 + 国产模型支持 + 私有化部署 + 开源**
- 代价是**没有本地 IDE / CLI，也没有代码补全**

与 [OpenHands](/project/openhands/)、[Paperclip](/project/paperclip/) 同属面向团队的平台层，但 MonkeyCode 更强调「中文需求管理 + 国内私有化 + 国产模型」。

## 快速上手

### 在线使用或自托管

在线版直接访问 [monkeycode-ai.net](https://monkeycode-ai.net/) 注册后即可开启第一个 AI 开发任务。自托管一键安装：

```bash
bash -c "$(curl -fsSL 'https://monkeycode-ai.com/online/install')"
```

自托管建议准备两台机器：控制台 `2C / 4GB / 40GB`，开发环境主机 `8C / 16GB / 100GB`。安装后创建需求与任务，Agent 会在云端环境里完成开发、构建与测试，团队在浏览器中审阅与合并。

## 使用建议

- **先写清 SPEC**：把需求与验收标准写成规范，比一句口令更能稳定驱动云端任务
- **按任务类型选模型**：常规改动用快模型，复杂设计切更强模型，兼顾成本与质量
- **内网部署优先**：涉及业务代码时走私有化，让代码与产物都留在企业内网

## 注意事项

- 由长亭科技出品；**monkeycode-ai.com 是国内版本**（自托管安装脚本走该域名），国际站为 monkeycode-ai.net，企业咨询指向 baizhi.cloud，文档站 monkeycode.docs.baizhi.cloud
- 同名仓库较多（官方插件、镜像、注册代理等）均非本尊，认准 `chaitin/MonkeyCode`
- AGPL-3.0 许可，对外提供网络服务时需履行相应开源义务

## 总结

MonkeyCode 把 AI 编码从「个人 CLI」升级成「团队可管理的云端开发流程」，补齐了需求/SPEC、任务管理、私有化与移动端协同。对希望在企业内网落地 AI 开发、又要国产模型与团队协作能力的工程团队，它是针对性很强的开源方案。

---

*本文最后更新于 2027 年 1 月 1 日*
