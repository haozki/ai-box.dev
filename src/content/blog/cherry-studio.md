---
category: "Agent"
title: "Cherry Studio：多模型 AI 桌面工作台，集成对话、智能体、知识库与 AI 绘画"
name: "Cherry Studio"
description: "全面解析 Cherry Studio 的多模型聚合、本地知识库、智能体派驻与 MCP 扩展，帮助用户搭建一体化 AI 桌面工作台。"
pubDate: 2027-01-01T18:19:06+08:00
author: "AIBOX"
draft: false
tags: ["AI", "多模型对话", "桌面应用", "知识库", "MCP"]
icon: "/icons/cherry-studio.png"
---

把 ChatGPT、Claude、Gemini 各家开一遍会员，再配上知识库、绘画和群机器人，工具和账号很快散落一地。Cherry Studio 想把这些能力收进同一个桌面客户端：一个界面里横向对比多家模型、给本地文档建知识库、把智能体派驻到飞书微信，数据默认还全留在本地。

## 什么是 Cherry Studio？

Cherry Studio 是 CherryHQ 开源的全能 AI 桌面工作台（AGPL-3.0，约 52K Star），把多模型对话、智能体 Agent、本地知识库、AI 绘画、翻译与 AI 小程序集成在同一客户端内。它支持 OpenAI、Gemini、Anthropic、Azure 等主流服务商的统一调用与多密钥轮询，通过 MCP 接入外部工具，并可将智能体派驻到飞书、微信、Telegram、Discord 等 IM 平台按定时任务运行。

### 核心优势

1. **一问多答**：同一问题由多个模型同时生成回复，便于横向对比选型
2. **智能体 + 技能**：在「工作」页读取文件、运行命令、完成多步任务，可加装技能包
3. **频道 + 定时任务**：把智能体派驻到飞书 / 微信 / Telegram / Discord 任意群机器人
4. **本地知识库**：支持 PDF / DOCX / PPTX / XLSX / TXT / MD 导入，可导出分享
5. **MCP 与多服务商聚合**：OpenAI / Gemini / Anthropic / Azure 统一调用、多密钥轮询
6. **数据保障**：支持全本地运行，配本地备份、WebDAV 备份与定时备份

### 市场定位

多模型 AI 桌面客户端里，[Chatbox](/project/chatbox/)、[ChatHub](/project/chathub/) 偏轻量对话，而 Cherry Studio 走的是「一体化工作台」路线：

- **轻量对话类**：如 Chatbox、ChatHub，重装部署与多模型问答，功能聚焦
- **一体化工作台类**：如 Cherry Studio，把知识库、智能体派驻、MCP、绘画、备份全打包进来

它的差异化就在「本地知识库 + 智能体派驻 IM 频道 + MCP」三合一，适合想用一个客户端覆盖绝大多数 AI 场景、又不希望数据上云的用户。

## 快速上手

### 安装客户端

从 [cherryai.com.cn](https://www.cherryai.com.cn) 下载安装包（Windows / macOS / Linux），也可从 GitHub Releases 获取对应平台版本。

### 配置模型与知识库

1. 启动后在「设置 → 模型服务」添加服务商 API Key（或接入本地 Ollama 模型）
2. 新建对话并勾选多个模型，即可同屏一问多答
3. 需要知识问答时，进入「知识库」导入 PDF / Word 等文件建立本地索引
4. 想让助手定时推送，可在「智能体」里配置频道与定时任务

## 使用建议

- **用一问多答选模型**：同一个任务同时跑两三个模型，直观比较速度与质量，再定主力模型
- **知识库搭配本地模型**：对隐私敏感的资料，可配本地模型实现全流程离线问答
- **定期做备份**：重要对话与知识库开启本地或 WebDAV 定时备份，避免换机丢数据

## 注意事项

- 官网域名已变更：`cherry-ai.com` 会 302 跳转至 `www.cherryai.com.cn`，文档站为 `docs.cherryai.com.cn`；`cherrystudio.ai` 是待售域名，**非官方**，注意辨别
- 采用 AGPL-3.0 许可，二次分发或对外提供网络服务需履行 AGPL 开源义务
- 与 [Chatbox](/project/chatbox/)、[ChatHub](/project/chathub/) 同属多模型客户端，但定位更重、功能更全

## 总结

Cherry Studio 把多模型对话、知识库、智能体派驻与 MCP 整合到一个可全本地运行的桌面客户端里。如果你不想在七八个 AI 工具之间反复横跳，又希望数据掌握在自己手里，它是目前功能覆盖最完整的选择之一。

---

*本文最后更新于 2027 年 1 月 1 日*
