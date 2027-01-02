---
category: "资源导航"
title: "public-apis：50+ 分类的免费公开 API 接口大全"
name: "public-apis"
description: "汇总各领域可免费调用的公开 API，每条标明描述、认证方式、HTTPS 与 CORS 支持，约 48.5 万 Star，是公开 API 索引中收录较广的一份。"
pubDate: 2027-01-02T02:28:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "API", "清单", "开源"]
icon: "/icons/public-apis.png"
---

做原型、跑数据采集或教学演示时，常常需要一个现成的免费数据源。public-apis 按 50 多个主题收录可免费调用的公开接口，每条还标清认证方式、是否支持 HTTPS 与 CORS，让你一眼判断能不能在前端直接调用。

## 什么是 public-apis？

public-apis 是 [public-apis/public-apis](https://github.com/public-apis/public-apis)（约 485.4K Star，MIT）的公开 API 清单。它覆盖动物、动漫、天气、金融、政府开放数据、机器学习、新闻、地理编码、视频、翻译等 50 余个主题，每条给出接口描述、认证方式（无认证 / apiKey / OAuth）、是否支持 HTTPS 与 CORS；条目统一指向接口官方文档，不托管数据本身，社区以 PR 形式持续补录与剔除失效接口，是同类索引中收录较广、star 最高的一份。

### 核心优势

1. **50+ 主题覆盖广**：从天气、金融到开放数据、机器学习
2. **认证与 CORS 标注**：判断能否前端直调、要不要申请 key
3. **社区维护剔除失效**：可用性相对有保障
4. **48.5 万 Star**：生态认知度高、资料易查

### 市场定位

免费资源清单对比：

- **可调用公开 API 接口**：public-apis
- **带免费额度的基础设施服务**：[free-for-dev](/project/free-for-dev/)
- **免费 LLM 推理接口**：[awesome-free-llm-apis](/project/awesome-free-llm-apis/)

需要一个轻量、免认证或低门槛的数据源做 Demo，先翻 public-apis 对应分类。

## 快速上手

### 基本使用

无需安装。在 README 的 Index 点入目标分类（如 Weather），按表格中的接口名与描述挑选，点链接进入接口文档页，再按文档给出的地址与认证方式发起请求：

```bash
curl "https://api.example.com/v1/endpoint?apiKey=YOUR_KEY"
```

## 使用建议

- **优先选无认证 + 支持 CORS**：纯前端 Demo 最省配置
- **看条款再商用**：免费公开接口常有限流或非商用限制
- **生产环境自建兜底**：第三方公开接口可用性无 SLA 保障

## 注意事项

- 仓库 homepage 指向 APILayer 推广链接，非独立官网；README 顶部现为赞助内容
- 接口可用性与条款由各提供方决定，可能随时变更
- 仅做索引，不托管数据，也不对接口稳定性负责

## 总结

public-apis 用一张按主题组织、标注认证与 CORS 的大表，把「找个免费数据源」变成几秒钟的事。它是原型开发与教学演示里最常备的 API 索引之一。

---

*本文最后更新于 2027 年 1 月 2 日*
