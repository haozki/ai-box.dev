---
category: "前端框架"
title: "OpenBrand：输入网址即提取品牌资产的开源工具"
name: "OpenBrand"
description: "从任意网站抓取 Logo、品牌配色与背景图的开源工具，返回结构化数据，无需 API Key，可作 npm 库服务端调用或自托管，是 Brandfetch 类商业服务的开源替代。"
pubDate: 2027-01-01T22:42:15+08:00
author: "AIBOX"
draft: false
tags: ["品牌资产", "抓取工具", "开源", "设计资源"]
icon: "/icons/openbrand.png"
---

做客户墙、集成页或竞品对比时，常常需要一批品牌的 Logo 与配色。逐个去官网翻很费劲，商业 API（Brandfetch 等）又要收费。OpenBrand 的思路很直接：给它一个网址，它把该站的品牌资产结构化抓出来——Logo、配色、背景图一次拿齐，还不用 API Key。

## 什么是 OpenBrand？

OpenBrand 是 tight-studio 开源的品牌资产提取工具（约 800 Star，MIT，官网 openbrand.sh）。它抓取目标站点的 Logo、品牌配色与背景图，返回结构化数据（`logos`、`colors`、`backdrop_images` 等）；失败时返回带错误码的结果（如 `ACCESS_BLOCKED`、`NOT_FOUND`）。既可作为 npm 库在服务端调用，也可按 Next.js 应用自托管，无需 API Key，技术栈为 Next.js + React + TypeScript + Cheerio + Sharp，定位为 Brand.dev 等商业服务的开源替代。

### 核心优势

1. **网址进、资产出**：一次调用拿齐 Logo、配色与背景
2. **结构化错误**：失败带错误码，便于批量采集时分类处理
3. **两种用法**：npm 库服务端调用，或自托管 Web 应用
4. **零 Key 零费用**：无 API Key 要求，MIT 开源

### 市场定位

品牌素材获取方式对比：

- **按站点实时提取**：OpenBrand，长尾品牌与自动化的最优解
- **预置单色图标库**：[Simple Icons](/project/simple-icons/)，主流品牌命中率最高但只有单色标
- **完整彩色标志站**：[logo.wine](/project/logo-wine/)，人工挑选大牌最快但无法批量
- **商业 API**：Brandfetch 等，稳定但要付费

要在自己产品里动态展示集成伙伴的品牌墙，OpenBrand 这类工具几乎是必经之路。

## 快速上手

### 安装

```bash
npm add openbrand
```

### 提取品牌资产

```js
import { extractBrandAssets } from "openbrand";

const result = await extractBrandAssets("https://stripe.com");
if (result.ok) {
  console.log(result.data.brand_name, result.data.logos, result.data.colors);
}
```

传入网址即拿到该品牌的 Logo、配色与背景资产及元数据；失败时按错误码处理即可。

## 使用建议

- **批量采集做好错误分类**：`ACCESS_BLOCKED` 的站点走人工兜底
- **抓取结果做缓存**：品牌资产变化不频繁，缓存可省重复抓取
- **商用展示先核对授权**：工具只负责提取，商标使用权仍在品牌方

## 注意事项

- 项目较新（2026-03 创建），star 约 800，成熟度低于老牌库
- 目标站点的反爬策略会影响成功率，核心站点建议人工复核结果
- 自托管方式：`git clone` 后 `bun install && bun dev`，默认监听 3000 端口
- MIT 许可，商用无障碍

## 总结

OpenBrand 把「拿一个品牌的 Logo 和配色」压缩成一次函数调用，无 Key、可自托管、结果结构化。做品牌墙、集成目录或竞品分析的数据源，它是商业服务的实用开源平替。

---

*本文最后更新于 2027 年 1 月 1 日*
