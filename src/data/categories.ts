// 站点分类总览（来源：资料库分类目录；count 为收录项目数，合计应等于项目总数）。
// 首页「分类浏览」直接消费这份数据；新增/调整分类时改这里即可。
export interface Category {
  name: string;
  count: number;
}

export const categories: Category[] = [
  { name: '开发部署', count: 44 },
  { name: '辅助工具', count: 39 },
  { name: 'Skills&MCP', count: 38 },
  { name: 'Agent', count: 33 },
  { name: '前端框架', count: 29 },
  { name: '创作', count: 24 },
  { name: '浏览器', count: 23 },
  { name: 'AI应用', count: 20 },
  { name: '资源导航', count: 18 },
  { name: '科学魔法', count: 12 },
  { name: '内容分发', count: 8 },
  { name: '办公', count: 6 },
  { name: '桌面宠物', count: 5 },
];
