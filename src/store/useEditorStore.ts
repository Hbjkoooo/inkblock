import { create } from 'zustand';
import type { JSONContent } from '@tiptap/react';
import type { Article, SaveStatus, TemplateId } from '@/types';
import { updateArticle } from '@/storage/articles';

interface EditorState {
  /** 当前正在编辑的文章(完整数据) */
  current: Article | null;
  /** 保存状态 */
  saveStatus: SaveStatus;
  /** 待写入的待保存计时器 */
  saveTimer: number | null;

  /** 设置当前文章(打开/切换文章时调用) */
  setCurrent: (article: Article | null) => void;

  /** 编辑器内容变化(防抖触发自动保存) */
  patchContent: (content: JSONContent) => void;

  /** 修改标题 */
  patchTitle: (title: string) => void;

  /** 切换模板 */
  patchTemplate: (templateId: TemplateId) => void;

  /** 立即保存(放弃防抖,如关闭页面前) */
  flushSave: () => Promise<void>;
}

const SAVE_DEBOUNCE_MS = 2000;

export const useEditorStore = create<EditorState>((set, get) => ({
  current: null,
  saveStatus: 'idle',
  saveTimer: null,

  setCurrent: (article) => {
    // 切换文章前先 flush
    const prev = get().current;
    if (prev && prev.id !== article?.id) {
      void get().flushSave();
    }
    set({ current: article, saveStatus: 'idle' });
  },

  patchContent: (content) => {
    const { current, saveTimer } = get();
    if (!current) return;
    const next = { ...current, content };
    set({ current: next, saveStatus: 'saving' });

    if (saveTimer) window.clearTimeout(saveTimer);
    const timer = window.setTimeout(async () => {
      try {
        await updateArticle(next.id, { content });
        set((s) => {
          // 用户在保存期间又改了 — 状态已是 saving,别覆盖回 saved
          if (s.current?.id === next.id && s.saveStatus === 'saving') {
            return { saveStatus: 'saved' };
          }
          return {};
        });
      } catch (err) {
        console.error('保存失败', err);
        set({ saveStatus: 'error' });
      }
    }, SAVE_DEBOUNCE_MS);

    set({ saveTimer: timer });
  },

  patchTitle: (title) => {
    const { current, saveTimer } = get();
    if (!current) return;
    const next = { ...current, title };
    set({ current: next, saveStatus: 'saving' });

    if (saveTimer) window.clearTimeout(saveTimer);
    const timer = window.setTimeout(async () => {
      try {
        await updateArticle(next.id, { title });
        set({ saveStatus: 'saved' });
      } catch (err) {
        console.error('保存失败', err);
        set({ saveStatus: 'error' });
      }
    }, SAVE_DEBOUNCE_MS);

    set({ saveTimer: timer });
  },

  patchTemplate: (templateId) => {
    const { current } = get();
    if (!current) return;
    const next = { ...current, templateId };
    set({ current: next, saveStatus: 'saving' });
    // 模板切换立即落库,不防抖
    void updateArticle(next.id, { templateId }).then(
      () => set({ saveStatus: 'saved' }),
      (err) => {
        console.error('保存失败', err);
        set({ saveStatus: 'error' });
      },
    );
  },

  flushSave: async () => {
    const { current, saveTimer } = get();
    if (saveTimer) {
      window.clearTimeout(saveTimer);
      set({ saveTimer: null });
    }
    if (!current) return;
    try {
      await updateArticle(current.id, {
        content: current.content,
        title: current.title,
        templateId: current.templateId,
      });
      set({ saveStatus: 'saved' });
    } catch (err) {
      console.error('保存失败', err);
      set({ saveStatus: 'error' });
    }
  },
}));
