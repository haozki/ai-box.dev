---
category: "资源导航"
title: "ClawHub：OpenClaw 生态的官方 Agent 技能市场"
name: "ClawHub"
description: "OpenClaw 官方技能注册中心，分发 SKILL.md 技能文件，支持向量语义搜索、semver 版本管理、星级下载量信号与 VirusTotal 安全扫描。"
pubDate: 2027-01-02T02:18:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "OpenClaw", "Agent Skills", "市场", "开源"]
icon: "/icons/clawhub-ai.png"
---

如果说 npm 分发的是 JavaScript 包，ClawHub 分发的是「AI Agent 技能」——一个个 `SKILL.md` 文件。作为 OpenClaw 生态的官方市场，它把技能的发布、版本化、语义搜索与安全扫描收进一套命令行和网站里。

## 什么是 ClawHub？

ClawHub 是 [openclaw/clawhub](https://github.com/openclaw/clawhub)（官网 clawhub.ai，约 9.4K Star，MIT）的 OpenClaw 官方技能市场。开发者可发布、版本化、搜索并安装 AI Agent 技能（SKILL.md 文件），平台支持向量语义搜索（自然语言找技能）、semver 版本管理、星级与下载量等社区信号，并接入 VirusTotal 做安全扫描、提供社区举报机制。技能默认安装到工作区 `./skills/`，新开会话后 OpenClaw 自动加载。

### 核心优势

1. **向量语义搜索**：用自然语言描述需求即可发现技能
2. **版本与依赖管理**：semver 版本化，安装可追溯
3. **安全扫描**：与 VirusTotal 集成，配合社区举报降低恶意技能风险
4. **一条命令安装**：`clawhub install <owner>/<skill>`，装到工作区自动生效

### 市场定位

OpenClaw 技能生态对比：

- **官方发布与分发注册中心**：ClawHub
- **社区策展与分类发现**：[clawskills-sh](/project/clawskills-sh/)，按 40+ 分类整理 5400+ 技能
- **跨助手技能清单**：[awesome-agent-skills](/project/awesome-agent-skills/)

要发布技能或按官方渠道安装，用 ClawHub；想按分类逛逛挑灵感，可配合 clawskills.sh。

## 快速上手

### 安装

```bash
npm install -g clawhub
```

### 基本使用

```bash
clawhub search "email automation"
clawhub install <owner>/<skill>
```

技能装到 `./skills/`，新开会话后 OpenClaw 自动加载。

## 使用建议

- **安装前看扫描与社区信号**：优先星级、下载量正常且通过安全扫描的技能
- **锁定版本**：生产环境固定 semver，避免上游更新带来行为变化
- **审阅 SKILL.md**：技能含指令与脚本，落地前过一遍内容

## 注意事项

- MIT 许可，作为 OpenClaw 生态核心基础设施，社区驱动分发
- 技能本质是给 Agent 的指令与脚本，仍需注意来源可信度与权限
- 默认装到当前工作区，全局或多项目使用留意路径

## 总结

ClawHub 把 Agent 技能的分发标准化成了「搜索—安装—版本—安检」的完整链条，是 OpenClaw 生态运转的中枢。搭配 clawskills.sh 的分类策展，找技能与装技能都有了可靠路径。

---

*本文最后更新于 2027 年 1 月 2 日*
