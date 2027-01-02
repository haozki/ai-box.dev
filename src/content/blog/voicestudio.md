---
category: "创作"
title: "VoiceStudio：完全本地运行的开源语音创作套件"
name: "VoiceStudio"
description: "ElevenLabs 的开源本地替代，声音克隆、声音设计、视频配音、听写转录与有声书制作全在本机完成，支持 646 种语言，音频不出本地。"
pubDate: 2027-01-01T22:02:22+08:00
author: "AIBOX"
draft: false
tags: ["语音合成", "声音克隆", "Electron", "开源"]
icon: "/icons/voicestudio.png"
---

在线语音合成好用，但把录音、配音素材上传到云端，总有隐私与按量计费的顾虑。VoiceStudio 的定位是「ElevenLabs 的完全本地开源替代」：声音克隆、声音设计、视频配音、听写转录与有声书制作都在自己电脑上跑，模型本机安装管理，音频不出本地，也没有订阅费。

## 什么是 VoiceStudio？

VoiceStudio 是 debpalash 开发的开源本地语音工具箱（约 57.9K Star，AGPL-3.0，Python 编写 + Electron 桌面外壳，官网 voicestudio.sh）。它覆盖声音克隆、声音设计、视频配音、听写、转录与有声书制作，支持 646 种语言；模型在本机安装与管理，音频不上传，无独显也能纯 CPU 运行，另提供 Docker 部署，适合对隐私与成本敏感的内容创作者。

### 核心优势

1. **完全本地、音频不出机**：模型本机安装管理，不依赖云端账号
2. **语音创作链路齐全**：克隆、声音设计、配音、听写、转录、有声书一应俱全
3. **646 种语言**：多语种配音与转录覆盖广
4. **纯 CPU 可跑**：无独立显卡也能用，另支持 Docker 部署

### 市场定位

语音工具对比：

- **全本地开源语音套件**：VoiceStudio，隐私优先、零订阅
- **闭源云端标杆**：ElevenLabs，音质与生态成熟，但按量收费且需上传音频
- **视频后期里的配音环节**：[video-use](/project/video-use/) 可接 ElevenLabs 配音，偏剪辑流水线的一部分
- **全自动短视频配音**：[Pixelle-Video](/project/pixelle-video/) 内置 TTS，面向整条出片

如果配音素材涉及隐私、或希望长期免订阅，VoiceStudio 是最对口的本地方案。

## 快速上手

### 安装

```bash
curl -fsSL https://voicestudio.sh/install | sh
```

Windows 在 PowerShell 执行 `irm https://voicestudio.sh/install | iex`；也可从 Releases 下载 macOS `.dmg`、Windows `.exe`、Linux `.AppImage` 或 `.deb`。

### 克隆声音并生成

1. 打开 **Voice cloning**，选一个内置音色或添加一段干净的参考录音
2. 输入要合成的文本，首次使用时按提示安装对应本地模型
3. 生成音频，全程在本机完成

## 使用建议

- **参考录音求干净**：无背景噪声、无混响的清晰人声，克隆效果明显更好
- **CPU 运行耐心些**：小体积 PyTorch 模型速度较慢但功能完整，长文本可分批处理
- **先装常用语言模型**：按需下载，避免一次性占满磁盘

## 注意事项

- **Intel Mac 仅有 App UI**，需连接远程后端使用，无法完全本地
- AGPL-3.0 许可，二次分发需注意开源义务
- 无独显纯 CPU 模式速度偏慢，追求实时可考虑配显卡
- 声音克隆涉及肖像与声音权益，商用前务必取得授权

## 总结

VoiceStudio 把一整套语音创作能力搬回本地，音频不出机、免订阅、语种覆盖广，是隐私敏感型创作者的理想选择。配合 [video-use](/project/video-use/) 等剪辑工具，可拼出一条完全本地的音视频生产链。

---

*本文最后更新于 2027 年 1 月 1 日*
