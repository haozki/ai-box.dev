// 首页「编辑策展」数据：1 个主推（spotlight）+ 若干编号编目（picks，顺序即 02、03… 序号）。
// 换榜单只改这个文件；slug 必须在 src/content/blog 中存在，否则构建会直接报错。
export interface FeaturedItem {
  slug: string;
  note: string;
}

export interface Featured {
  spotlight: FeaturedItem;
  picks: FeaturedItem[];
}

export const featured: Featured = {
  spotlight: {
    slug: 'openclaw',
    note: '本地优先的个人 AI 助手，让数据和助手都留在自己手里',
  },
  picks: [
    { slug: 'n8n', note: '拖拽节点就能搭起的自动化流水线，原生带 AI 节点' },
    { slug: 'codex', note: 'OpenAI 的终端编码智能体，读懂仓库再动手改代码' },
    { slug: 'claude-code', note: '终端里的编码代理，跨文件重构与回滚都留好退路' },
    { slug: 'ollama', note: '一条命令在本地拉模型、跑推理，数据不出门' },
    { slug: 'dify', note: '可视化编排 Prompt、知识库与 Agent 工作流' },
    { slug: 'open-webui', note: '自托管的多模型对话界面，接本地或云端模型都顺手' },
    { slug: 'browser-use', note: '把页面交给大模型：像人一样看网页、点按钮' },
    { slug: 'firecrawl', note: '把任意网页抓成 LLM 友好的 Markdown 与结构化数据' },
  ],
};
