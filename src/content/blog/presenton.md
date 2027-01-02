---
category: "办公"
title: "presenton：可完全自托管的开源 AI 演示文稿生成器"
name: "presenton"
description: "Gamma、Canva 的开源替代，支持 Docker 自托管 Web、桌面 App 与生成 API，模型可全本地跑，生成可继续编辑的 PPTX 与 PDF，内置 MCP Server。"
pubDate: 2027-01-02T00:24:00+08:00
author: "AIBOX"
draft: false
tags: ["办公", "PPT", "演示文稿", "本地部署", "开源"]
icon: "/icons/presenton.png"
---

用闭源 AI 工具做 PPT，数据要上传、模板要订阅、导出还不一定能编辑。presenton 的定位是 Gamma、Canva 等产品的开源替代：企业可以 Docker 自托管，个人可以装桌面版，模型甚至能全本地跑（Ollama / LM Studio），导出的 PPTX 还能继续改。

## 什么是 presenton？

presenton 是 Presenton 开源的 AI 演示文稿生成器与 API（约 10.4K Star，Apache-2.0，官网 presenton.ai）。它提供三种交付形态：Docker 自托管 Web、Electron 桌面 App 与可独立部署的生成 API；生成侧能接 Ollama、LM Studio、OpenAI、Gemini、Azure OpenAI、Anthropic 等任意 OpenAI 兼容提供商，支持自带 Key 按量付费。它从提示词或上传的文档生成演示文稿，导出**可继续编辑的 PPTX** 与 PDF；模板用 HTML + Tailwind CSS 编写，也能从已有 PowerPoint 反推模板，并内置 MCP Server（桌面版不含），企业版另有 Kubernetes Helm chart、审计日志与 SSO/OIDC/SCIM。

### 核心优势

1. **三形态交付**：自托管 Web、桌面 App、生成 API，按团队场景选
2. **模型全本地可选**：Ollama / LM Studio 跑，数据不出内网
3. **真 PPTX 导出**：可继续编辑，不是图片式幻灯片
4. **模板灵活**：HTML + Tailwind 写模板，也能从现有 PPT 反推

### 市场定位

AI 演示文稿工具对比：

- **自托管应用 / API**：presenton，带界面、可 Docker 部署、可全本地模型
- **编码 Agent 技能包**：[ppt-master](/project/ppt-master/)，在对话里生成原生 PPTX
- **本地原生 Office 套件**：[GenOffice](/project/genoffice/)，改既有 pptx 的字节保留编辑
- **单文件 HTML 幻灯片**：[Bento](/project/bento/)，浏览器里编辑放映

数据不能出内网、又要「生成 + 编辑 + 导出」完整的团队，presenton 的自托管形态正对口。

## 快速上手

### Docker 部署

```bash
docker run -it --name presenton -p 5001:80 -v "./app_data:/app_data" ghcr.io/presenton/presenton:latest
```

Windows PowerShell 下把卷路径换成 `"${PWD}\app_data:/app_data"`。容器起来后浏览器打开 `http://localhost:5001`，输入主题或上传参考文档即可生成。

### 其他用法

- 桌面版：Mac / Windows / Linux 直接安装
- API：独立部署生成服务，供内部系统调用
- MCP：在 VS Code 的 `.vscode/mcp.json` 挂上 MCP Server 交给 Agent 出片

## 使用建议

- **模型全本地走 Ollama / LM Studio**：合规最稳，离线环境也能出稿
- **团队统一模板**：用 HTML + Tailwind 沉淀模板，或从公司现有 PPT 反推
- **API 形态接内部系统**：批量出稿（周报、方案）比手工点界面高效

## 注意事项

- 之前流传的 `npx skills add presenton/presenton` 不成立——仓库无 `SKILL.md`，skills.sh 未收录
- 内置的 MCP Server 在桌面版中不含，需用其他形态
- 导出为 PPTX/PDF，复杂动画与交互需在 PowerPoint 内继续打磨
- 企业版（K8s Helm、SSO 等）为商业授权，开源版为 Apache-2.0

## 总结

presenton 把「AI 生成 PPT」做成了可以完全自托管的标准件：模型可选本地、产物可编辑、部署形态齐全。对数据敏感或有内网部署要求的团队，它是闭源产品之外最完整的开源替代。

---

*本文最后更新于 2027 年 1 月 2 日*
