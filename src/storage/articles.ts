import { nanoid } from 'nanoid';
import { db } from './db';
import { DEFAULT_TEMPLATE_ID } from '@/templates';
import type { Article, TemplateId } from '@/types';

/**
 * 创建一篇空白文章
 */
export async function createArticle(opts?: {
  title?: string;
  templateId?: TemplateId;
}): Promise<Article> {
  const now = Date.now();
  const article: Article = {
    id: nanoid(10),
    title: opts?.title ?? '',
    content: {
      type: 'doc',
      content: [{ type: 'paragraph' }],
    },
    templateId: opts?.templateId ?? DEFAULT_TEMPLATE_ID,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    archived: false,
    starred: false,
  };
  await db.articles.add(article);
  return article;
}

/** 获取一篇文章 */
export async function getArticle(id: string): Promise<Article | undefined> {
  return db.articles.get(id);
}

/** 更新文章(部分字段) */
export async function updateArticle(
  id: string,
  patch: Partial<Omit<Article, 'id' | 'createdAt'>>,
): Promise<void> {
  await db.articles.update(id, { ...patch, updatedAt: Date.now() });
}

/** 软删除(进回收站) */
export async function softDeleteArticle(id: string): Promise<void> {
  await db.articles.update(id, { deletedAt: Date.now() });
}

/** 恢复软删除 */
export async function restoreArticle(id: string): Promise<void> {
  await db.articles.update(id, { deletedAt: null });
}

/** 永久删除 */
export async function permanentDeleteArticle(id: string): Promise<void> {
  await db.articles.delete(id);
}

/** 复制文章 */
export async function duplicateArticle(id: string): Promise<Article | null> {
  const source = await db.articles.get(id);
  if (!source) return null;
  const now = Date.now();
  const dup: Article = {
    ...source,
    id: nanoid(10),
    title: source.title ? `${source.title}(副本)` : '(副本)',
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
  };
  await db.articles.add(dup);
  return dup;
}

/** 切换归档 */
export async function toggleArchive(id: string): Promise<void> {
  const a = await db.articles.get(id);
  if (!a) return;
  await db.articles.update(id, { archived: !a.archived, updatedAt: Date.now() });
}

/** 切换收藏 */
export async function toggleStar(id: string): Promise<void> {
  const a = await db.articles.get(id);
  if (!a) return;
  await db.articles.update(id, { starred: !a.starred, updatedAt: Date.now() });
}

/** 获取最近编辑的文章(未删除) */
export async function getMostRecentArticle(): Promise<Article | undefined> {
  return db.articles
    .filter((a) => a.deletedAt === null)
    .reverse()
    .sortBy('updatedAt')
    .then((arr) => arr[0]);
}

/** 列出活跃文章(未删除、未归档) */
export async function listActiveArticles(): Promise<Article[]> {
  return db.articles
    .filter((a) => a.deletedAt === null && !a.archived)
    .reverse()
    .sortBy('updatedAt');
}

/** 列出所有未删除文章(包含归档) */
export async function listAllAliveArticles(): Promise<Article[]> {
  return db.articles
    .filter((a) => a.deletedAt === null)
    .reverse()
    .sortBy('updatedAt');
}

/** 列出回收站 */
export async function listTrashArticles(): Promise<Article[]> {
  return db.articles
    .filter((a) => a.deletedAt !== null)
    .reverse()
    .sortBy('deletedAt');
}
