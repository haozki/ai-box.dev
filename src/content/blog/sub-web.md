---
category: "科学魔法"
title: "sub-web：订阅转换的浏览器端可视化界面"
name: "sub-web"
description: "基于 Vue 2.7 与 Vite 的订阅转换前端，本身不做转换，把原始订阅提交给 subconverter 后端并按需取回目标客户端配置，支持远程规则选择与短链分享。"
pubDate: 2027-01-02T02:38:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "订阅转换", "Vue", "开源"]
icon: "/icons/sub-web.png"
---

手写订阅转换 URL 里的参数既枯燥又易错，sub-web 给这件事套了个可视化界面：粘贴原始订阅、下拉选目标客户端和远程规则，点一下就生成可导入的配置链接。它只负责交互，真正的转换交给配对的后端完成。

## 什么是 sub-web？

sub-web 是 [CareyWang/sub-web](https://github.com/CareyWang/sub-web)（约 6.5K Star，MIT）基于 Vue 2.7 与 Vite 构建的订阅转换 Web 前端。它本身不做转换，而是把原始订阅链接提交给 [subconverter](/project/subconverter/) 后端，再按目标客户端取回可直接导入的配置；支持下拉选择远程规则与配置模板（内置 [ACL4SSR](/project/acl4ssr/) 等常用规则）、转换结果缓存与短链分享、一键导入 Clash，Docker 单条命令即可部署。

### 核心优势

1. **所见即所得的转换界面**：粘贴链接、下拉选规则，免拼参数
2. **前后端分离**：界面只管交互，转换逻辑全在后端
3. **集成远程规则模板**：常用规则与配置下拉即选
4. **缓存与一键导入**：结果可缓存、生成短链，一键导入 Clash

### 市场定位

订阅处理链路分工：

- **转换前端**：sub-web
- **转换后端引擎**：[subconverter](/project/subconverter/)，必须与前端配对
- **订阅聚合与管理**：[sub-store](/project/sub-store/)，偏长期管理而非一次性转换

二者常配套自托管，订阅内容不经过第三方公共服务。

## 快速上手

### 安装

官方推荐 Docker 运行：

```bash
docker run -d -p 58080:80 --restart always --name subweb careywong/subweb:latest
```

或本地开发：`git clone` 后 `yarn install && yarn dev`。

### 基本使用

浏览器打开部署实例（Docker 默认 `http://localhost:58080/`），先在设置里把「后端地址」指向自建的 subconverter 接口，再粘贴订阅链接、选目标客户端与远程规则，点击生成。

## 使用建议

- **前后端一并自建**：公共后端会看到订阅链接内容，隐私敏感时务必自托管
- **选好远程规则**：按客户端与分流需求挑模板
- **用短链分享需谨慎**：短链服务同样可能看到订阅地址

## 注意事项

- 本项目不含任何转换逻辑，必须搭配 subconverter 后端才能工作
- 与 sub-store 同属订阅处理类，但只做「转换」不做节点聚合与持久化管理
- 请遵守所在地区法律法规，合规使用

## 总结

sub-web 把 subconverter 的能力包装成人人会用的一张网页表单，是自建订阅转换链路里最省心的前端。与后端配套自托管后，既直观又私密。

---

*本文最后更新于 2027 年 1 月 2 日*
