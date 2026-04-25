import Dexie, { type Table } from 'dexie';
import type { Article, AppSettings } from '@/types';

/**
 * Inkblock IndexedDB 数据库
 *
 * 表:
 * - articles: 所有文章(包含已归档、已删除)
 * - settings: 单例设置(只有一条 id='global' 的记录)
 *
 * 图片以 base64 直接嵌在 article.content 的 image 节点 src 中。
 * 不单独建图片表 — 简化逻辑、便于复制和导出。
 */

class InkblockDB extends Dexie {
  articles!: Table<Article, string>;
  settings!: Table<AppSettings & { id: string }, string>;

  constructor() {
    super('inkblock');
    this.version(1).stores({
      articles: 'id, updatedAt, createdAt, deletedAt, archived, starred, templateId',
      settings: 'id',
    });
  }
}

export const db = new InkblockDB();
