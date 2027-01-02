---
category: "开发部署"
title: "Claw-Eval：用 300 个人工验证任务与 Pass^3 指标评测自主 Agent"
name: "Claw-Eval"
description: "北大与港大团队开源的 Agent 可信评测框架，全轨迹审计 Completion/Safety/Robustness 三维度，以三次全过的 Pass^3 区分能力上限与可靠性下限。"
pubDate: 2027-01-02T00:32:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "评测", "Benchmark"]
icon: "/icons/claw-eval.png"
---

「这个 Agent 一次做对了」和「这个 Agent 每次都做对」是两回事。Claw-Eval 用 Pass^3（连跑三次全部通过）作主指标，专门把能力的上限和稳定性的下限分开量，是目前对自主 Agent 较为严格的学术评测框架之一。

## 什么是 Claw-Eval？

Claw-Eval 是北大（PKU）与港大（HKU）学术团队（项目负责人 Lei Li）开源（MIT，官网 claw-eval.github.io）的自主 Agent 可信评测框架。它通过 Setup → Execution → Judge 的全轨迹审计，从 Completion（完成度）、Safety（安全性）、Robustness（鲁棒性）三个维度打分；内置 300 个人工验证任务与 2,159 条评分细则，覆盖 general / multimodal / multi_turn 三类场景，以 Pass^3 为主指标、Pass@3 为辅助，并配套在线排行榜及 Hugging Face / 魔搭数据集与 EvalScope 集成。相关论文为 arXiv:2604.06132（2026）。

### 核心优势

1. **高质量人工验证集**：300 个任务 + 2,159 条评分细则，分 3 组 9 类，非自动生成
2. **全轨迹、三维度审计**：不只判最终结果，还审执行过程的安全与抗干扰能力
3. **Pass^3 区分稳定性**：三次全过才得分，能有效戳破「偶尔蒙对」的运气分
4. **可复现基础设施**：Mock 服务、环境快照、审计日志齐备，支持错误注入测试鲁棒性

### 市场定位

Agent 评测框架对比：

- **Claw-Eval**：学术严谨、强调安全与鲁棒、Pass^3 稳定性指标，适合深度评估自主 Agent
- **[Arena](/project/arena/)**：人类盲测投票，看模型综合主观口碑
- **Terminal-Bench / SWE-bench**：聚焦终端与代码修复等单一能力维度

需要判断「Agent 能不能在生产里稳定可靠地干活」，Claw-Eval 的三维度与多次试验设计更有参考价值。

## 快速上手

### 环境准备

推荐用 `uv` 管理依赖并初始化沙箱：

```bash
pip install uv
uv venv --python 3.11
source .venv/bin/activate
export OPENROUTER_API_KEY=sk-or-...
bash scripts/test_sandbox.sh
```

### 启动批量评测

```bash
claw-eval batch --config model_configs/claude_opus_46.yaml --sandbox --trials 3 --parallel 16
```

不同任务组换用 `config_general.yaml`、`config_multimodal.yaml` 等配置；运行需 `OPENROUTER_API_KEY`，需要真实联网搜索的任务另配 `SERP_DEV_KEY`。

## 使用建议

- **看 Pass^3 而非单次通过率**：可靠性比「某次做对」更能预测线上表现
- **关注 Safety / Robustness 分项**：完成度高但安全分低的 Agent 不宜直接放权
- **对照排行榜复核**：结果可提交或比对 claw-eval.github.io 的公开榜单

## 注意事项

- 消歧：另有同名 `AIgenteur/ClawEval`（无连字符，面向 OpenClaw / Hermes Agent 的确定性基准），与本项目不是一回事
- 评测用 LLM 作裁判（如 gemini-3-flash、claude opus 4.6），需自备相应 API 密钥，成本随试验次数上升
- 任务改编自多个公开基准，跑分闸门与依赖版本需按仓库说明对齐

## 总结

Claw-Eval 把「Agent 到底靠不靠谱」拆成完成度、安全性、鲁棒性三把尺子，再用 Pass^3 逼出稳定性真相。对要严肃评估自主 Agent 上线风险的团队，它比单次成功率的参考性强得多；与 [OpenRouter](/project/openrouter/) 的模型接入配合可方便批量跑多模型对比。

---

*本文最后更新于 2027 年 1 月 2 日*
