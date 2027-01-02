---
category: "开发部署"
title: "Requests：把 Python HTTP 请求简化到一行的经典客户端库"
name: "Requests"
description: "Python 生态使用最广的 HTTP 客户端库，用简洁 API 封装连接复用、编码探测、流式下载与文件上传，是无数第三方库的底层依赖。"
pubDate: 2027-01-02T01:01:00+08:00
author: "AIBOX"
draft: false
tags: ["Python", "HTTP", "网络", "库", "开源"]
icon: "/icons/requests.png"
---

在 Python 里发一个 HTTP 请求，用标准库 `urllib` 要处理 URL 编码、请求头、响应解码等一堆细节；而 `requests.get(url)` 一行就够了。这个「为人类设计」的库是 PyPI 下载量最大的包之一，每周约 3 亿次下载，几乎成了 Python 网络请求的默认写法。

## 什么是 Requests？

Requests 是 Python Software Foundation（PSF）维护的开源（Apache-2.0，约 54.4K Star，文档站 requests.readthedocs.io）HTTP 客户端库，由 Kenneth Reitz 奠基，把 URL 拼接、参数编码、连接复用与内容解码等细节封装为少量函数调用。调用方一行代码即可发起 GET/POST 并读取状态码、响应头与解析后的正文；`Session` 内置连接池与 Cookie 持久化，自动内容解码与编码探测，`stream=True` 支持分块下载大响应，文件上传、SSL 校验、国际化域名与 Keep-Alive 都在标准用法内。支持 Python 3.9+，是大量第三方库的底层依赖。

### 核心优势

1. **API 极简**：`requests.get()` / `requests.post(json=...)` 一行到位，无需手工拼请求头与编码
2. **Session 连接复用**：自动池化 TCP 连接、持久化 Cookie，多次请求更高效
3. **智能解码**：自动探测响应编码、解压内容，`r.json()` 直接拿结构化数据
4. **流式与上传**：`stream=True` + `iter_content()` 分块下大文件，multipart 上传开箱即用
5. **稳定与生态**：PSF 维护、接口长期稳定，是无数 SDK 与爬虫框架的基石

### 市场定位

Python HTTP 客户端对比：

- **Requests**：同步、极简、生态最稳，绝大多数常规接口与脚本的首选
- **httpx**：支持异步与 HTTP/2，API 贴近 Requests，适合现代异步应用
- **aiohttp**：asyncio 原生，高并发异步抓取场景
- **urllib3**：更底层的连接池库（Requests 即构建其上）

常规同步调用选 Requests；需要异步/HTTP/2 再看 httpx。它与 [FastAPI](/project/fastapi/) 常搭配——FastAPI 的 `TestClient` 背后就用 httpx，而调用外部接口时 Requests 依旧顺手。

## 快速上手

### 安装

```bash
python -m pip install requests
```

### 发一个 GET 请求

```python
import requests

r = requests.get("https://api.github.com/")
print(r.status_code)
print(r.json()["current_user_url"])
```

换成 `requests.post(url, json=payload)` 即可提交 JSON；需要复用连接时用 `s = requests.Session()`。

## 使用建议

- **多次请求用 Session**：复用连接池与 Cookie，比反复 `requests.get` 更快更省资源
- **务必设超时**：`requests.get(url, timeout=10)`，避免网络异常时程序永久挂起
- **大文件用 `stream=True`**：配合 `iter_content()` 分块写盘，别一次性读进内存

## 注意事项

- 它是同步阻塞库，在 asyncio 代码里直接调用会阻塞事件循环，异步场景改用 httpx / aiohttp
- 官方文档在 requests.readthedocs.io，项目无独立域名官网
- 支持 Python 3.9 及以上，具体版本矩阵见 README

## 总结

Requests 用「简单即美」的设计把 Python HTTP 请求变成了几乎不用查文档的事，稳定 API 与庞大生态让它历经十余年仍是首选。同步脚本、接口调试、爬虫与 SDK 开发里，它都是最可靠的基础件；只有明确需要异步或 HTTP/2 时才转向 httpx。

---

*本文最后更新于 2027 年 1 月 2 日*
