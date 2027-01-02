---
category: "Agent"
title: "OpenHands：开源 AI 编码 Agent 平台，为开发者提供自托管控制中心"
name: "OpenHands"
description: "全面解析 OpenHands 的多 Agent 控制台、自动化工作流与沙箱执行，帮助团队把编码 Agent 变成常驻工程力量。"
pubDate: 2027-01-01T18:21:59+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "编程", "开发工具"]
icon: "/icons/openhands.png"
---

把编码 Agent 当成「常驻团队」而不是「临时工具」，需要的不只是一个能聊天的界面：还得有统一调度台、能接 Slack/GitHub/Linear、按日程或 Webhook 自动触发、在沙箱里安全执行。OpenHands 前身是 OpenDevin，如今已发展成一套自托管的编码 Agent 控制中心。

## 什么是 OpenHands？

OpenHands 是面向编码 Agent 的自托管开发控制中心（MIT，约 88K Star），可同时调度 OpenHands、Claude Code、Codex、Gemini 等任意 ACP 兼容 Agent，在本地、远程与云端后端运行。它支持把日常任务编排为自动化工作流，连接 Slack、GitHub、Linear 等工具，按日程或 Webhook 触发，让编码 Agent 成为常驻的工程团队。

### 核心优势

1. **Agent Canvas**：统一调度多后端、多框架 Agent 的自托管控制台
2. **自动化工作流**：连接 Slack / GitHub / Linear，按日程或 Webhook 触发任务
3. **自带开源 Agent**：提供 OpenHands Agent，同时可接入任意第三方 ACP Agent
4. **多后端运行**：本地、远程与云端后端灵活选择，配合沙箱执行

### 市场定位

团队级 Agent 平台里，[MonkeyCode](/project/monkeycode/) 偏「在线云端开发环境 + 需求管理」，[Paperclip](/project/paperclip/) 偏「目标与预算看板」，而 OpenHands 的特点是：

- **ACP 兼容 + 自动化工作流**：不限于自家 Agent，重点在把任意 Agent 接进 Slack/GitHub/Linear 并定时/事件触发
- **老牌开源积累**：前身 OpenDevin，社区与工程沉淀较久

想把「修 issue、跑巡检、定时处理 PR」这类 recurring 工作交给常驻 Agent，OpenHands 的自动化编排是很合适的载体。

## 快速上手

### Docker 启动

```bash
docker run -it --rm --pull=always \
  -e SANDBOX_RUNTIME_CONTAINER_IMAGE=docker.all-hands.dev/all-hands-ai/runtime:latest \
  -e LOG_TO_FILE=true \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v ~/.openhands-state:/.openhands-state \
  -p 3000:3000 \
  docker.all-hands.dev/all-hands-ai/openhands:latest
```

### 配置模型并新建会话

1. 容器启动后在浏览器打开 `http://localhost:3000`
2. 配置 LLM 提供商，新建会话并用自然语言描述开发任务
3. Agent 在沙箱中自动读写代码、执行命令、运行测试并反馈；把常见任务保存为自动化工作流按日程或 Webhook 触发

## 使用建议

- **沙箱隔离必开**：给 Agent 容器化运行环境，限制其对宿主机的访问
- **从高频重复任务切入**：如每日依赖检查、issue 初筛，更容易体现自动化价值
- **接好通知渠道**：连上 Slack / GitHub，任务结果与审批能及时触达团队

## 注意事项

- 前身 OpenDevin，组织由 `All-Hands-AI` 更名为 `OpenHands`，两者指向同一仓库
- Docker 部署需要挂载 `docker.sock` 以拉起沙箱运行时，注意相应的宿主机权限风险
- 自动化工作流会真实改动仓库与发起操作，触发条件与权限要配置谨慎

## 总结

OpenHands 把编码 Agent 升级为一套可自托管、可编排、可自动触发的「常驻工程控制中心」，且兼容 ACP 生态、不锁定单一 Agent。适合想把重复性开发工作系统化交给 Agent 团队的开发者与团队。

---

*本文最后更新于 2027 年 1 月 1 日*
