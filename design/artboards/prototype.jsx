// 可交互原型 — 黑白调,四套新模板

const TEMPLATES = [
  {
    id: "kongshan",
    cls: "tpl-kongshan",
    name: "KONGSHAN",
    zh: "空山",
    desc: "随笔/散文 · 极简留白",
    swatch: ["#ffffff", "#0a0a0a", "#a8a29e"],
    doc: () => SAMPLE_DOC,
  },
  {
    id: "liubai",
    cls: "tpl-liubai",
    name: "LIUBAI",
    zh: "留白",
    desc: "雨后午后 · 明亮志怪 / 书评",
    swatch: ["#f8f8f7", "#2d3a32", "#0a0a0a"],
    doc: () => GHOST_LIGHT_DOC,
  },
  {
    id: "fangcun",
    cls: "tpl-fangcun",
    name: "FANGCUN",
    zh: "方寸",
    desc: "教程/工具 · 编号分段",
    swatch: ["#ffffff", "#0a0a0a", "#57534e"],
    doc: () => TUTORIAL_DOC,
  },
  {
    id: "liangye",
    cls: "tpl-liangye",
    name: "LIANGYE",
    zh: "凉夜志怪",
    desc: "夏夜鬼故事 · 深色墨绿",
    swatch: ["#0e1310", "#3a4a3e", "#d8e2d4"],
    doc: () => GHOST_DARK_DOC,
  },
];

