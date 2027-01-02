---
category: "开发部署"
title: "Hoppscotch：浏览器优先、免安装的开源 API 调试生态"
name: "Hoppscotch"
description: "Postman 的开源替代品，单界面覆盖 HTTP、GraphQL、WebSocket、SSE、Socket.IO 与 MQTT，提供 Web、PWA、桌面、CLI 与自托管形态。"
pubDate: 2027-01-02T00:40:00+08:00
author: "AIBOX"
draft: false
tags: ["API", "调试", "开发", "客户端", "开源"]
icon: "/icons/hoppscotch.png"
---

调个接口还要先下载几百 MB 的客户端、注册账号？Hoppscotch 主打「打开浏览器就能发请求」，而且免费开源、协议覆盖面广，从 HTTP 到 GraphQL、WebSocket、MQTT 都能在一个界面里调试，是 Postman 之外越来越受欢迎的轻量选择。

## 什么是 Hoppscotch？

Hoppscotch 是 Hoppscotch Inc.（创始人 Liyas Thomas）开源（MIT，约 80.6K Star）的 API 开发与调试生态，前身为 2019 年发布的 Postwoman、2020 年更名。它浏览器优先、免安装，覆盖 HTTP、GraphQL、WebSocket、Server-Sent Events、Socket.IO 与 MQTT 六类协议，把请求构造、环境变量、前后置 JavaScript 脚本与断言集中在一个界面；提供 Web（可装为 PWA 离线）、桌面客户端、CLI 与 Docker 自托管四种形态，并支持从 Postman / Insomnia / cURL 一键导入。

### 核心优势

1. **免安装即开即用**：Web 版打开 [hoppscotch.io](https://hoppscotch.io) 就能发请求，另有 PWA 与桌面端
2. **协议覆盖广**：一套界面支持 HTTP、GraphQL、WebSocket、SSE、Socket.IO、MQTT 六种协议
3. **脚本与断言**：前后置 JS 脚本可注入变量、断言状态码与响应体，配合 CLI 在 CI 里跑集合回归
4. **导入导出友好**：从 Postman / Insomnia / cURL 导入，请求可导出为 10 余种语言的代码片段
5. **可自托管**：让请求与集合完全不离开内网，内置代理还能绕开 CORS 限制

### 市场定位

API 客户端对比：

- **Hoppscotch**：开源、浏览器优先、多协议、形态最全，轻量与自托管兼顾
- **[Insomnia](/project/insomnia/)**：原生 OpenAPI 编辑与三种存储后端，桌面体验扎实
- **Postman**：生态与协作最成熟，但闭源、体积与商业化限制较多

追求免安装、开源与自托管，Hoppscotch 的性价比很高。

## 快速上手

### 三种入口

```bash
# Web：直接打开 https://hoppscotch.io（可安装为 PWA）
# 桌面端
brew install --cask hoppscotch          # macOS / Linux
winget install hoppscotch.Hoppscotch    # Windows
# CLI（CI 跑集合测试）
npm i -g @hoppscotch/cli
```

### 发请求与跑测试

Web 端新建请求、选方法填地址即可发送；CLI 侧可直接执行集合里的测试脚本：

```bash
hopp test ./collection.json
```

## 使用建议

- **集合 + 环境变量管理多环境**：把开发/测试/生产地址做成环境变量，切换不改请求
- **CI 里用 `hopp test`**：把接口冒烟测试接入流水线，提交后自动回归
- **涉密请求走自托管**：内网部署 Hoppscotch，避免敏感接口经过公共云

## 注意事项

- **官网与在线应用是两个域名**：官网 hoppscotch.com，在线应用本体 hoppscotch.io，别混淆
- 开源核心为 MIT，SSO、审计日志、AI bot 等属商业付费功能；自托管社区版免费
- Web 版受浏览器 CORS 限制，需借助其内置代理或自托管实例访问非 HTTPS/跨域端点

## 总结

Hoppscotch 用「浏览器优先 + 全开源 + 多协议 + 多形态」重新定义了轻量 API 调试工具，既能临时免安装发个请求，也能靠 CLI 与自托管进入团队和 CI 流程。对不想被 Postman 商业化绑定的开发者，它是最值得尝试的开源替代之一；与 [Insomnia](/project/insomnia/) 可按对 OpenAPI 编辑与存储后端的需求取舍。

---

*本文最后更新于 2027 年 1 月 2 日*
