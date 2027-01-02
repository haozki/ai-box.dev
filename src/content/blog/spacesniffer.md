---
category: "辅助工具"
title: "SpaceSniffer：用方块图一眼看清磁盘空间被谁占满"
name: "SpaceSniffer"
description: "Windows 便携磁盘分析工具，用 Treemap 方块嵌套图直观呈现文件夹与文件占用，支持过滤语言、四色标签与扫描中即时导航。"
pubDate: 2027-01-02T01:41:00+08:00
author: "AIBOX"
draft: false
tags: ["Windows", "磁盘分析", "系统工具"]
icon: "/icons/spacesniffer.png"
---

C 盘又红了，却不知道是哪些文件吃掉了几十 GB？SpaceSniffer 把磁盘占用画成 Treemap 方块图：方块越大占用越多，单击放大进子目录、双击铺满视图，一眼就能定位空间黑洞，还支持 `>100mb`、`*.mp4`、`>2years` 这样的过滤语言。

## 什么是 SpaceSniffer？

SpaceSniffer 是 Uderzo Software 的 Windows 磁盘空间分析工具（闭源免费软件，官网 uderzo.it，单 exe 便携免安装，约 3 MB）。它用 Treemap（方块嵌套图）呈现文件夹与文件占用，支持按名称、类型、大小、时间组合过滤（`*.jpg;>1mb;<3months`），可用 `Ctrl+1`~`Ctrl+4` 打四色标签再按 `:red` 过滤或 `|:red` 排除，扫描未结束即可导航，还能检测 NTFS 备用数据流（ADS）并导出可定制文本报告；配置存于同级 XML，不写注册表、不驻留后台服务。

### 核心优势

1. **Treemap 直观定位**：方块面积即占用，单击下钻、双击铺满，不用逐层翻
2. **过滤语言**：`>100mb`、`>2years`、`*.mp4` 可组合，快速筛出大块头
3. **四色标签分类**：边扫边标记待处理文件，再分类批量处理
4. **纯便携**：单 exe、不写注册表、不装服务，配置随 XML 放同级
5. **扫描中即可浏览**：无需等全盘扫完

### 市场定位

磁盘分析工具对比：

- **SpaceSniffer**：Treemap 可视化 + 过滤语言 + 纯便携免费
- **WizTree**：扫描极快（读 MFT），同样可视化，但收费（有免费版）
- **TreeSize**：功能全、企业向，商业授权

想免费、便携、图形化排查磁盘占用，SpaceSniffer 很称手；与 [Snipaste](/project/snipaste/) 同属 Windows 桌面实用工具。

## 快速上手

### 安装

从官方站 `uderzo.it` 下载 zip，解压后直接运行 `SpaceSniffer.exe`（如放到 `D:\Tools\SpaceSniffer`），无需安装。

### 使用

启动后选要扫描的驱动器或文件夹点 Start；单击方块放大进目录、双击缩放铺满；顶部过滤框输入 `*.mp4`、`>100mb`、`>2years` 即时筛选；对可疑条目 `Ctrl+1`~`4` 打标签后逐批处理。

## 使用建议

- **先按大小过滤**：`>100mb` 一把揪出占空间大户，再逐个确认
- **打标签分批清理**：标记后按颜色过滤，避免误删
- **导出报告留档**：排障或汇报时用内置导出生成文本报告

## 注意事项

- **认准官方站 `uderzo.it`**：`spacesniffer.app`、`spacesniffer.info`、`space-sniffer.com` 及 GitHub 上 `redtrillix/SpaceSniffer` 等均为第三方搬运/SEO 站，版本过时且非官方
- 闭源 freeware（捐赠支持），无公开源码仓库
- 仅支持 Windows 7–11 及 Server，最新版 v2.2.0.27

## 总结

SpaceSniffer 用方块图和过滤语言把「磁盘到底被谁占了」变成一眼可见的事，单文件便携、免费、扫描中即可用，是 Windows 排查空间占用的经典工具。下载时务必认准官方 `uderzo.it`，避开大量同名仿冒站。

---

*本文最后更新于 2027 年 1 月 2 日*
