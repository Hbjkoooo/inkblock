import type { TemplateMeta } from '@/types';

/**
 * 4 套首发模板,对应设计稿的 .tpl-{id} 类
 */
export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'kongshan',
    zh: '空山',
    en: 'KONGSHAN',
    mood: '雨后山色 · 留白克制 · 横线分章',
    scene: '随笔 / 散文 / 深度分析',
  },
  {
    id: 'liubai',
    zh: '留白',
    en: 'LIUBAI',
    mood: '湿木与苔藓 · 居中横线 · 一抹墨绿',
    scene: '书评 / 人文 / 明亮志怪',
  },
  {
    id: 'fangcun',
    zh: '方寸',
    en: 'FANGCUN',
    mood: '自动编号 · 横线分隔 · 信息高效',
    scene: '教程 / 工具 / 知识分享',
  },
  {
    id: 'liangye',
    zh: '凉夜志怪',
    en: 'LIANGYE',
    mood: '深墨绿底 · 夏夜专题',
    scene: '鬼故事 / 情绪流 / 深色主题',
  },
];

export const DEFAULT_TEMPLATE_ID: TemplateMeta['id'] = 'kongshan';

/** 通过 id 获取模板元信息 */
export function getTemplate(id: string): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

/** 用于 .tpl-doc 容器的完整 className */
export function templateClassName(id: string): string {
  return `tpl-doc tpl-${id}`;
}
