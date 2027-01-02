---
category: "Skills&MCP"
title: "WeWrite：从热点抓取到微信草稿箱的公众号全流程 Skill"
name: "WeWrite"
description: "覆盖热点抓取、选题、写作、SEO、视觉 AI 配图、排版并直推微信草稿箱的公众号全流程技能。"
pubDate: 2027-01-01T19:15:08+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "公众号", "写作"]
icon: "/icons/wewrite.png"
---

一篇公众号文章背后是热点追踪、选题、写作、SEO、配图、排版、入草稿箱一长串动作。WeWrite 把这条链路做成一条龙的 AI Skill：从发现热点开始，一路自动推进到把成稿送进微信草稿箱，让个人作者也能拥有「一个编辑部」的产能。

## 什么是 WeWrite？

WeWrite 是 oaker-io 开源的公众号全流程技能（约 2.5K Star，官网 skills.sh/oaker-io/wewrite）。它覆盖「热点抓取 → 选题 → 写作 → SEO → 视觉 AI → 排版 → 微信草稿箱」的完整工作流，支持从热点发现到最终发布的自动化衔接，并可直接将成稿推送到微信草稿箱。

### 核心优势

1. **全链路自动化**：从热点到草稿箱，环节衔接顺畅
2. **自带视觉 AI 配图**：写作同时解决配图，不必来回切换工具
3. **含 SEO 环节**：兼顾公众号内传播与搜索可见性
4. **直推草稿箱**：成稿自动进入微信草稿箱，减少手动搬运

### 市场定位

公众号类技能对比：

- **热点驱动全流程型**：WeWrite，强调从热点抓取起步并直推草稿箱
- **环节细分套件型**：[wechat-article-skills](/project/wechat-article-skills/)（9 个子技能）、[baoyu-skills](/project/baoyu-skills/)（创作+效率合集）
- **排版专精型**：[xiaohu-wechat-format](/project/xiaohu-wechat-format/)、[humanizer-zh](/project/humanizer-zh/)（去 AI 味）

想让 AI 从「今天写什么」一路管到「进草稿箱」，WeWrite 最一气呵成；想逐环节精调或只做排版，另两者更灵活。

## 快速上手

### 安装

```bash
npx skills add oaker-io/wewrite
```

### 从热点到成稿

```text
用 wewrite 从今天的 AI 热点里选一个适合本账号的选题，
完成写作、配图与排版后推送到微信草稿箱
```

Agent 会按流程依次完成热点检索、选题、成文、配图与排版，最后调用发布能力进入草稿箱。

## 使用建议

- **先配好微信凭据**：草稿箱推送依赖授权，提前验证避免最后一步卡住
- **选题后人工确认**：热点自动选题快，但账号定位与观点仍需你把关
- **发布前过一遍去 AI 味**：可接 [humanizer-zh](/project/humanizer-zh/) 润色，减少模板腔

## 注意事项

- 视觉配图与发布可能依赖外部服务与 API Key，注意费用与凭据安全
- 热点抓取的时效与来源受网络环境影响
- 成稿务必人工审校事实、版权与合规，草稿箱不等于自动群发

## 总结

WeWrite 把公众号从热点到草稿箱的全流程收进一个 Skill，适合想大幅压缩内容生产周期的个人或小组。把选题与终审留给自己、把重复环节交给它，是较省力的人机分工。

---

*本文最后更新于 2027 年 1 月 1 日*
