---
category: "Skills&MCP"
title: "Darwin Skill：用 9 维评分与验证门控自动优化技能"
name: "Darwin Skill"
description: "集成 SkillLens 9 维评分与验证门控的自主技能优化器，用爬山算法和 Git 版本控制迭代 SKILL.md 并生成可视化结果卡片。"
pubDate: 2027-01-01T19:12:22+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "优化", "评测"]
icon: "/icons/darwin-skill.png"
---

写好一个 `SKILL.md` 不难，难的是知道它到底好不好、哪里该改。Darwin Skill 把「评估—改进—验证」做成自动循环：按微软 SkillLens 的 9 维标准给技能打分，用爬山算法逐轮优化，并用 Git 记录每次迭代，最后给出一张可视化结果卡片。

## 什么是 Darwin Skill？

Darwin Skill 是 alchaincyf 开源的技能优化器（约 4.1K Star，官网 bookai.top，skills.sh 安装量约 7.4K）。它面向 `SKILL.md` 文件，集成 Microsoft Research 的 SkillLens 9 维加权评分（结构、效果、元技能黑名单等维度）、SkillOpt 的验证门控设计，以及人在回路检查点。通过爬山算法不断尝试改进，配合 Git 版本控制保留每一次进化，并产出视觉化结果卡片。

### 核心优势

1. **9 维量化评分**：基于 SkillLens 标准，把「技能质量」变成可比较的分数
2. **自动迭代**：爬山算法逐轮改进，验证门控挡住退化版本
3. **可追溯**：每次优化由 Git 记录，随时对比或回滚
4. **人在回路**：关键节点留出人工检查，不完全放任自动改
5. **结果可视化**：生成评分卡片，便于横向比较不同版本

### 市场定位

围绕「技能质量」有几类工具：

- **创建与评测型**：Anthropic 官方 [skill-creator](/project/skill-creator/) 提供从草稿到基准测试的完整工作流
- **自动优化型**：Darwin Skill 主打用评分驱动自动爬山优化
- **安装前安全审计型**：[skill-vetter](/project/skill-vetter/) 负责查恶意代码与风险

想从零造技能用 skill-creator，想给已有技能「提分」用 Darwin Skill，担心安全用 skill-vetter，三者可串成一条技能工程流水线。

## 快速上手

### 安装

```bash
npx skills add https://github.com/alchaincyf/darwin-skill --skill darwin-skill
```

### 评估并优化一个技能

```text
用 darwin-skill 评估并优化 skills/my-skill/SKILL.md，输出 9 维评分卡片
```

工具会先给出基线评分，再在验证门控下逐轮尝试改进，把通过验证的版本以 Git 提交形式保存，最终产出结果卡片。

## 使用建议

- **先固定评测样例**：优化前准备一组有代表性的任务，让「效果分」有稳定依据，避免只优化文字结构
- **善用人在回路**：在关键迭代处人工审阅 diff，防止算法为了刷分而偏离技能真实用途
- **配合 skill-creator**：用 skill-creator 搭骨架，再用 Darwin Skill 打磨描述与结构

## 注意事项

- 评分与自动优化依赖底层模型，结果存在波动，建议多次运行取稳定结论
- 务必在独立的 Git 仓库或分支中运行，方便回滚不理想的迭代
- 分数高不等于实际好用，最终仍要以真实任务表现为准

## 总结

Darwin Skill 把技能优化从「凭感觉改」变成「按 9 维评分 + 验证门控迭代进化」。对维护多个自定义技能、希望系统化提升质量的开发者，它是一个很趁手的自动打磨工具。

---

*本文最后更新于 2027 年 1 月 1 日*
