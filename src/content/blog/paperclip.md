---
category: "Agent"
title: "Paperclip：开源 AI 智能体团队编排平台，以看板方式为目标指派 Agent、分配预算并追踪工作与成本"
name: "Paperclip"
description: "全面解析 Paperclip 的目标驱动编排、Agent 独立配置与预算治理，帮助团队把 Agent 真正投入业务运行。"
pubDate: 2027-01-01T18:22:41+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "多智能体", "平台"]
icon: "/icons/paperclip.png"
---

让 Agent 真正「上班」，光能跑任务还不够：得有人定目标、分配预算、审批动作、看花了多少钱、按组织层级管理。Paperclip 把自己定位成「Agent 的公司」——若 OpenClaw 是员工，Paperclip 就是公司：把一组 Agent 当团队成员管理，按目标而非逐条指令来推进。

## 什么是 Paperclip？

Paperclip 是 paperclipai 开源的 AI 智能体团队编排平台（MIT，约 100K Star），由 Node.js 服务与 React 界面组成：把一组 AI Agent 当作团队成员管理，可设定业务目标、为每个 Agent 单独选择模型与运行框架、分配预算并审批，从统一看板追踪任务进度与成本。适合希望把 Agent 真正投入业务运行的团队自托管使用。

### 核心优势

1. **目标驱动**：主流程是「设定目标 → 组建团队 → 审批运行」，按下目标而非拉取请求来管理
2. **Agent 独立配置**：每个 Agent 可单独指定模型与运行框架（harness）
3. **组织与治理**：内置组织架构、预算、治理与目标对齐机制
4. **自托管**：无需 Paperclip 账号，数据与流程自主掌控
5. **成本可视化**：统一看板追踪各 Agent 的任务进度与花费

### 市场定位

Agent 编排平台里，[Buzz](/project/buzz/) 侧重「人与 Agent 平等协作的房间」，[Octop](/project/octop/) 侧重「多用户与工作区后端隔离」，而 Paperclip 的独特点是「**公司化的目标 / 预算 / 治理层**」：

- 官方自述：「若 OpenClaw 是员工，Paperclip 就是公司」
- 与 [MonkeyCode](/project/monkeycode/)、[OpenHands](/project/openhands/) 相比，Paperclip 更偏业务目标与成本治理，而非具体开发环境

适合已经有一批 Agent、需要把它们纳入预算与审批体系来规模化运营的团队。

## 快速上手

### 本地初始化

```bash
npx paperclipai@latest onboard --yes
```

### 创建目标与团队

1. 运行上述命令完成本地初始化（默认绑定本机回环地址）
2. 浏览器打开 Web 控制台，新建业务目标、添加 Agent 并为每个 Agent 指定模型与运行框架
3. 给 Agent 分配预算并指派任务，在看板上跟踪进度与花费，逐步审批推进目标

## 使用建议

- **从单一目标试点**：先跑通一个目标与两三个 Agent，再扩展到完整组织架构
- **设好预算上限**：给每个 Agent 配预算与审批门槛，避免无人值守时成本失控
- **按角色选模型与框架**：不同岗位配不同能力与价位的模型，兼顾效果与成本

## 注意事项

- 开源 MIT，创建于 2026-03-02，文档见 [docs.paperclip.ing](https://docs.paperclip.ing)
- 需自备模型 API Key（支持 Anthropic、OpenAI、OpenRouter 等）；官方另提供云端版等待名单
- 自托管部署时注意 Web 控制台的访问控制与密钥保管

## 总结

Paperclip 补上了 Agent 规模化落地最缺的一层：目标、组织、预算、审批与成本看板。如果你已经不满足于「让一个 Agent 跑任务」，而是想带一支有预算、有治理的 Agent 团队，Paperclip 是很契合的框架。

---

*本文最后更新于 2027 年 1 月 1 日*
