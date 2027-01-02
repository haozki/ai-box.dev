---
category: "开发部署"
title: "Insomnia：支持三种存储后端的开源跨平台 API 客户端"
name: "Insomnia"
description: "Kong 维护的 API 客户端，覆盖 REST、GraphQL、gRPC、WebSocket 与 SSE，内置 OpenAPI 编辑、测试套件与 Mock 服务。"
pubDate: 2027-01-02T00:42:00+08:00
author: "AIBOX"
draft: false
tags: ["API", "调试", "开发", "客户端", "开源"]
icon: "/icons/insomnia.png"
---

API 调试工具不少，但能把「集合存本地、存 Git、还是存云端」都交给你选的并不多。Insomnia 正是以灵活的存储后端和原生 OpenAPI 编辑著称：个人可以免账号纯本地用，团队则能把接口定义直接跟项目仓库一起做版本管理。

## 什么是 Insomnia？

Insomnia 是 API 网关厂商 Kong 维护的开源（Apache-2.0，约 40K Star，官网 insomnia.rest）跨平台桌面 API 客户端，覆盖 REST、GraphQL、gRPC、WebSockets 与 Server-Sent Events 等协议，把接口的调试、设计、测试与 Mock 集中在一个界面。它提供 Local Vault（纯本地）、Git Sync（直连任意第三方 Git 仓库）、Cloud Sync（可选端到端加密）三种存储后端，内置原生 OpenAPI 编辑器、测试套件、集合运行器与云端/自托管 Mock 服务，并有官方 CLI 用于 CI/CD 中的 lint 与测试。

### 核心优势

1. **三种存储后端自由选**：本地免账号、Git 随仓库版本化、云端可选端到端加密
2. **原生 OpenAPI 编辑**：可视化设计与预览接口文档，设计与调试一体
3. **测试与 Mock 配套**：内置测试套件、集合运行器及 Mock 服务，覆盖联调全流程
4. **CLI 进 CI**：官方 CLI 可在流水线里做接口 lint 与自动化测试
5. **插件扩展**：支持第三方插件，Scratch Pad 免账号模式即开即用

### 市场定位

API 客户端对比：

- **Insomnia**：原生 OpenAPI 编辑 + 三种存储后端，桌面体验与版本管理兼顾
- **[Hoppscotch](/project/hoppscotch/)**：浏览器优先、协议最多、形态最全，免安装与自托管突出
- **Postman**：协作生态最成熟，但闭源且商业化限制较多

想要「接口定义随 Git 走」或看重 OpenAPI 设计能力，Insomnia 更合拍；追求免安装与多协议则可看 Hoppscotch。

## 快速上手

### 安装

从官网 insomnia.rest 下载对应平台安装包（macOS / Windows / Linux）。

### 发第一个请求

1. 新建 Collection → New HTTP Request
2. 填入方法与地址，如 `GET https://api.github.com/users/octocat`
3. 点击 Send，右侧查看状态码、耗时、响应头与格式化正文

需要团队协作时，把集合切到 Git Sync 并关联仓库，接口定义即随代码一起提交与审查。

## 使用建议

- **团队用 Git Sync**：集合跟着仓库走，接口变更能进 PR 评审，避免「谁的电脑上才是最新的」
- **个人用 Scratch Pad**：临时调试不必注册账号，本地模式足够
- **Mock 先行**：前后端并行开发时先用 Mock 服务定契约，减少互相等待

## 注意事项

- 完整功能需注册账号，但本地 Scratch Pad 模式可免账号使用
- 由 Kong 维护，与 Kong 生态的网关能力有天然衔接，但不强制使用 Kong
- 商业团队使用云端协作功能需留意官方的席位与计费政策

## 总结

Insomnia 以「三种存储后端 + 原生 OpenAPI 编辑 + 测试/Mock/CLI」在开源 API 客户端里占据了独特位置，尤其适合希望接口定义纳入 Git 版本管理的团队。它与更轻量的 [Hoppscotch](/project/hoppscotch/) 各有侧重，按是否需要 OpenAPI 设计与仓库协同来选即可。

---

*本文最后更新于 2027 年 1 月 2 日*
