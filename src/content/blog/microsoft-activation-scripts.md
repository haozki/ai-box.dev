---
category: "辅助工具"
title: "Microsoft Activation Scripts：开源的 Windows 与 Office 激活脚本集"
name: "Microsoft Activation Scripts"
description: "massgravel 维护的开源激活脚本集合，涵盖 HWID、Ohook、TSforge 与 Online KMS 四种方式与排障工具，社区关注度极高。"
pubDate: 2027-01-02T01:34:00+08:00
author: "AIBOX"
draft: false
tags: ["Windows", "Office", "脚本", "激活"]
icon: "/icons/microsoft-activation-scripts.png"
---

Microsoft Activation Scripts（MAS）是 GitHub 上关注度极高（约 192.6K Star）的开源 Windows / Office 激活脚本集合，提供 HWID、Ohook、TSforge 与 Online KMS 四种途径及配套排障。本篇仅作项目认知与合规边界说明，实际使用须严格遵守所在地区法律与微软产品许可条款，仅建议在合法授权范围内评估。

## 什么是 Microsoft Activation Scripts？

MAS 是 massgravel 开源（GPL-3.0，官网 massgrave.dev）的 Windows 与 Office 激活脚本集，以批处理实现，提供 HWID（数字许可证永久激活）、Ohook（Office 永久激活）、TSforge（Windows/ESU/Office 永久激活）与 Online KMS（180 天激活，可配续期任务）四种方式，附带激活排障、Windows/Office 版本切换、激活状态查询与 `$OEM$` 预激活部署，提供 All-In-One 单脚本与分离文件两种分发，并托管于 GitHub、Azure DevOps 与自建 Git。

### 核心优势

1. **四种途径并列**：覆盖数字许可证、Office、ESU 与 KMS 等不同激活场景
2. **附带排障与版本工具**：状态查询、edition change、预激活部署一应俱全
3. **单文件与分离双形态**：All-In-One 脚本便于离线携带
4. **多镜像分发**：GitHub / Azure DevOps / 自建 Git，抗单点不可用

### 市场定位

激活相关工具对比：

- **MAS**：开源脚本集、方式最全、透明度高（源码可审阅）
- **系统内置激活**：通过正版密钥/数字许可证激活，唯一合规途径
- **各类闭源激活器**：来源不透明、常夹带风险，安全性远不如开源可审计脚本

需要强调：开源不等于授权许可，MAS 提供的是技术实现，合规前提是持有相应正版授权或符合当地法规。

## 快速上手

官方分发形态为 PowerShell 在线脚本或下载 `MAS_AIO.cmd` 后交互运行，菜单中按目标方式选择对应选项。

> 合规提示：本文不提供可直接执行的绕过授权命令。请在合法授权范围内使用，并务必核对命令中的官方 URL，警惕第三方篡改后植入恶意程序的假脚本（README 亦专门提醒这一点）。

## 使用建议

- **优先走正版授权**：个人与企业场景应以官方许可为准，避免法律与合规风险
- **如确需评估，先读 README 与许可**：理解每种方式的适用条件与条款边界
- **核验来源**：只从官方仓库/域名获取，核对命令中 URL 防止中间人篡改

## 注意事项

- README 明确提示核对 PowerShell 命令 URL，防止第三方假 MAS 植入恶意程序
- 最新版本 v3.12（2026-07），另有 Azure DevOps 与自建 Git 镜像
- 使用前须确认符合所在地区法律与产品许可条款，企业环境尤其应避免违规激活

## 总结

Microsoft Activation Scripts 是技术实现透明、社区关注度极高的激活脚本集，四种方式与排障工具覆盖完整，开源可审计也降低了夹带恶意代码的风险。但「开源」与「合法授权」是两回事：本篇仅作项目与合规边界的认知整理，实际使用务必以正版许可和当地法规为前提，切勿用于侵权用途。

---

*本文最后更新于 2027 年 1 月 2 日*
