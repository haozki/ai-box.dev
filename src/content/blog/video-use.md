---
category: "创作"
title: "video-use：把素材丢进文件夹，用对话让 Agent 剪完视频"
name: "video-use"
description: "以 Agent Skill 形态接入 Codex 或 Claude Code 的视频剪辑工作流，素材放同一文件夹即可用自然语言去口癖、调色、加转场与烧字幕，输出 final.mp4。"
pubDate: 2027-01-01T22:02:12+08:00
author: "AIBOX"
draft: false
tags: ["视频创作", "视频编辑", "AI Agent", "Skills", "开源"]
icon: "/icons/video-use.png"
---

录制完一段口播或素材，最烦的是后期：剪掉口癖废镜、逐段调色、加淡入淡出、烧字幕。video-use 把这些交给编码 Agent：把所有素材放进一个文件夹，用自然语言说「剪掉口癖和废镜、每段调色、加淡入淡出并烧字幕」，它就按流水线执行，产出 `final.mp4`，原始素材保留可随时回滚重剪。

## 什么是 video-use？

video-use 是 browser-use 开源的 Agent Skill（约 25K Star，skills.sh 安装量约 4K，MIT），把视频剪辑包装成可装进 Codex / Claude Code 的技能。素材放进同一个文件夹，用对话完成去口癖与废镜、逐段调色、30ms 淡入淡出、烧录字幕，并可通过 HyperFrames、Remotion、Manim 生成动效叠加，最终输出 `final.mp4` 与逐段处理记录（如片段编号、时长、短语数）。运行时依赖 ffmpeg，可选 `yt-dlp` 下载在线素材、ElevenLabs 做配音。

### 核心优势

1. **Skill 形态接入**：软链进 `~/.codex/skills/` 即可，无需另装应用
2. **对话式后期**：去口癖、调色、转场、字幕用一句话驱动
3. **可回滚重剪**：原始素材与逐段记录保留，改需求不用从头来
4. **动效叠加可扩展**：动效交给 HyperFrames / Remotion / Manim

### 市场定位

视频剪辑与生产工具对比：

- **对话式剪已有素材**：video-use，以 Skill 接入现有 Agent
- **开源自托管剪辑器**：[OpenCut](/project/opencut/)，图形界面 + 规划中的 Agent/MCP 能力
- **从内容生成视频**：[html-video](/project/html-video/)、[Pixelle-Video](/project/pixelle-video/)，偏生成而非剪已有素材
- **商业节点画布**：[LibTV](/project/libtv/)，人工精细编排

手里已经有录好的素材、只想快速后期出片，video-use 的对话方式比手动拖时间轴省事得多。

## 快速上手

### 安装

```bash
git clone https://github.com/browser-use/video-use ~/Developer/video-use
ln -sfn ~/Developer/video-use ~/.codex/skills/video-use   # Codex
uv sync                    # 或 pip install -e .
brew install ffmpeg        # 必需
brew install yt-dlp        # 可选：下载在线素材
```

### 对话剪辑

把素材放进项目文件夹，在 Codex 或 Claude Code 里提要求，例如「剪掉口癖和废镜，每段做调色，加淡入淡出并烧上字幕」，Agent 按流水线执行并输出 `final.mp4` 与逐段记录。

## 使用建议

- **素材命名与分目录清晰**：口播、B-roll、音乐分开放，Agent 理解更准
- **一次提一组明确要求**：把去口癖、调色、字幕等需求说全，减少来回返工
- **保留处理记录返查**：片段编号与时长便于定位「第几段要改」

## 注意事项

- 与 browser-use 浏览器 Agent 框架**同组织但方向完全不同**，只是命名同构，别误判为姊妹框架
- 仓库无 Release，以源码 clone + Skill 软链安装为准
- 配音能力需自备 ElevenLabs API Key；最后推送为 2026-08-30
- 自动去口癖/切镜依赖转写与判断，成片务必人工过一遍再发布

## 总结

video-use 用「一个文件夹 + 一句需求」把视频后期交给编码 Agent，既保留了原始素材可回滚，又省去反复拖时间轴。对常做口播、访谈类内容的创作者，是 Agent 视频工具里很实用的一环。

---

*本文最后更新于 2027 年 1 月 1 日*
