---
category: "辅助工具"
title: "dsh-our-free-model：给 dsh 装上免 Key 的免费前沿模型插件"
name: "dsh-our-free-model"
description: "dsh 的模型插件，免登录免 API Key 即可使用 DeepSeek、Kimi 等前沿模型，清单随上游刷新，附带本地 OpenAI 兼容转发端口。"
pubDate: 2027-01-02T01:23:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "模型路由", "插件", "免费"]
icon: "/icons/dsh-our-free-model.png"
---

想在没有 API Key 的情况下先在 dsh 里体验 DeepSeek、Kimi 这些前沿模型？dsh-our-free-model 是一个纯插件挂载的模型包：装上即免登录、免注册、免 Key，模型清单每次刷新时向上游重新拉取，并按本机网络出口实测可用性。

## 什么是 dsh-our-free-model？

dsh-our-free-model 是 Ebony-Vinyl 开源（MIT，约 7.9K Star，beta 状态，适配 dsh 0.1.5–0.1.7-rc.2）的 dsh 模型插件。装上后无需账号、注册或 API Key 即可使用 DeepSeek V4.1 Flash、Kimi K3 等前沿模型且免费不限量；模型清单每次刷新向上游重拉、不存静态快照，作者声明免费车道上游为 OpenCode 的 Zen 网关与 Kilo AI 的公共网关（直连、不经第三方中转）。它纯插件挂载、零依赖、不改内核，附带本地 OpenAI 兼容转发端口、公告中心、SHA-256 校验的一键升级与代码热重载，思考强度映射为真实 token 预算（Light/Balanced/Deep 约 2048/8192/模型上限）。

### 核心优势

1. **零配置免费**：免登录、免 Key、不限量，装上即用
2. **清单动态刷新**：跟随上游实时更新模型与能力字段，不存静态快照
3. **可用性自测**：被拒或限区的模型自动移出选择器并注明原因
4. **完善周边**：公告推送、一键升级（校验+原子替换+失败回滚）、热重载、OpenAI 兼容端口

### 市场定位

免费/公共模型接入对比：

- **dsh-our-free-model**：dsh 专用插件，走公共网关，零配置免 Key
- **[FreeRouter](/project/freerouter/)**：面向应用的跨网关路由中介层，商业服务
- **[OmniRoute](/project/omniroute/)**、**[Magpie](/project/magpie/)**：同属模型路由/网关层，形态各异

与 [GPT4Free](/project/gpt4free/) 一样依赖公共上游策略，便利性高但稳定性受外部影响。

## 快速上手

### 安装

在 dsh 插件市场安装该插件，或直接克隆到 dsh 插件目录：

```bash
git clone https://github.com/Ebony-Vinyl/dsh-our-free-model.git
```

### 使用

在 dsh 模型选择器中挑可用模型直接对话；思考强度可选 Light / Balanced / Deep。

## 使用建议

- **先看可用性标注**：按本机网络出口实测，选标记为可用的模型
- **别用于生产关键链路**：公共免费网关随时可能变更策略，适合尝鲜与轻量实验
- **留意 README 的「上游是哪些源」与「免责声明」**：了解数据来源与边界

## 注意事项

- **可用性风险**：依赖第三方公共网关，项目本身不保证稳定，作者明确由使用者自行实测
- beta 状态，仅适配特定 dsh 版本区间，升级 dsh 后留意兼容性
- 免 Key 不等于无限制，遵守上游网关的使用条款

## 总结

dsh-our-free-model 把「零配置试前沿模型」做到了极致，动态清单、可用性自测与一键升级等细节也很周到。它非常适合个人在 dsh 里低成本体验 DeepSeek、Kimi 等模型；但公共网关的稳定性不可控，严肃用途仍应配自有 Key 的网关如 [LiteLLM](/project/litellm/) 或 [OpenRouter](/project/openrouter/)。

---

*本文最后更新于 2027 年 1 月 2 日*
