---
category: "辅助工具"
title: "WorkDaddy：零侵入 CDP 注入的 WorkBuddy 桌面增强助手"
name: "WorkDaddy"
description: "面向 WorkBuddy 桌面客户端的增强工具，经本机回环 CDP 注入实现多账号切换、会话迁移、异常续接、自动签到与免打扰长任务。"
pubDate: 2027-01-02T01:47:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "桌面应用", "自动化", "账号管理"]
icon: "/icons/workdaddy.png"
---

WorkBuddy 桌面端想多账号切换、长任务无人值守跑完、中断了还能自动续接？WorkDaddy 通过本机回环 CDP 注入做零侵入扩展：多账号各存独立备份、点切即用，会话可跨账号迁移，还带自动签到、暂存区、快捷提示词与毛玻璃主题。

## 什么是 WorkDaddy？

WorkDaddy 是 babygoton 开源（AGPL-3.0，约 1.2K Star，官网 workdaddy.dev）的 WorkBuddy 桌面客户端增强工具，通过本机回环 CDP（默认端口 9222）注入实现零侵入扩展。它支持多个账号各自保存独立备份、点切即用，跨账号迁移会话、异常中断自动续接，免打扰模式让 AI 无人值守跑长任务；另含自动签到领积分、暂存区与快捷提示词、毛玻璃主题与外观定制。

### 核心优势

1. **多账号独立备份**：各账号配置互不覆盖，一键切换即时生效
2. **会话迁移与续接**：跨账号迁移、异常中断自动续接，长任务更稳
3. **免打扰无人值守**：让 AI 在后台跑长任务，不必守着
4. **效率小功能**：自动签到、暂存区、快捷提示词与外观定制

### 市场定位

WorkBuddy 生态增强对比：

- **WorkDaddy**：CDP 注入式功能增强，侧重会话续接、免打扰与自动签到
- **[workbuddy-switch](/project/workbuddy-switch/)**：Tauri 账号库管理，侧重四端账号切换与用量监控
- **[kiro-account-manager](/project/kiro-account-manager/)**：同类多账号本地管理，但面向 Kiro IDE

同为 WorkBuddy 多账号，workbuddy-switch 偏「账号与用量管理」、WorkDaddy 偏「客户端功能增强与自动化」，可按需组合。

## 快速上手

### 安装

先把目标客户端切到可被 CDP 接管的状态，再从源码启动守护进程：

```bash
# macOS：配置客户端可被接管（Windows 见 README）
node scripts/workbuddy-target.js --configure --platform darwin
git clone https://github.com/babygoton/WorkDaddy.git
bash scripts/install.sh             # 创建备份目录 + 启动守护进程
bash scripts/relaunch-with-cdp.sh   # 以调试模式启动客户端（端口 9222）
```

### 使用

从启动器打开，登记多个账号并各存备份点；切账号一键完成，长任务前打开免打扰模式。

## 使用建议

- **先备份会话数据**：CDP 注入涉及本地凭据与自动操作，操作前留备份
- **长任务开免打扰**：让 AI 无人值守执行，中断后会自动续接
- **独立备份点分开存**：避免多账号配置互相覆盖

## 注意事项

- 许可为 **AGPL-3.0**（LICENSE 原文，GitHub API 无 SPDX 标识），分发与网络服务需遵守对应条款
- **机制与风险**：经本机回环 CDP 注入、涉及账号凭据本地存储与自动操作，README 建议先备份会话，使用前自行评估账号安全
- 官网 workdaddy.dev 为产品站，下载以 GitHub Releases 为准（声明不提供第三方渠道）

## 总结

WorkDaddy 用零侵入 CDP 注入给 WorkBuddy 桌面端补上了多账号独立备份、会话迁移与自动续接、免打扰长任务和自动签到等实用增强。它与 [workbuddy-switch](/project/workbuddy-switch/) 侧重不同、可互补；由于涉及本地凭据与自动操作，使用前务必备份并评估账号安全与 AGPL 许可。

---

*本文最后更新于 2027 年 1 月 2 日*
