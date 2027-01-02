---
category: "创作"
title: "Jellyfish：开源的 AI 短剧工作台，从章节到分镜画布逐帧把控"
name: "Jellyfish"
description: "把章节拆成场次、用共享资产库维持角色一致性、在分镜画布上生成并比较候选画面的开源 AI 短剧制作工作台，支持 Docker 部署与 Canvas MCP。"
pubDate: 2027-01-01T22:00:00+08:00
author: "AIBOX"
draft: false
tags: ["视频创作", "短剧", "分镜", "MCP", "开源"]
icon: "/icons/jellyfish.png"
---

AI 短剧的难点往往不是单张图好不好看，而是「角色不能换脸、场景不能穿帮、镜头改一处要能重来」。Jellyfish 就是围绕这个痛点做的开源工作台：把剧本拆到场次，用共享资产库锁住演员、场景与道具，再在一张分镜画布上生成、比较候选画面，选出满意的静帧直接转视频。

## 什么是 Jellyfish？

Jellyfish 是 Forget-C 开源的 AI 短剧制作工作台（约 7.9K Star，Apache-2.0，官网 jellyfishai.cc）。它把章节原文拆成场次，用共享资产库管理演员、场景、道具与服装参考图以维持角色一致性，在分镜画布上把镜头描述与参考图接到图片模型，生成并比较候选画面；画布助手可用自然语言提修改提案、先审阅再应用，图生视频会话则把生成的静帧直接当作视频首帧。支持 Docker Compose 一键部署，并提供 Canvas MCP 让外部客户端读写画布。

### 核心优势

1. **共享资产库**：演员、场景、道具、服装参考图跨项目复用，锁住角色一致性
2. **画布助手**：自然语言提修改提案，先审阅再应用，改动可控
3. **静帧直转视频**：同一会话里选中的静帧直接作为图生视频首帧
4. **Canvas MCP**：外部 MCP 客户端可读写画布并取回生成结果，便于自动化

### 市场定位

AI 视频创作工具对比：

- **剧本 → 场次 → 分镜画布的短剧工作台**：Jellyfish，人工精细把控、角色一致性优先
- **输入主题全自动出片**：[Pixelle-Video](/project/pixelle-video/)，自动化流水线
- **节点式商业画布平台**：[LibTV](/project/libtv/)，闭源托管、按量计费
- **对话式剪已有素材**：[video-use](/project/video-use/)，做后期剪辑

如果你要做的是多集、多镜头、要求人物不崩的短剧，Jellyfish 的「资产库 + 分镜画布」比全自动出片更靠得住。

## 快速上手

### Docker Compose 部署

```bash
git clone https://github.com/Forget-C/Jellyfish.git
cd Jellyfish
cp deploy/compose/.env.example deploy/compose/.env
docker compose --env-file deploy/compose/.env -f deploy/compose/docker-compose.yml up --build -d
```

需本机已装 Git 并启用 Docker Compose 插件。

### 跑通一个项目

1. 打开 `http://localhost:7788`，进入 **Projects** 新建项目
2. 按官方 model-setup 文档配置图片/视频模型
3. 导入章节拆场次，在分镜画布上接入资产库生成候选帧，再让画布助手提修改

## 使用建议

- **先把角色与场景参考图备齐**：资产库越完整，跨镜头一致性越稳
- **多候选对比再定稿**：画布的价值在于并排比较，别只看第一张就往下走
- **善用先审阅再应用**：画布助手的提案先检查一遍，避免批量改动破坏已有镜头

## 注意事项

- 需要自备并配置图片/视频模型，模型调用费用自理
- 技术栈为前端 React + Vite、后端 FastAPI；界面中英双语，默认中文
- 项目较新（2026 年创建、迭代活跃），部署与文档可能随版本变化
- Apache-2.0 许可，自托管意味着数据留在本地

## 总结

Jellyfish 用「共享资产库 + 分镜画布 + 画布助手」把 AI 短剧从抽卡式生成拉回到可控的工程流程。对追求角色一致、多镜头返工的自托管团队，是开源阵营里完成度很高的一套工作台。

---

*本文最后更新于 2027 年 1 月 1 日*
