---
category: "前端框架"
title: "Chart.js：最流行的 Canvas 图表库，八种图表开箱即用"
name: "Chart.js"
description: "基于 HTML5 Canvas 的开源 JavaScript 图表库，内置折线、柱状、饼图、雷达等八种图表，支持响应式渲染与入场动画，插件生态覆盖缩放与日期轴。"
pubDate: 2027-01-01T22:37:17+08:00
author: "AIBOX"
draft: false
tags: ["图表", "JavaScript", "可视化", "开源"]
icon: "/icons/chartjs.png"
---

给网页加图表，需求通常很朴素：折线看趋势、柱状做对比、饼图看占比，悬停有提示、窗口缩放能自适应。Chart.js 正好覆盖这「最大公约数」需求——一个 `<canvas>` 加几行配置，交互式图表就出来了。

## 什么是 Chart.js？

Chart.js 是 chartjs 组织维护的开源 Canvas 图表库（约 67.7K Star，MIT，官网 chartjs.org）。它内置折线、柱状、饼图、环形、雷达、极区、气泡、散点八种图表类型且可混用组合，纯 Canvas 渲染、无外部依赖、打包体积小，支持响应式布局与入场动画，官方插件生态提供缩放（chartjs-plugin-zoom）、日期适配（chartjs-adapter-date-fns）等扩展，适合数据看板、运营报表与后台系统快速嵌入交互式图表。

### 核心优势

1. **八种内置图表**：常见数据形态全覆盖，可混用组合
2. **纯 Canvas 零依赖**：体积小、渲染快，集成成本低
3. **响应式 + 动画**：随容器自适应重绘，入场动画可配置
4. **官方插件生态**：缩放、日期轴、数据标签等按需加载

### 市场定位

浏览器图表方案对比：

- **通用统计图表**：Chart.js，配置简单、上手最快
- **高性能 2D 渲染**：[PixiJS](/project/pixijs/)，WebGL 引擎，适合游戏与特效而非常规图表
- **声明式动效图形**：[mo·js](/project/mojs/)，面向交互动效而非数据图表
- **重量级方案**：ECharts、D3，功能更强但学习与体积成本更高

常规看板与报表场景，Chart.js 是投入产出比最高的选择。

## 快速上手

### 安装

```bash
npm install chart.js
```

### 画一个柱状图

```js
import Chart from 'chart.js/auto';

new Chart(document.getElementById('chart'), {
  type: 'bar',
  data: {
    labels: ['一月', '二月', '三月'],
    datasets: [{ label: '销量', data: [12, 19, 7] }]
  },
});
```

画布即时渲染出可交互图表，悬停显示数值提示，随容器尺寸自适应重绘。

## 使用建议

- **用 `chart.js/auto` 快速起步**：包含注册全部类型；在意体积时改为按需注册
- **动画与响应式按场景关**：高频更新的大图可关闭动画提升流畅度
- **缩放与日期轴装官方插件**：`chartjs-plugin-zoom` 与 date-fns 适配器即够用

## 注意事项

- 大数据量（数万点以上）或需要 WebGL 性能时，Canvas 方案会吃力，考虑 [PixiJS](/project/pixijs/) 或专用大数据图表库
- 3D 图表、复杂关系图不在其能力范围，选型时确认需求形态
- v4 相对 v3 有配置项调整，升级时参考官方迁移说明
- MIT 许可，商用无障碍

## 总结

Chart.js 用最少的配置把最常见的八种图表做顺滑，响应式与插件生态补齐了实战需求。做看板、报表与后台图表，它是「先跑起来」的最优解；超出统计图表范畴时再换重型方案不迟。

---

*本文最后更新于 2027 年 1 月 1 日*