function TplSwitcher({ value, onChange }) {
  const [open, setOpen] = React.useState(false);
  const cur = TEMPLATES.find((t) => t.id === value);
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div className="proto__tpl-switcher" ref={ref}>
      <button className="proto__tpl-trigger" onClick={() => setOpen(!open)}>
        <div className="proto__tpl-swatch" style={{ background: `linear-gradient(135deg, ${cur.swatch[0]} 0 50%, ${cur.swatch[1]} 50% 100%)` }} />
        <span className="proto__tpl-trigger-name">{cur.zh}</span>
        <span style={{ fontSize: 9, color: "var(--ink-ink-3)", fontFamily: "var(--font-mono)" }}>▾</span>
      </button>
      {open && (
        <div className="proto__tpl-menu">
          {TEMPLATES.map((t) => (
            <div key={t.id} className={`proto__tpl-option ${t.id === value ? "is-active" : ""}`} onClick={() => { onChange(t.id); setOpen(false); }}>
              <div className="proto__tpl-thumb" style={{ background: t.swatch[0] }}>
                <div className="proto__tpl-thumb-line" style={{ width: 28, top: 14, left: 14, background: t.swatch[1] }} />
                <div className="proto__tpl-thumb-line" style={{ width: 36, top: 24, left: 14, background: t.swatch[2], opacity: 0.6, height: 1 }} />
                <div className="proto__tpl-thumb-line" style={{ width: 30, top: 30, left: 14, background: t.swatch[2], opacity: 0.5, height: 1 }} />
                <div className="proto__tpl-thumb-line" style={{ width: 22, top: 36, left: 14, background: t.swatch[2], opacity: 0.5, height: 1 }} />
              </div>
              <div className="proto__tpl-info">
                <div className="proto__tpl-info-zh">{t.zh}</div>
                <div className="proto__tpl-info-en">{t.name}</div>
                <div className="proto__tpl-info-desc">{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const SLASH_COMMANDS = [
  { group: "基础", items: [
    { id: "h1", icon: "H1", name: "一级标题", key: "# " },
    { id: "h2", icon: "H2", name: "二级标题", key: "## " },
    { id: "h3", icon: "H3", name: "三级标题", key: "### " },
    { id: "p",  icon: "¶", name: "段落", key: "" },
  ]},
  { group: "结构", items: [
    { id: "ul", icon: "•", name: "无序列表", key: "- " },
    { id: "quote", icon: "❝", name: "装饰引用", key: "> " },
    { id: "hr", icon: "—", name: "分隔线", key: "---" },
  ]},
  { group: "特色", items: [
    { id: "tip", icon: "✦", name: "提示框", key: "/tip" },
    { id: "warn", icon: "▲", name: "警示框", key: "/warn" },
    { id: "fn", icon: "[1]", name: "脚注引用", key: "/fn" },
  ]},
];

function ProtoArtboard() {
  const [tplId, setTplId] = React.useState("kongshan");
  const [saved, setSaved] = React.useState("已保存");
  const [toast, setToast] = React.useState(null);
  const [slashOpen, setSlashOpen] = React.useState(false);
  const [slashIdx, setSlashIdx] = React.useState(0);
  const [activeOutline, setActiveOutline] = React.useState(null);
  const editorRef = React.useRef(null);
  const saveTimer = React.useRef(null);

  const tpl = TEMPLATES.find((t) => t.id === tplId);
  const currentDoc = tpl.doc();
  const [title, setTitle] = React.useState(currentDoc.title);

  React.useEffect(() => { setTitle(tpl.doc().title); }, [tplId]);

  const triggerSave = () => {
    setSaved("保存中…");
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaved("已保存"), 700);
  };
  const showToast = (text) => { setToast(text); setTimeout(() => setToast(null), 2200); };

  const outline = currentDoc.blocks
    .map((b, i) => (b.type === "h2" || b.type === "h3" ? { i, level: b.type, text: b.text } : null))
    .filter(Boolean);

  const onEditorKeyDown = (e) => {
    if (e.key === "/" && !slashOpen) {
      const sel = window.getSelection();
      if (sel && sel.rangeCount) {
        const r = sel.getRangeAt(0).getBoundingClientRect();
        const editorR = editorRef.current.getBoundingClientRect();
        setSlashOpen({ top: r.bottom - editorR.top + 6, left: r.left - editorR.left });
        setSlashIdx(0);
      }
    } else if (slashOpen) {
      const flat = SLASH_COMMANDS.flatMap((g) => g.items);
      if (e.key === "Escape") { setSlashOpen(false); e.preventDefault(); }
      else if (e.key === "ArrowDown") { setSlashIdx((i) => (i + 1) % flat.length); e.preventDefault(); }
      else if (e.key === "ArrowUp") { setSlashIdx((i) => (i - 1 + flat.length) % flat.length); e.preventDefault(); }
      else if (e.key === "Enter") { setSlashOpen(false); e.preventDefault(); showToast(`已插入 · ${flat[slashIdx].name}`); }
    }
    triggerSave();
  };

  return (
    <div className="proto">
      <div className="proto__topbar">
        <div className="proto__brand">
          <InkLogos.Mark4 size={22} color="#0a0a0a" />
          <span className="proto__brand-name">Inkblock</span>
        </div>
        <input className="proto__title-input" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="proto__save">
          <span className="proto__save-dot" />
          <span>{saved}</span>
        </div>
        <button className="proto__btn" title="文章库">📁 库</button>
        <button className="proto__btn" title="预览">⟳ 预览</button>
        <TplSwitcher value={tplId} onChange={setTplId} />
        <button className="proto__btn is-primary" onClick={() => showToast("已复制 · 可粘贴到公众号后台")}>
          复制到公众号
        </button>
      </div>

      <div className="proto__body">
        <aside className="proto__outline">
          <div className="proto__outline-title">大纲 · Outline</div>
          <div className={`proto__outline-item is-h1 ${activeOutline === -1 ? "is-active" : ""}`} onClick={() => setActiveOutline(-1)}>
            {title}
          </div>
          {outline.map((o) => (
            <div key={o.i} className={`proto__outline-item is-${o.level} ${activeOutline === o.i ? "is-active" : ""}`} onClick={() => setActiveOutline(o.i)}>
              {o.text}
            </div>
          ))}
        </aside>

        <div className="proto__editor" ref={editorRef}>
          <div className="proto__editor-inner" onKeyDown={onEditorKeyDown} onInput={triggerSave}>
            <div className={tpl.cls + " tpl-doc-wrap"} style={{ minHeight: "100%" }}>
              <div className="tpl-doc" contentEditable suppressContentEditableWarning key={tplId}>
                <h1>{title}</h1>
                <div className="meta">{currentDoc.meta}</div>
                {currentDoc.blocks.map((b, i) => {
                  if (b.type === "p") return <p key={i}>{renderInline(b.text)}</p>;
                  if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
                  if (b.type === "h3") return <h3 key={i}>{b.text}</h3>;
                  if (b.type === "pullquote") return <div key={i} className="tpl-pullquote">{b.text}</div>;
                  if (b.type === "hr") return <hr key={i} />;
                  if (b.type === "callout") return (
                    <div key={i} className={`tpl-callout tpl-callout-${b.variant}`}>
                      {b.title && (
                        <div className="tpl-callout-title">
                          <span>{b.variant === "info" ? "—" : b.variant === "tip" ? "✦" : "▲"}</span>
                          <span>{b.title}</span>
                        </div>
                      )}
                      <div>{b.text}</div>
                    </div>
                  );
                  if (b.type === "refs") return (
                    <div key={i} className="tpl-refs">
                      <h4>参考资料 · References</h4>
                      <ol>
                        {b.items.map((r) => (<li key={r.n}>[{r.n}] {r.label} — {r.note}</li>))}
                      </ol>
                    </div>
                  );
                  return null;
                })}
              </div>
            </div>
          </div>

          {slashOpen && (
            <div className="proto__slash" style={{ top: slashOpen.top, left: slashOpen.left }}>
              {SLASH_COMMANDS.map((g) => (
                <React.Fragment key={g.group}>
                  <div className="proto__slash-section">{g.group}</div>
                  {g.items.map((it) => {
                    const flatIdx = SLASH_COMMANDS.flatMap((x) => x.items).findIndex((x) => x.id === it.id);
                    return (
                      <div key={it.id} className={`proto__slash-item ${flatIdx === slashIdx ? "is-focused" : ""}`}
                        onMouseEnter={() => setSlashIdx(flatIdx)}
                        onClick={() => { setSlashOpen(false); showToast(`已插入 · ${it.name}`); }}>
                        <span className="proto__slash-icon">{it.icon}</span>
                        <span className="proto__slash-name">{it.name}</span>
                        <span className="proto__slash-key">{it.key}</span>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          )}

          <div className="proto__edit-hint">
            <span>试试在文中输入</span>
            <kbd>/</kbd>
            <span>呼出命令,或点右上角切换模板</span>
          </div>
        </div>
      </div>

      {toast && (
        <div className="proto__toast">
          <span className="proto__toast-dot" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

window.ProtoArtboard = ProtoArtboard;
window.TEMPLATES = TEMPLATES;
