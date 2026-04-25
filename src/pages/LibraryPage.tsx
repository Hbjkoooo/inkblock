import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Star, Archive } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { createArticle, listAllAliveArticles } from '@/storage/articles';
import { getTemplate } from '@/templates';
import type { Article } from '@/types';

function formatTime(ts: number): string {
  const d = new Date(ts);
  const now = Date.now();
  const diff = now - ts;
  if (diff < 60_000) return '刚刚';
  if (diff < 3600_000) return `${Math.floor(diff / 60_000)} 分钟前`;
  if (diff < 86400_000) return `${Math.floor(diff / 3600_000)} 小时前`;
  if (diff < 7 * 86400_000) return `${Math.floor(diff / 86400_000)} 天前`;
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`;
}

/** 从 Tiptap JSON 中提取摘要(前 60 字纯文本) */
function extractSummary(content: Article['content']): string {
  const text: string[] = [];
  const visit = (node: Article['content']) => {
    if (!node) return;
    if (node.text) text.push(node.text);
    if (Array.isArray(node.content)) node.content.forEach(visit);
  };
  visit(content);
  return text.join('').slice(0, 80);
}

export default function LibraryPage() {
  const navigate = useNavigate();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  async function reload() {
    const list = await listAllAliveArticles();
    setArticles(list);
    setLoading(false);
  }

  useEffect(() => {
    void reload();
  }, []);

  const onNew = async () => {
    const a = await createArticle();
    navigate(`/editor/${a.id}`);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar__left">
          <button className="btn btn--icon" onClick={() => navigate(-1)} aria-label="返回">
            <ArrowLeft size={18} />
          </button>
          <div className="topbar__brand">
            <Logo size={22} />
            <span style={{ letterSpacing: 1 }}>文章列表</span>
          </div>
        </div>
        <div className="topbar__right">
          <button className="btn btn--primary" onClick={onNew}>
            <Plus size={16} />
            <span>新建文章</span>
          </button>
        </div>
      </header>
      <main className="main">
        <div className="editor-area">
          <div style={{ width: '100%', maxWidth: 760, padding: '32px 24px 80px' }}>
            {loading ? (
              <div className="empty-state">
                <p>加载中…</p>
              </div>
            ) : articles.length === 0 ? (
              <div className="empty-state">
                <h3>还没有文章</h3>
                <p>点击右上角"新建文章"开始写作</p>
              </div>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {articles.map((a) => {
                  const tpl = getTemplate(a.templateId);
                  const summary = extractSummary(a.content);
                  return (
                    <li
                      key={a.id}
                      onClick={() => navigate(`/editor/${a.id}`)}
                      style={{
                        padding: '20px 16px',
                        borderBottom: '1px solid var(--ink-paper-3)',
                        cursor: 'pointer',
                        transition: 'background 0.12s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--ink-paper-2)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          justifyContent: 'space-between',
                          gap: 16,
                          marginBottom: 6,
                        }}
                      >
                        <div
                          style={{
                            fontSize: 16,
                            fontWeight: 500,
                            color: 'var(--ink-ink)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          {a.starred && <Star size={14} fill="currentColor" />}
                          {a.archived && <Archive size={14} />}
                          {a.title || '无标题'}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 11,
                            color: 'var(--ink-ink-4)',
                            letterSpacing: 0.5,
                            flexShrink: 0,
                          }}
                        >
                          {formatTime(a.updatedAt)}
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: 'var(--ink-ink-3)',
                          lineHeight: 1.6,
                          marginBottom: 8,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {summary || <span style={{ color: 'var(--ink-ink-4)' }}>(空文章)</span>}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: 'var(--ink-ink-4)',
                          letterSpacing: 1,
                          textTransform: 'uppercase',
                        }}
                      >
                        {tpl.en} · {tpl.zh}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
