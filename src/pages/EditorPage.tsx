import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TopBar from '@/components/TopBar';
import Editor from '@/editor/Editor';
import { useEditorStore } from '@/store/useEditorStore';
import {
  createArticle,
  getArticle,
  getMostRecentArticle,
} from '@/storage/articles';

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const current = useEditorStore((s) => s.current);
  const setCurrent = useEditorStore((s) => s.setCurrent);
  const patchContent = useEditorStore((s) => s.patchContent);

  // 初次进入:有 id 加载对应文章;无 id 加载最近文章,没有则新建
  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (id) {
        const a = await getArticle(id);
        if (cancelled) return;
        if (a) {
          setCurrent(a);
        } else {
          // id 无效 — 回到根
          navigate('/', { replace: true });
        }
        return;
      }
      const recent = await getMostRecentArticle();
      if (cancelled) return;
      if (recent) {
        navigate(`/editor/${recent.id}`, { replace: true });
      } else {
        const created = await createArticle();
        if (cancelled) return;
        navigate(`/editor/${created.id}`, { replace: true });
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [id, navigate, setCurrent]);

  // 关闭页面前 flush
  useEffect(() => {
    const handler = () => {
      void useEditorStore.getState().flushSave();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, []);

  return (
    <div className="app-shell">
      <TopBar />
      <main className="main">
        <div className="editor-area">
          <div className="editor-canvas">
            {current ? (
              <Editor
                articleId={current.id}
                initialContent={current.content}
                templateId={current.templateId}
                onChange={patchContent}
              />
            ) : (
              <div className="empty-state">
                <h3>正在打开</h3>
                <p>稍候片刻</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
