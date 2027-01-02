---
category: "开发部署"
title: "E2B：给 AI Agent 一个跑代码的云端隔离沙箱"
name: "E2B"
description: "开源 Agent 代码执行基础设施，每个会话分配一个独立 microVM，支持命令、文件、代码解释器与桌面操作，可托管也可自托管。"
pubDate: 2027-01-02T00:36:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "沙箱", "基础设施", "开源"]
icon: "/icons/e2b.png"
---

让 AI Agent 真正「动手干活」，就得让它能执行代码、装依赖、开浏览器。但把模型生成的代码直接跑在自己机器上风险太高。E2B 的思路是给每个会话开一台一次性的云端微虚拟机：Agent 在里面随便折腾，宿主环境毫发无损。

## 什么是 E2B？

E2B 是 e2b-dev 开源（Apache-2.0，约 13.8K Star，官网 e2b.dev）的 Agent 代码执行沙箱基础设施。每会话分配一个独立 microVM，从快照秒级启动，支持暂停/恢复与网络出口策略；提供 JavaScript 与 Python SDK，可在沙箱内执行命令、读写文件、驱动浏览器与桌面，并支持自定义模板。它兼容 OpenAI Agents SDK、Claude Code、Codex 或自研 harness 等任意 Agent 框架，200+ MCP server 可在沙箱内调用；既可托管于 E2B Cloud，也能通过 `e2b-dev/infra`（Terraform）自托管到自有 AWS / GCP（BYOC）。

### 核心优势

1. **强隔离、秒级启动**：每会话一个 microVM，快照启动 + pause/resume，安全与效率兼顾
2. **三类 SDK 覆盖全流程**：Sandbox（命令/文件）、Code Interpreter（runCode）、Desktop（鼠标键盘截图与桌面串流）
3. **框架无关**：不绑定特定模型或 Agent 框架，可挂 200+ MCP 服务
4. **可自托管、企业级合规**：SOC 2 Type II，Apache-2.0 运行时支持 BYOC 部署进自有云

### 市场定位

Agent 执行环境对比：

- **E2B**：SDK 驱动的云端隔离 microVM，面向「Agent 跑代码/用工具」的执行侧
- **[exe.dev](/project/exe-dev/)**：直接给可 SSH 的完整持久 Linux 虚拟机，偏「给 Agent 一台开发机」
- **本地 Docker 沙箱**：零外部依赖，但隔离与弹性扩缩要自己运维

与 [Ollama](/project/ollama/)、[LocalAI](/project/localai/) 的分工很清楚：那两者解决「模型在哪跑」，E2B 解决「Agent 的代码和工具在哪跑」。已被 Genspark、Manus 等产品采用。

## 快速上手

### 安装与配置

```bash
pip install e2b      # Python（或 npm i e2b）
```

先在 e2b.dev 注册取得 API Key，设置 `E2B_API_KEY=e2b_***`。

### 运行第一条沙箱命令

```python
from e2b import Sandbox

with Sandbox.create() as sandbox:
    result = sandbox.commands.run('echo "Hello from E2B!"')
    print(result.stdout)
```

跑代码需另装 `e2b-code-interpreter`，桌面操作需装 `e2b-desktop`。

## 使用建议

- **用自定义模板预制环境**：把常用依赖打进模板快照，避免每次会话重复安装
- **善用 pause/resume**：长任务间歇挂起沙箱，比反复冷启动省时省钱
- **收紧网络出口策略**：按任务限定能否出网，降低沙箱被滥用的风险

## 注意事项

- 云端执行会经过 E2B 服务，敏感数据与代码需评估合规，或走 BYOC 自托管
- 自托管目前支持 AWS / GCP，暂不支持 Azure 与通用 Linux 裸机
- 按会话时长与资源计费，注意给沙箱设超时与自动回收

## 总结

E2B 把「让 Agent 安全地跑代码」做成了标准化的云端沙箱服务：强隔离、快启动、框架无关，还能自托管。凡是涉及代码执行、数据分析或桌面操作的 Agent，都不该直接在宿主上裸跑，E2B 正是补上这层执行隔离的成熟选择。

---

*本文最后更新于 2027 年 1 月 2 日*
