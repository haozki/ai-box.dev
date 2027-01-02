---
category: "科学魔法"
title: "SSPanel-UIM：功能完整的 PHP 代理服务运营管理系统"
name: "SSPanel-UIM"
description: "面向多协议的 PHP 服务管理面板，集成用户/节点管理、订阅分发、财务计费、工单通知与大语言模型智能回复，适合自建服务门户。"
pubDate: 2027-01-02T02:36:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "服务面板", "PHP", "开源"]
icon: "/icons/sspanel-uim.png"
---

客户端解决「怎么用」，服务端面板解决「怎么管」。SSPanel-UIM 是一套 PHP 编写的运营管理系统，把用户、节点、订阅分发、财务计费和工单通知集中到一个后台，用户下单后自助获取订阅，管理员统一维护节点与流量。

## 什么是 SSPanel-UIM？

SSPanel-UIM 是 [Anankke/SSPanel-UIM](https://github.com/Anankke/SSPanel-UIM)（文档站 docs.sspanel.io，约 10.4K Star，MIT）基于 PHP 的多功能代理服务管理系统，面向 Shadowsocks(2022)、V2Ray、Trojan、TUIC 等协议。它提供通用订阅接口，可一键分发 `json` / `clash` / `sip008` / `sing-box` 格式订阅；财务系统集成支付宝当面付、PayPal、Stripe、Cryptomus 等网关，支持包年包月与按量计费；通知系统内置邮件队列并集成 Telegram、Discord、Slack 机器人；还深度集成大语言模型支持工单智能回复与文档生成，前端采用 Bootstrap 5 的 Tabler 响应式主题。

### 核心优势

1. **多协议 + 多格式订阅分发**：一套系统覆盖常见协议与客户端订阅格式
2. **完整财务系统**：多支付网关与多种计费方式，适合对外运营
3. **通知与 LLM 工单**：邮件队列 + 机器人通知，接入大模型做智能回复
4. **现代化后台**：Tabler 主题响应式适配移动端，定时任务一条命令执行

### 市场定位

网络工具链分层：

- **服务端运营面板**：SSPanel-UIM
- **客户端**：[clashparty](/project/clashparty/)、[hiddify](/project/hiddify/)、[clashmi](/project/clashmi/)
- **订阅处理与规则**：[sub-store](/project/sub-store/)、[subconverter](/project/subconverter/)

面向自建服务的运营方，SSPanel-UIM 是「后台那一半」的成熟开源选项。

## 快速上手

### 安装

```bash
git clone https://github.com/Anankke/SSPanel-UIM.git
cd SSPanel-UIM
composer install
# 随后按 https://docs.sspanel.io 配置站点参数与 config/ 目录，
# 导入 db/ 数据库结构，并以 Nginx + PHP-FPM 部署
```

### 基本使用

部署后访问站点域名，登录后台创建用户与节点、配置支付与通知通道；服务器侧定时任务通过仓库内 `xcat` 命令执行。用户自助注册、下单并获取订阅链接。

## 使用建议

- **满足环境要求**：PHP 8.2+（建议 OPcache+JIT）、MariaDB 10.11+/MySQL 8.0+、Redis 7+、Nginx（HTTPS 必需）
- **配置好定时任务**：流量统计、到期提醒依赖计划任务
- **重视安全加固**：HTTPS 必备，安全漏洞按 README 要求邮件反馈而非公开 Issue

## 注意事项

- 官方文档站为 docs.sspanel.io，项目无独立域名主站
- 最低 1 核 1GB，推荐 2 核 2GB 以上
- 仅用于符合所在地区法律法规的合规场景

## 总结

SSPanel-UIM 把代理服务的运营侧做成了一套功能齐备的开源面板，从订阅分发到计费工单形成闭环。它是理解「服务端如何配合客户端运转」的典型项目。

---

*本文最后更新于 2027 年 1 月 2 日*
