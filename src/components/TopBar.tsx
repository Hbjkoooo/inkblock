import { useNavigate } from 'react-router-dom';
import { FolderOpen, Eye, Copy } from 'lucide-react';
import { Logo } from './Logo';
import TemplateSwitcher from './TemplateSwitcher';
import SaveIndicator from './SaveIndicator';
import { useEditorStore } from '@/store/useEditorStore';

export default function TopBar() {
  const navigate = useNavigate();
  const current = useEditorStore((s) => s.current);
  const saveStatus = useEditorStore((s) => s.saveStatus);
  const patchTitle = useEditorStore((s) => s.patchTitle);
  const patchTemplate = useEditorStore((s) => s.patchTemplate);

  return (
    <header className="topbar">
      <div className="topbar__left">
        <button
          className="btn btn--icon"
          onClick={() => navigate('/library')}
          aria-label="文章列表"
          title="文章列表"
        >
          <FolderOpen size={18} />
        </button>
        <div className="topbar__brand">
          <Logo size={22} />
          <span style={{ letterSpacing: 1 }}>Inkblock</span>
        </div>
        {current && (
          <input
            className="topbar__title-input"
            value={current.title}
            onChange={(e) => patchTitle(e.target.value)}
            placeholder="无标题"
          />
        )}
      </div>
      <div className="topbar__right">
        <SaveIndicator status={saveStatus} />
        {current && (
          <TemplateSwitcher
            value={current.templateId}
            onChange={(id) => patchTemplate(id)}
          />
        )}
        <button className="btn" disabled title="预览(M5 实现)">
          <Eye size={16} />
          <span>预览</span>
        </button>
        <button className="btn btn--primary" disabled title="复制到公众号(M5 实现)">
          <Copy size={16} />
          <span>复制到公众号</span>
        </button>
      </div>
    </header>
  );
}
