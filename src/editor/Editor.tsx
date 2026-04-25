import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import { useEffect } from 'react';
import type { JSONContent } from '@tiptap/react';
import { templateClassName } from '@/templates';
import type { TemplateId } from '@/types';

interface Props {
  /** Tiptap JSON 文档 — 只在文章 id 变化时作为 initialContent 注入 */
  initialContent: JSONContent;
  /** 用于 .tpl-doc 容器的模板 id */
  templateId: TemplateId;
  /** 内容变化回调(防抖落库由上层处理) */
  onChange: (content: JSONContent) => void;
  /** 文章 id — 用于检测切换文章时重置编辑器内容 */
  articleId: string;
}

/**
 * Inkblock 编辑器 · M1 最简版
 *
 * M1 只接入 Tiptap StarterKit + Placeholder + Link + TaskList,验证整体跑通。
 * M2 起:斜杠命令、拖拽手柄、浮动工具栏。
 * M3 起:5 个特色块(图片、脚注、作者卡、引用、提示框)。
 */
export default function Editor({ initialContent, templateId, onChange, articleId }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // 让标题只支持 H1/H2/H3
        heading: { levels: [1, 2, 3] },
      }),
      Placeholder.configure({
        placeholder: ({ node }) => {
          if (node.type.name === 'heading') return '标题';
          return '从这里开始写,按 / 唤出命令(M2 启用)';
        },
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: { rel: 'noopener', target: '_blank' },
      }),
      TaskList,
      TaskItem.configure({ nested: true }),
    ],
    content: initialContent,
    onUpdate: ({ editor }) => {
      onChange(editor.getJSON());
    },
    editorProps: {
      attributes: {
        // 设计稿模板样式作用在 .tpl-doc.tpl-{id} 上
        // ProseMirror 自身的 outline 我们清掉
        class: 'inkblock-editor-content',
      },
    },
  });

  // 切换文章时,重新加载内容
  useEffect(() => {
    if (!editor) return;
    const currentJson = editor.getJSON();
    // 只在 articleId 变化时强制 setContent,避免每次 onChange 都覆盖
    // 简单起见:用一次性 ref 在切换时 setContent
    editor.commands.setContent(initialContent, false);
    void currentJson;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articleId]);

  if (!editor) return null;

  return (
    <div className={templateClassName(templateId)}>
      <EditorContent editor={editor} />
    </div>
  );
}
