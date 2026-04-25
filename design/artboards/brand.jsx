// 品牌定调 artboard — 黑白极简版,主推 logo 04 字构

const InkLogos = {
  // 04 字构(主推):把"墨"字结构拆解为三段几何
  Mark4: ({ size = 56, color = "currentColor", invert = false }) => (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
      <rect x="14" y="8" width="28" height="13" rx="0.5" stroke={color} strokeWidth="1.5" fill={invert ? color : "none"} opacity={invert ? 0.18 : 1} />
      <rect x="14" y="8" width="28" height="13" rx="0.5" stroke={color} strokeWidth="1.5" fill="none" />
      <path d={`M28 21 L28 35`} stroke={color} strokeWidth="2" />
      <rect x="14" y="35" width="28" height="13" rx="0.5" fill={color} />
    </svg>
  ),
  // 备选 1:墨点
  Mark1: ({ size = 56, color = "#fff", bg = "#0a0a0a" }) => (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
      <rect x="2" y="2" width="52" height="52" rx="3" fill={bg} />
      <rect x="14" y="14" width="28" height="28" rx="1.5" fill={color} opacity="0.12" />
      <circle cx="28" cy="28" r="9" fill={color} />
      <circle cx="32" cy="25" r="2" fill={bg} opacity="0.85" />
    </svg>
  ),
  // 备选 2:篆章
  Mark2: ({ size = 56, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
      <rect x="3" y="3" width="50" height="50" rx="2" stroke={color} strokeWidth="2" fill="none" />
      <path d="M14 18 L42 18 M14 28 L42 28 M14 38 L42 38" stroke={color} strokeWidth="2" strokeLinecap="square" />
      <path d="M28 12 L28 44" stroke={color} strokeWidth="2" strokeLinecap="square" />
      <circle cx="28" cy="28" r="4" fill={color} />
    </svg>
  ),
  // 备选 3:滴落
  Mark3: ({ size = 56, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none">
      <rect x="6" y="18" width="44" height="32" rx="2" stroke={color} strokeWidth="1.5" fill="none" />
      <path d="M28 6 C 28 6, 22 14, 22 19 C 22 22.5, 24.7 25, 28 25 C 31.3 25, 34 22.5, 34 19 C 34 14, 28 6, 28 6 Z" fill={color} />
    </svg>
  ),
};

function BrandArtboard() {
  const palette = [
    { name: "Ink", zh: "墨", hex: "#0A0A0A", bg: "#0A0A0A", fg: "#ffffff", feature: true },
    { name: "Paper", zh: "纸", hex: "#FFFFFF", bg: "#FFFFFF", fg: "#0A0A0A" },
    { name: "Mist", zh: "灰", hex: "#E7E5E4", bg: "#E7E5E4", fg: "#0A0A0A" },
    { name: "Reed", zh: "苇", hex: "#2D3A32", bg: "#2D3A32", fg: "#ffffff" },
    { name: "Stone", zh: "石", hex: "#57534E", bg: "#57534E", fg: "#ffffff" },
  ];

  return (
    <div className="brand">
      {/* 顶 */}
      <div className="brand__head">
        <div className="brand__logo-wrap">
          <InkLogos.Mark4 size={40} color="#0a0a0a" />
          <div>
            <div className="brand__wordmark">Inkblock</div>
            <div className="brand__wordmark-cn">墨 块</div>
          </div>
        </div>
        <div className="brand__tag">
          <div>v 1.0 · brand book</div>
          <div className="brand__tag-zh">为公众号写作而生</div>
        </div>
      </div>

      {/* 一 · Logo */}
      <div className="section-title">
        <span className="section-num">— 01</span>
        <span className="section-en">Logo</span>
        <span className="section-zh">标识</span>
        <span className="section-rule" />
      </div>

      <div className="brand__logo-hero">
        <div className="brand__logo-primary">
          <span className="brand__logo-primary-meta">04 · primary mark</span>
          <InkLogos.Mark4 size={120} color="#ffffff" />
          <div className="brand__logo-primary-info">
            <div>
              <div className="brand__logo-primary-name">Inkblock</div>
              <div className="brand__logo-primary-cn">墨 块</div>
            </div>
            <div className="brand__logo-primary-tag">
              字构 / Glyph<br/>"墨" 字几何化
            </div>
          </div>
        </div>
        <div className="brand__logo-variants">
          <div className="brand__logo-variant">
            <InkLogos.Mark4 size={56} color="#0a0a0a" />
            <div className="brand__logo-variant-info">
              <b>Light</b>
              纯墨 / on white<br/>
              用于浅色界面
            </div>
          </div>
          <div className="brand__logo-variant" style={{ background: "#0a0a0a" }}>
            <InkLogos.Mark4 size={56} color="#ffffff" />
            <div className="brand__logo-variant-info" style={{ color: "rgba(255,255,255,0.6)" }}>
              <b style={{ color: "#fff" }}>Dark</b>
              反白 / on ink<br/>
              用于深色界面
            </div>
          </div>
        </div>
      </div>

      {/* 备选 logo */}
      <div className="brand__logo-grid">
        <div className="brand__logo-cell">
          <span className="brand__logo-cell-num">备选 / 01</span>
          <InkLogos.Mark1 />
          <div className="brand__logo-caption">DROP · 墨点</div>
        </div>
        <div className="brand__logo-cell">
          <span className="brand__logo-cell-num">备选 / 02</span>
          <InkLogos.Mark2 size={56} color="#0a0a0a" />
          <div className="brand__logo-caption">SEAL · 篆章</div>
        </div>
        <div className="brand__logo-cell">
          <span className="brand__logo-cell-num">备选 / 03</span>
          <InkLogos.Mark3 size={56} color="#0a0a0a" />
          <div className="brand__logo-caption">DRIP · 滴落</div>
        </div>
        <div className="brand__logo-cell" style={{ background: "#f5f5f4" }}>
          <span className="brand__logo-cell-num">主选 / 04</span>
          <InkLogos.Mark4 size={56} color="#0a0a0a" />
          <div className="brand__logo-caption" style={{ color: "#0a0a0a" }}>GLYPH · 字构</div>
        </div>
      </div>

      {/* 二 · 调色 */}
      <div className="section-title">
        <span className="section-num">— 02</span>
        <span className="section-en">Palette</span>
        <span className="section-zh">调色</span>
        <span className="section-rule" />
      </div>
      <div className="brand__colors">
        {palette.map((c) => (
          <div
            key={c.name}
            className={`brand__swatch ${c.feature ? "is-feature" : ""}`}
            style={{ background: c.bg, color: c.fg }}
          >
            <div>
              <div className="brand__swatch-name">{c.name}</div>
              <div className="brand__swatch-hex">{c.hex}</div>
            </div>
            <div className="brand__swatch-zh">{c.zh}</div>
          </div>
        ))}
      </div>

      {/* 三 · 字体 */}
      <div className="section-title">
        <span className="section-num">— 03</span>
        <span className="section-en">Typography</span>
        <span className="section-zh">字体</span>
        <span className="section-rule" />
      </div>
      <div className="brand__fonts">
        <div className="brand__font-card">
          <div className="brand__font-card-meta">
            <h4>Display / UI · Sans</h4>
            <div className="font-zh">主字 · 无衬线</div>
            <div className="font-stack">"PingFang SC", "Hiragino Sans GB", -apple-system, Inter, system-ui, sans-serif</div>
          </div>
          <div className="brand__font-sample">墨块 Inkblock 写所欲写</div>
        </div>
        <div className="brand__font-card">
          <div className="brand__font-card-meta">
            <h4>Mono · Code</h4>
            <div className="font-zh">等宽 · 编码</div>
            <div className="font-stack">"JetBrains Mono", "SF Mono", Menlo, Consolas, monospace</div>
          </div>
          <div className="brand__font-sample is-mono">2026 · 04 · 25 · v1.0</div>
        </div>
      </div>

      {/* 四 · 品牌主张 */}
      <div className="section-title">
        <span className="section-num">— 04</span>
        <span className="section-en">Principles</span>
        <span className="section-zh">主张</span>
        <span className="section-rule" />
      </div>
      <div className="brand__principles">
        <div className="brand__principle">
          <div className="brand__principle-num">01</div>
          <div className="brand__principle-zh">写作至上</div>
          <div className="brand__principle-en">Writing First</div>
          <div className="brand__principle-desc">界面让位于内容,字形优先于装饰。</div>
        </div>
        <div className="brand__principle">
          <div className="brand__principle-num">02</div>
          <div className="brand__principle-zh">克制有度</div>
          <div className="brand__principle-en">Restraint</div>
          <div className="brand__principle-desc">不堆功能、不卖素材;一抹墨色已足。</div>
        </div>
        <div className="brand__principle">
          <div className="brand__principle-num">03</div>
          <div className="brand__principle-zh">中式留白</div>
          <div className="brand__principle-en">Negative Space</div>
          <div className="brand__principle-desc">气韵在白处,字距、行距、段距都呼吸。</div>
        </div>
        <div className="brand__principle">
          <div className="brand__principle-num">04</div>
          <div className="brand__principle-zh">数据自主</div>
          <div className="brand__principle-en">Yours, Locally</div>
          <div className="brand__principle-desc">所有文章存于本机,不依赖任何云端。</div>
        </div>
      </div>
    </div>
  );
}

window.BrandArtboard = BrandArtboard;
window.InkLogos = InkLogos;
