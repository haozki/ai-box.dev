---
category: "开发部署"
title: "Apktool：把 Android APK 还原到接近原始形态的反编译与回编译工具"
name: "Apktool"
description: "将第三方 APK 解包为可读的资源与 smali 汇编代码，修改后重新打包成可安装应用，是 Android 逆向与本地化分析的基础工具。"
pubDate: 2027-01-02T00:28:00+08:00
author: "AIBOX"
draft: false
tags: ["Android", "逆向", "Java", "工具"]
icon: "/icons/apktool.png"
---

想看清一个 Android 应用用了哪些资源、布局与逻辑，或者给旧应用做本地化、汉化与自定义适配，第一步通常是把它「拆开」。Apktool 就是干这件事的老牌命令行工具：解码出接近原始形态的资源和 smali 代码，改完还能重新打包回可安装的 APK。

## 什么是 Apktool？

Apktool 是 iBotPeaches（Connor Tumbleson）维护的开源（Apache-2.0，约 25.7K Star，官网 apktool.org）Android APK 逆向工具，依赖 Java 8+，为 Windows / Linux / macOS 分别提供 wrapper 脚本。它把 APK 解包成按工程组织的目录——`res/` 资源、`AndroidManifest.xml`、`smali/` 反汇编代码，并解析 `resources.arsc`；修改后可逆向回编译为新的 APK。`main` 分支为 3.x 主线，另有 2.x 维护分支供旧项目使用。

### 核心优势

1. **双向完整流程**：`apktool d` 解码与 `apktool b` 回编译配套，资源还原度高，接近原始工程结构
2. **工程化目录便于对比**：解码结果按目录组织，方便 diff、版本管理与反复修改
3. **支持 smali 调试**：可逐行阅读与调试反汇编代码，定位逻辑问题
4. **跨平台、安装简单**：Homebrew 或 wrapper 脚本 + jar 即可，三平台通吃

### 市场定位

Android 逆向工具链分工：

- **Apktool**：资源与 smali 层的解包/回包，改资源、改逻辑的基础工具
- **jadx**：把 dex 反编译成更接近 Java 的源码，适合快速阅读业务逻辑
- **Androguard / Frida**：动态分析与运行时插桩，适合行为级调试

三者常组合使用：先用 Apktool 拆资源，用 jadx 读逻辑，需要动态观察时再上 Frida。

## 快速上手

### 安装

macOS / Linux 可直接用 Homebrew：

```bash
brew install apktool
```

其他平台下载对应 wrapper 脚本与最新 jar，将 jar 重命名为 `apktool.jar` 后一并放入 PATH；完整步骤见官网安装文档。

### 解码与回编译

```bash
# 解码到同名目录
apktool d app.apk

# 修改内容后重新打包
apktool b app -o app-patched.apk
```

解码后得到 `smali/`、`res/` 与解析后的 `AndroidManifest.xml`；改动资源或 smali 后再回编译。回编译产物通常还需签名才能安装。

## 使用建议

- **先备份原始 APK**：解包与回包是有损过程，务必保留原件随时对照
- **改资源优先于改 smali**：汉化、换图标、调布局在 `res/` 里改最安全，尽量少动汇编
- **签名别忘**：回编译后的 APK 无有效签名，需用 apksigner 等工具重新签名

## 注意事项

- 作者明确声明项目**不面向盗版等非法用途**，仅建议用于本地化、功能补充与自定义平台适配等合法场景
- 安装包主渠道为 Bitbucket 的 Downloads 页，下载时注意来源可信
- `resources.arsc` 复杂或用了新特性时，回编译可能报错，需要对照日志逐项修

## 总结

Apktool 是 Android 逆向与二次适配绕不开的基础工具，资源还原度高、双向流程完整。只要在法律与授权允许的范围内使用，它能让「看懂并修改一个 APK」从黑盒变成可操作的工程任务。

---

*本文最后更新于 2027 年 1 月 2 日*
