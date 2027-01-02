---
category: "科学魔法"
title: "Sub-Store：多订阅聚合与节点处理的高级订阅管理器"
name: "Sub-Store"
description: "面向多种客户端的高级订阅管理器，把多个订阅与本地节点聚合成一条链接，支持正则过滤、重命名、排序、脚本处理与 Gist 同步。"
pubDate: 2027-01-02T02:37:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "订阅管理", "开源"]
icon: "/icons/sub-store.png"
---

订阅一多，客户端里就要维护一堆地址，节点命名混乱、想按地区筛也费劲。Sub-Store 把多个订阅和本地节点聚合成一条链接，在中间加上正则过滤、批量重命名、排序与脚本处理，客户端只需维护一个地址。

## 什么是 Sub-Store？

Sub-Store 是 [sub-store-org/Sub-Store](https://github.com/sub-store-org/Sub-Store)（文档站 sub-store-org.github.io/doc，约 10.6K Star，AGPL-3.0）面向 Quantumult X、Loon、Surge、Stash、Shadowrocket 等客户端的高级订阅管理器。它把多个订阅与本地节点聚合成一条链接，提供正则过滤与丢弃、地区/类型筛选、批量重命名、排序、属性设置与脚本自定义等节点操作链，再按目标平台输出对应格式（覆盖 Stash、mihomo、sing-box、Surge、Loon、QX、Shadowrocket 等），并支持通过 Gist 在多设备间同步配置。既可作代理 App 的模块/脚本运行，也能自托管 Node 后端。

### 核心优势

1. **多订阅聚合**：一份链接合并多个订阅与本地节点，客户端只维护一个地址
2. **完整节点操作链**：过滤、筛选、重命名、排序、脚本处理一应俱全
3. **多平台输出**：同一套配置产出不同客户端所需格式
4. **配置托管与 Gist 同步**：调整都在网页界面完成，多设备同步

### 市场定位

订阅处理工具对比：

- **订阅管理与节点处理**：Sub-Store
- **纯订阅转换（前端）**：[sub-web](/project/sub-web/)、[subconverter](/project/subconverter/)
- **内置 Sub-Store 的客户端**：[clashparty](/project/clashparty/)

需要「长期管理多份订阅、精细加工节点」而非一次性转换，Sub-Store 更对路。

## 快速上手

### 两种形态

```bash
# 形态一：在代理 App 中以模块 + 脚本订阅接入（见官方文档）
# 形态二：自托管 Node 后端（仓库 backend/ 目录）
SUB_STORE_BACKEND_API_PORT=3000 pnpm esbuild:dev
```

### 基本使用

在客户端添加 Sub-Store 模块/脚本订阅，打开其网页界面（官方前端 `sub-store.vercel.app` 或自托管地址），新建「订阅」填入机场链接，选目标平台并设置过滤、重命名等操作，即得一条聚合后的订阅链接。

## 使用建议

- **一份聚合链接统管多订阅**：客户端配置从此清爽
- **用操作链规范命名**：按地区与类型重命名、排序，选节点更快
- **Gist 同步多设备**：一次修改处处生效

## 注意事项

- README 声明：`sub.store` 仅是模块重写规则所用域名，并非项目自有；官方前端为 `sub-store.vercel.app`
- 仓库由 `Peng-YM/Sub-Store` 迁至 `sub-store-org` 维护，旧地址 301 跳转
- 请遵守所在地区法律法规，合规使用

## 总结

Sub-Store 把「订阅管理」从编辑配置文件升级为可视化的节点加工流水线，聚合、过滤、重命名、同步一步到位。订阅来源多、追求整洁配置的用户会明显受益。

---

*本文最后更新于 2027 年 1 月 2 日*
