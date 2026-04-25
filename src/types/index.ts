/**
 * Inkblock 类型定义
 */

import type { JSONContent } from '@tiptap/react';

/** 模板 ID — 与 templates.css 中的 class 对应(.tpl-{id}) */
export type TemplateId = 'kongshan' | 'liubai' | 'fangcun' | 'liangye';

/** 文章数据结构 */
export interface Article {
  id: string;
  title: string;
  /** Tiptap JSON 文档(权威数据源) */
  content: JSONContent;
  templateId: TemplateId;
  createdAt: number;
  updatedAt: number;
  /** 软删除时间戳;为 null 表示未删除 */
  deletedAt: number | null;
  /** 是否归档 */
  archived: boolean;
  /** 是否收藏 */
  starred: boolean;
}

/** 模板元信息(用于 UI 展示) */
export interface TemplateMeta {
  id: TemplateId;
  /** 中文名 */
  zh: string;
  /** 英文名(大写,用于 UI 编号) */
  en: string;
  /** 一句话气质描述 */
  mood: string;
  /** 适用场景 */
  scene: string;
}

/** 作者信息默认值 — 存在 settings 表 */
export interface AuthorDefaults {
  name?: string;
  avatar?: string; // base64
  bio?: string;
  mpId?: string;
  qrcode?: string; // base64
  homepage?: string;
}

/** 全局设置 */
export interface AppSettings {
  defaultTemplateId: TemplateId;
  defaultView: 'recent' | 'library';
  authorDefaults: AuthorDefaults;
}

/** 保存状态 */
export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
