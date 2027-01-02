---
category: "科学魔法"
title: "subconverter：单文件部署的订阅转换核心引擎"
name: "subconverter"
description: "C++ 实现的订阅格式转换程序，单可执行文件暴露 HTTP 接口，套用外部模板与规则集输出 Clash/Surge/Loon/sing-box 等配置，支持节点过滤与重命名。"
pubDate: 2027-01-02T02:39:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "订阅转换", "C++", "开源"]
icon: "/icons/subconverter.png"
---

订阅转换链路里，界面可以换，真正把一种订阅格式翻译成另一种的引擎却不多。subconverter 用 C++ 写成单个可执行文件，解压即运行、暴露 HTTP 接口，套用远程配置模板后输出各客户端所需格式，是整个转换生态的核心。

## 什么是 subconverter？

subconverter 是 [tindy2013/subconverter](https://github.com/tindy2013/subconverter)（约 17.1K Star，GPL-3.0）的订阅格式转换程序。它以单个可执行文件运行并暴露 HTTP 接口：接收机场订阅或节点分享链接，套用外部 ini 配置模板与规则集后，输出 Clash、Surge、Loon、Quantumult X、sing-box 等客户端配置；支持节点正则过滤与丢弃、批量重命名、去重排序、自动补国旗 emoji 与策略组定义；开启 token 后可对外提供受控的公共转换服务。订阅内容只在本地处理、后端不保存。

### 核心优势

1. **单文件部署**：C++ 实现，Releases 提供各平台压缩包，解压即运行
2. **多目标格式**：一次请求即可产出不同客户端所需配置结构
3. **外部配置模板**：转写时套用远程 ini，自定义分组与规则
4. **节点处理链**：过滤、重命名、去重排序、自动补国旗，并可开 token 做受控服务

### 市场定位

订阅转换链路分工：

- **转换后端引擎**：subconverter，本项，负责真正的格式翻译
- **转换前端界面**：[sub-web](/project/sub-web/)，与本项配套
- **订阅聚合与管理**：[sub-store](/project/sub-store/)，偏长期多订阅管理
- **规则源**：[acl4ssr](/project/acl4ssr/)、[clash-rules](/project/clash-rules/)

想要可视化操作就配 sub-web；想直接程序化调用，则自己拼转换接口即可。

## 快速上手

### 安装

从 Releases 下载对应平台压缩包，解压后直接运行（默认监听 25500 端口）：

```bash
./subconverter
# 或用 Docker 部署（仓库另附 README-docker.md）
```

### 基本使用

拼装一条转换地址发起请求，订阅链接与配置地址都需 URL 编码：

```bash
# 把订阅链接转成 Clash 配置
http://127.0.0.1:25500/sub?target=clash&url=%URL%&config=%CONFIG%
# target 指定目标客户端（clash / surge / loon / quanx 等）
# url 为订阅或节点分享链接，config 为可选的外部配置地址
```

把返回地址填进客户端，即得按所选规则分组的配置；后端不保存订阅。

## 使用建议

- **配 sub-web 获得图形界面**：免手拼参数与 URL 编码
- **本地运行保隐私**：订阅内容不出本机，避免交给公共转换服务
- **固定外部配置模板**：用远程 ini 统一管理分组与规则，换订阅不改模板

## 注意事项

- sub-web 是本项目的 Web 图形界面，二者是配套组件（本项为后端，不含界面）
- 社区另有维护分支与其它语言等价实现（如 MetaCubeX 的 fork），接口约定大体一致
- 对外提供公共转换服务时建议开启 token 并注意合规
- 请遵守所在地区法律法规，合规使用

## 总结

subconverter 以「单文件、HTTP 接口、多目标格式」成为订阅转换链路的事实引擎，上接 sub-web 图形界面，下接各类客户端配置。理解它，也就理解了整条订阅转换管线是怎么运转的。

---

*本文最后更新于 2027 年 1 月 2 日*
