---
category: "开发部署"
title: "FastAPI：用类型注解写 Python API，顺带自动生成 OpenAPI 文档"
name: "FastAPI"
description: "基于 Starlette 与 Pydantic 的异步 Python Web 框架，一份函数签名同时驱动参数校验、序列化与交互式 API 文档。"
pubDate: 2027-01-02T00:38:00+08:00
author: "AIBOX"
draft: false
tags: ["Python", "Web", "API", "框架", "OpenAPI", "开源"]
icon: "/icons/fastapi.png"
---

Python 写 Web API 最烦的往往是「重复声明」：路由参数要校验、响应要序列化、文档要另外写。FastAPI 用类型注解把这三件事合成一份契约——你只需正常写带类型的 Python 函数，校验、序列化和 Swagger 文档就都自动有了。

## 什么是 FastAPI？

FastAPI 是原作者 Sebastián Ramírez 发起的开源（MIT，约 102.8K Star，官网 fastapi.tiangolo.com）异步 Python Web 框架，Web 层基于 Starlette、数据层基于 Pydantic。声明式地写出路径操作与数据模型，框架即自动完成请求校验、序列化，并生成 OpenAPI 规范与 `/docs`（Swagger UI）、`/redoc` 交互文档；原生支持异步、依赖注入与后台任务，是构建 REST API 与微服务的主流选择。

### 核心优势

1. **类型注解即契约**：同一份函数签名同时驱动校验、序列化与 OpenAPI 生成，无需另写 schema
2. **自动交互文档**：代码一改，`/docs` 与 `/redoc` 实时同步，前后端联调极方便
3. **依赖注入系统**：`Depends` 支持嵌套依赖与结果缓存，天然承载认证、数据库会话等横切逻辑
4. **Pydantic 强校验**：请求与响应逐字段校验，错误定位精确
5. **原生异步**：基于 Starlette 的 ASGI 实现，同步与异步路径可混用

### 市场定位

Python Web 框架对比：

- **FastAPI**：异步、类型驱动、自动文档，现代 API 与 AI 服务首选
- **Django / Django REST**：大而全、自带 ORM 与后台，适合传统全栈 Web
- **Flask**：轻量灵活，但校验、异步与文档都要自己搭插件

做模型服务、网关或数据接口，FastAPI 几乎是目前 Python 生态的默认起点；与 [LiteLLM](/project/litellm/) 叠用时，用 FastAPI 承载自定义网关服务是常见组合。

## 快速上手

### 安装

官方推荐用 uv，或用 pip（在虚拟环境中，引号不可省）：

```bash
uv add "fastapi[standard]"
# 或 pip install "fastapi[standard]"
```

### 写一个接口

```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float

@app.get("/")
def read_root():
    return {"hello": "world"}

@app.post("/items/")
def create_item(item: Item):
    return item
```

启动开发服务器（自动重载）：

```bash
fastapi dev
```

访问 `http://127.0.0.1:8000/docs` 即得可交互的 Swagger UI；生产部署把 `fastapi dev` 换成 `fastapi run`。

## 使用建议

- **用 Pydantic 模型约束边界**：请求体与响应体都建模，别直接收裸 dict，文档与校验一起受益
- **横切逻辑放进 Depends**：鉴权、分页、数据库会话用依赖注入复用，别在每个路由里复制粘贴
- **`[standard]` 按需裁剪**：只需框架本体可 `uv add fastapi`，省去 uvicorn、jinja2 等可选依赖

## 注意事项

- `fastapi[standard]` 会一并安装 email-validator、httpx、jinja2、python-multipart、uvicorn、fastapi-cli 等常用依赖
- 异步路由里避免调用阻塞式同步库（如某些数据库驱动），否则会拖垮事件循环，需放线程池或用异步驱动
- 同一团队的 Pydantic v1/v2 与 FastAPI 版本需对齐，迁移时注意模型写法差异

## 总结

FastAPI 用「类型注解即契约」的设计，把 Python API 的校验、序列化与文档成本压到最低，同时保留了异步与依赖注入的工程能力。无论是常规后端还是 AI 模型服务，它都是当下最值得优先采用的 Python Web 框架；作者另有 Typer、SQLModel 等配套项目，同生态衔接顺畅。

---

*本文最后更新于 2027 年 1 月 2 日*
