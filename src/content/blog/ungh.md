---
category: "开发部署"
title: "ungh：免 token 的 GitHub 元数据匿名缓存只读 API"
name: "ungh"
description: "unjs 出品的 GitHub API 代理层，把星数、贡献者、文件树、README、Release 等收敛成精简 JSON 端点，免鉴权、边缘缓存、可自托管。"
pubDate: 2027-01-02T01:06:00+08:00
author: "AIBOX"
draft: false
tags: ["开发", "API", "GitHub", "服务", "开源"]
icon: "/icons/ungh.png"
---

脚本里想查个 GitHub 仓库的星数，却不想为每个环境配 token、也不想撞上未认证 60 次/小时的限制？ungh 把常用仓库元数据收敛成免鉴权、边缘缓存的精简 JSON 接口，一条 `curl` 就能拿到干净结果，是 unjs 生态里很实用的小基建。

## 什么是 ungh？

ungh 是 unjs（Unified JavaScript Tools，作者 pi0 / Pooya Parsa）开源（MIT，约 690 Star，官网 ungh.cc）的 GitHub API 匿名代理服务，为仓库元数据提供精简、缓存的只读接口，免去申请与轮换 token 的麻烦。它把星数、贡献者、文件树、README、Release、分支、组织与用户等查询收敛为稳定端点，剔除 GitHub REST API 的冗余字段，跑在 Cloudflare Workers + KV 上并做边缘缓存；支持星数批量聚合（`/stars/{repos}` 可用 `,`/`+`/空格分隔，`{owner}/*` 一次取整个组织），也可借 `wrangler.toml` 自托管。

### 核心优势

1. **免 token、免额度焦虑**：不消耗 GitHub 未认证额度，也不必在多环境维护 token
2. **响应精简**：如 `/repos/{owner}/{name}` 仅回传 id、name、description、stars、forks、defaultBranch 等核心字段
3. **端点覆盖实用**：仓库、贡献者、文件树、README、Release、分支、组织、用户一应俱全
4. **星数批量聚合**：`/stars/{owner}/*` 一次拿回整个组织的星数，做项目盘点很方便
5. **边缘缓存 + 可自托管**：Cloudflare Workers 加速，MIT 源码可部署到自有 Workers

### 市场定位

GitHub 元数据取数方式对比：

- **ungh**：输出精简结构化 JSON，免鉴权、带边缘缓存，适合脚本与站点构建
- **[Shields.io](/project/shields-io/)**：把元数据渲染成徽章图片，适合 README 展示
- **GitHub REST / GraphQL API**：数据最全、需鉴权，适合复杂与写操作

与 Shields.io 同为 GitHub API 限流时的兜底取数源，区别是一个给 JSON、一个给图片；与 [Models.dev](/project/models-dev/) 同属「把上游数据整理成稳定接口的开源基建」。

## 快速上手

### 查询仓库

```bash
curl https://ungh.cc/repos/unjs/h3
```

返回精简 JSON，含 `id`、`name`、`repo`、`description`、`createdAt`、`updatedAt`、`pushedAt`、`stars`、`watchers`、`forks`、`defaultBranch`。

### 自托管

```bash
corepack enable
pnpm install
pnpm dev
```

## 使用建议

- **限流时优先用它取星数与文件树**：比量级化的徽章更精确，可拿到确切数字
- **批量盘点用 `/stars/{owner}/*`**：一次请求取整个组织星数，省去逐仓查询
- **README 走 raw 直抓**：实测 `/readme` 路由存在 404 问题，别完全依赖它

## 注意事项

- 上游为 Nuxt 生态的 unjs 组织，托管由 Vercel 赞助
- GitHub 上存在大量同名 fork（均标注落后本尊），npm 的 `ungh` 为空占位包、`ungh-client` 为非官方，认准 `unjs/ungh`
- 只读代理，不支持任何写操作或私有仓库

## 总结

ungh 用「免 token + 精简 JSON + 边缘缓存」把查 GitHub 元数据这件小事做到了极致省心，特别适合脚本、静态站点构建和 API 限流时的兜底取数。要的是图片徽章看 [Shields.io](/project/shields-io/)，要的是结构化数据就用 ungh。

---

*本文最后更新于 2027 年 1 月 2 日*
