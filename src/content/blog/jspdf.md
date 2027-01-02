---
category: "前端框架"
title: "jsPDF：在浏览器里直接生成 PDF 的 JavaScript 库"
name: "jsPDF"
description: "纯客户端 PDF 生成库，支持文本、矢量图形、图片、表格与自定义字体，可将 HTML 片段转换为 PDF，适合发票、报表、证书等前端导出场景。"
pubDate: 2027-01-01T22:40:19+08:00
author: "AIBOX"
draft: false
tags: ["PDF", "JavaScript", "前端导出", "开源"]
icon: "/icons/jspdf.png"
---

「导出为 PDF」这个需求几乎每个业务系统都会遇到：发票、报表、证书。传统做法是服务端渲染 PDF，但大多数场景其实浏览器自己就能搞定——jsPDF 让前端直接绘制并下载 PDF 文件，无需服务端参与。

## 什么是 jsPDF？

jsPDF 是 Parallax 维护的浏览器端 PDF 生成库（约 31.3K Star，MIT，官网 parall.ax/products/jspdf）。它在浏览器中直接生成 PDF 文档，支持文本、矢量图形、图片、表格与自定义字体的绘制，并可插入页眉页脚、分页与水印；通过 `html()` 与 `fromHTML()` 可将 DOM / HTML 片段转换为 PDF，`doc.save()` 一键下载，适合发票、报表、证书等前端导出场景。

### 核心优势

1. **纯客户端生成**：不经过服务端，数据不出浏览器、无接口成本
2. **HTML 转 PDF**：`html()` 直接把 DOM 片段排进文档
3. **中文与自定义字体**：支持嵌入 TTF 字体，解决非拉丁字符
4. **细节可控**：分页、页眉页脚、水印、加密均可设置

### 市场定位

前端导出方案对比：

- **指令式绘制 PDF**：jsPDF，精确控制每个元素的位置
- **打印方案**：window.print / CSS Paged Media，实现简单但样式控制弱
- **截图方案**：html2canvas 转 PNG 再封 PDF，文字不可选中
- **配合图表导出**：常与 [Chart.js](/project/chartjs/) 一同用于报表导出

需要精确排版、文件体积小、文字可复制的 PDF，jsPDF 是最直接的路线。

## 快速上手

### 安装

```bash
npm install jspdf
```

### 生成并下载

```js
import { jsPDF } from 'jspdf';

const doc = new jsPDF();
doc.text('Hello world!', 10, 10);
doc.save('a.pdf');
```

浏览器中即生成并下载 PDF 文件，内容与排版按绘制指令呈现。

### 中文支持

默认字体不含 CJK 字符，需用 `addFileToVFS` + `addFont` 嵌入中文 TTF 字体后再输出。

## 使用建议

- **复杂排版交给 html()**：先在隐藏 DOM 里用 HTML/CSS 排版，再整体转 PDF
- **表格导出搭配插件**：`jspdf-autotable` 处理分页表头与斑马纹
- **提前加载字体**：中文场景把字体文件预加载，避免导出等待

## 注意事项

- 默认字体不支持中文，必须嵌入 TTF，否则中文会乱码或缺失
- `fromHTML()` 旧 API 对复杂 CSS 支持有限，复杂样式优先用 `html()`（依赖 html2canvas）
- 超大文档注意内存占用，长表格分批绘制
- MIT 许可，商用无障碍

## 总结

jsPDF 把「前端导出 PDF」变成十几行代码的事：指令式绘制精确可控，HTML 转换覆盖复杂排版，嵌入字体解决中文。报表、发票类需求，它是最省事的第一选择。

---

*本文最后更新于 2027 年 1 月 1 日*
