---
category: "浏览器"
title: "Maigret：输入一个用户名，在 3000+ 站点排查账号足迹"
name: "Maigret"
description: "开源用户名 OSINT 排查工具，覆盖 3000 多个站点的检查规则，支持递归扩散与多格式报告导出，用于自查与授权下的公开信息核验。"
pubDate: 2027-01-02T01:59:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "OSINT", "Python", "开源", "信息核验"]
icon: "/icons/maigret.png"
---

想知道某个用户名在哪些公开站点留有账号？Maigret 把这件事做成了命令行一键排查：给出一个名字，它并行在 3000 多个站点核对是否存在，并把命中的资料与链接汇成一份可读档案，还能顺着已发现的账号递归扩散。

## 什么是 Maigret？

Maigret 是 [soxoj/maigret](https://github.com/soxoj/maigret)（文档站 maigret.readthedocs.io，约 37.6K Star，MIT）的用户名 OSINT 排查工具。它对 3000+ 站点维护检查规则，把结果判为「命中 / 未命中 / 未知」并给出可读报告；支持 `--recursive` 用新发现的账号继续向外扩散、`--tags` 按站点类别限定范围提速，报告可导出 HTML / PDF / CSV / JSON，另有 Web 界面与官方 Docker 镜像（可配 FlareSolverr 处理 Cloudflare 拦截）。

### 核心优势

1. **3000+ 站点规则库**：覆盖面广，判定分档并给出可读档案
2. **递归扩散**：`--recursive` 把新账号当种子继续排查，挖出关联足迹
3. **多格式报告 + 标签筛选**：HTML / PDF / CSV / JSON 任选，`--tags` 控制范围
4. **多种运行形态**：CLI、Web UI 镜像（`soxoj/maigret:web`）与 Docker 齐备

### 市场定位

网页信息采集类工具对比：

- **用户名足迹排查**：Maigret，按用户名跨站核验账号存在性
- **面向 AI 的网页数据抓取**：[firecrawl](/project/firecrawl/)、[scrapling](/project/scrapling/)，按 URL 采集页面内容

Maigret 的本质是批量向站点发起请求并解析响应，因此归入网页抓取一类，但目标不是页面正文，而是账号分布。

## 快速上手

### 安装

```bash
pip install maigret
```

或用 Docker：

```bash
docker run -v /mydir:/app/reports soxoj/maigret:latest username --html
```

### 基本使用

给出用户名，按需附加报告格式与范围参数：

```bash
maigret <username> --html --pdf
```

即可得到该用户名在各站点的账号分布与公开资料汇总报告。

## 使用建议

- **先限定标签提速**：明确要查的站点类别时用 `--tags`，避免全量盲扫
- **递归搜索看关联**：需要挖关联账号时加 `--recursive`，但注意请求量增长
- **只用于合规场景**：自查、授权渗透或公开信息核验

## 注意事项

- **官网归属易混**：仓库 homepage 填的 `maigret.app` 实为作者的 Telegram Bot 服务，项目文档站是 `maigret.readthedocs.io`
- 仅适用于合规场景；批量请求受目标站点条款与当地法律约束
- PyPI 包名 `maigret`，要求 Python ≥ 3.10；另有官方 Docker 镜像
- 结果含「未知」分档，未命中不等于不存在，需结合人工核验

## 总结

Maigret 把跨站账号排查做成了自动化、可导出、可扩散的标准流程，是个人数字足迹自查与授权核验里相当顺手的工具。用它时守住合规边界，就能把公开信息整理得又快又清楚。

---

*本文最后更新于 2027 年 1 月 2 日*
