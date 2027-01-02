---
category: "开发部署"
title: "Smithery：MCP 服务器的注册中心与一键接入平台"
name: "Smithery"
description: "MCP 生态的包管理器，集中搜索、安装、发布 MCP 服务器与 Agent Skills，OAuth 与凭据由平台托管，配开源 CLI 一条命令接入客户端。"
pubDate: 2027-01-02T01:03:00+08:00
author: "AIBOX"
draft: false
tags: ["MCP", "平台", "CLI", "注册中心", "开源"]
icon: "/icons/smithery.png"
---

给 Claude、Cursor、VS Code 配 MCP 服务器，最烦的往往是逐家申请 OAuth、保存 API Key、维护本地配置。Smithery 把 MCP 服务器和 Agent Skills 做成了一个注册中心加托管平台：搜到想要的服务器，一条命令就装进客户端，授权与凭据交给平台代管。

## 什么是 Smithery？

Smithery（官网 smithery.ai，CLI 开源于 `arcadeai-labs/smithery-cli`，AGPL-3.0）是 MCP 服务器的注册与托管平台，相当于 MCP 生态的包管理器。开发者可搜索、一键接入并发布 MCP 服务器与 Agent Skills，OAuth 授权、token 刷新、凭据注入与连接生命周期由平台代管，本地无需存放各家 API Key；配套 CLI 支持命令行搜索、安装、调用工具与发布，接入 Claude、Cursor、VS Code 等客户端。2026-08 Smithery 被 Arcade.dev 收购，CLI 仓库随之迁址，域名与品牌继续运营。

### 核心优势

1. **托管授权**：OAuth、token 刷新与凭据注入由平台代管，本地配置不落 API Key
2. **一键接入**：`npx smithery mcp add <server>` 直接把服务器写进本地客户端配置
3. **MCP + Skills 双索引**：除 MCP 服务器外还索引 Anthropic 的 Agent Skills 格式，可分发技能
4. **免费起步**：Hobby 档含 50,000 RPC/月与 3 个 namespace，发布服务器到注册表免费

### 市场定位

MCP 生态工具对比：

- **Smithery**：MCP 服务器与技能的注册、分发与托管平台（含托管 OAuth）
- **具体 MCP 服务本体**：装进客户端供调用的单个工具服务器，是注册中心里的「内容」
- **自建 MCP 配置**：完全自主但要自己处理授权、密钥与分发

要批量发现和安装 MCP 工具、又不想自管凭据，Smithery 省事很多。

## 快速上手

### 安装 CLI

```bash
npm install -g smithery@latest   # 需 Node.js 20+
```

### 搜索、安装与调用

```bash
smithery mcp search "github"                     # 搜索注册表
smithery mcp add exa --client claude             # 写入 Claude 客户端配置
smithery tool call exa search '{"query": "..."}' # 调用已连接服务器的工具
```

## 使用建议

- **先搜再装**：用 `mcp search` 找官方/高口碑服务器，避免装到第三方逆向包
- **凭据交给托管**：借平台代管 OAuth，减少本地明文密钥的泄露面
- **留意 RPC 额度**：Hobby 档 5 万 RPC/月，重度调用前估算或升级

## 注意事项

- CLI 为 AGPL-3.0（另有 MIT 的 `@smithery/sdk`、Apache-2.0 的 `@smithery/api`），平台为商业托管服务
- 2026-08 被 Arcade.dev 收购，仓库由 `smithery-ai/cli` 迁至 `arcadeai-labs/smithery-cli`，旧地址重定向
- 同名消歧：`lza6/smithery-2api` 等第三方逆向代理非官方，需自备 Cookie，谨慎使用

## 总结

Smithery 把 MCP 服务器的「发现、安装、授权、发布」收敛成一条命令与一个托管平台，显著降低了给 AI 客户端配工具的摩擦。对想在 Claude / Cursor 里快速挂一批 MCP 服务、又不想自管 OAuth 与密钥的用户，它是当前最顺手的中转站；采用前留意 AGPL 许可与平台托管的数据边界。

---

*本文最后更新于 2027 年 1 月 2 日*
