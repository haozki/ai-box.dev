---
category: "开发部署"
title: "exe.dev：一条 ssh 命令开出带 HTTPS 的云端持久 Linux 虚拟机"
name: "exe.dev"
description: "面向开发者与 AI Agent 的订阅制云端 VM 服务，自带持久磁盘、root/Docker 权限与 HTTPS 域名，按资源池计费，空闲不占算力。"
pubDate: 2027-01-02T00:37:00+08:00
author: "AIBOX"
draft: false
tags: ["云服务", "虚拟机", "Agent", "开发环境"]
icon: "/icons/exe-dev.png"
---

想给 Agent 一台「真正的电脑」——能 SSH 登入、能 apt 装包、能跑 Docker、还能把服务直接暴露成一个 HTTPS 网址？exe.dev 把这件事简化到一条命令：`ssh exe.dev`，几秒后就给你一台带持久磁盘的 Ubuntu 机器，并自动配好域名、证书与反向代理。

## 什么是 exe.dev？

exe.dev 是前 Tailscale 团队（CEO David Crawshaw 曾任 Tailscale 联合创始人兼 CTO）创办的商业云端虚拟机服务（官网 exe.dev，闭源订阅制，无公开仓库）。执行 `ssh exe.dev` 即可秒级开出一台真实 Ubuntu 虚拟机，带持久磁盘与 root、apt、Docker 权限，并自动配好 HTTPS 域名（`vm-name.exe.xyz`）、IAM 鉴权、TLS 证书、DNS 与反向代理，默认仅自己可访问、发链接即可分享。计费按 CPU/内存资源池而非单台 VM，空闲不占算力，另预装网页编码 Agent Shelley。

### 核心优势

1. **一条命令即用**：`ssh exe.dev` 开通真实虚拟机，无需控制台点选或配置镜像
2. **自带公网 HTTPS**：服务监听端口即自动出现在 `https://vm-name.exe.xyz/`，默认私有、可分享
3. **持久且完整**：持久磁盘让重启与更新后数据仍在，root 与 Docker 权限不阉割
4. **资源池计费**：单账户最多 50 台、空闲 VM 不占算力，按档位订阅而非按机数累加

### 市场定位

云端开发环境对比：

- **exe.dev**：可 SSH 的完整持久 Linux 机器，面向「给人和 Agent 一台开发/部署机」
- **[E2B](/project/e2b/)**：SDK 驱动的一次性隔离 microVM，面向「Agent 跑代码」的执行沙箱
- **传统云主机（EC2 / VPS）**：自由度最高，但域名、证书、反代、鉴权都要自己搭

两者定位相近而路径不同：E2B 是 SDK 沙箱，exe.dev 直接给一台能 SSH 的真实机器；exe.dev 不基于 AWS 等公有云，而是租用裸金属自建并自研全局负载均衡与 DNS。

## 快速上手

### 开通

无需安装任何软件，直接 SSH：

```bash
ssh exe.dev
```

首次执行会引导创建虚拟机并登入；之后用 `ssh vm-name.exe.xyz` 直达该机。

### 部署并分享

在 VM 内起一个监听端口的服务（如 3000），它会自动出现在 `https://vm-name.exe.xyz/`；把 SSH 权限交给编码 Agent，即可让它自行构建、部署并给出可访问链接。

## 使用建议

- **用资源池而非狂开机器**：按档位规划 CPU/内存总量，空闲 VM 不耗算力，可按需多开实验环境
- **默认私有、按需分享**：靠 IAM 与分享链接控制访问，别把敏感服务长期公开
- **重要数据仍要独立备份**：持久磁盘方便，但跨机备份与导出不能省

## 注意事项

- 闭源商业订阅服务，按 Small（2 vCPU / 8 GB）等档位计费，含 100 GB 池化磁盘与月度出网流量，超出按量
- 目前面向 SSH 与 Web 开发场景，不是通用公有云，不适合需要复杂云产品编排的生产架构
- 服务较新，关注官方 Release Notes 的功能与价格变动

## 总结

exe.dev 把「开一台带公网 HTTPS、能跑 Docker、能交给 Agent 自主操作的持久 Linux 机器」压缩成一条 `ssh` 命令，特别适合快速原型、演示部署与 Agent 自主开发。它与偏执行沙箱的 [E2B](/project/e2b/) 形成互补，代表了「开发环境即服务」的一种新形态。

---

*本文最后更新于 2027 年 1 月 2 日*
