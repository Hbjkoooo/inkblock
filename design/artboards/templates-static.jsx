// 模板预览中使用的示范文档(黑白调) + 静态预览组件

const SAMPLE_DOC = {
  title: "空山新雨后",
  meta: "2026.04.25 · 散文 · 阅读约需 6 分钟",
  blocks: [
    { type: "p", text: "雨停下来的那个黄昏,我正走在去山脚的路上。湿漉漉的青石板被夕阳染成琥珀色,远处的松林像被人小心翼翼地洗过一遍,叶尖还挂着晶亮的水。" },
    { type: "h2", text: "山色" },
    { type: "p", text: "若说春山如笑、夏山如怒、秋山如妆、冬山如睡,那么雨后的山,大概是初醒的样子。它不急着说话,只把昨夜淋湿的衣裳一件件拧干,挂在松枝上慢慢晾。" },
    { type: "pullquote", text: "山中无历日,寒尽不知年。" },
    { type: "p", text: "我在半山的石亭里歇脚。亭柱已剥落,但仍可见斑驳的题字¹,大多是过路人随手刻下的姓名与年份。最早的一行写着「丙午年三月,黄某到此」,算下来已是六十年前。" },
    { type: "h2", text: "茶事" },
    { type: "p", text: "山下小铺的老板娘煮了一壶野茶,用粗陶罐盛着。她说这茶不值钱,是自家屋后采的,喝着却比城里的明前²还要回甘。" },
    { type: "callout", variant: "tip", title: "题外", text: "野茶不必讲究器具,粗陶或玻璃皆好,水须现烧。第一道倒掉,第二道方有真味。" },
    { type: "hr" },
    { type: "p", text: "下山时雾更大了。我回头看那间小铺,只剩一盏昏黄的灯,在松林之间像一颗被遗忘的星。" },
    { type: "refs", items: [
      { n: 1, label: "亭柱题刻", note: "黄山·云谷寺旧址,部分题字可见于《黄山志》卷三。" },
      { n: 2, label: "明前茶", note: "清明节气前采制的春茶,芽叶细嫩,被认为是当年绿茶的上品。" },
    ]},
  ],
};

const GHOST_LIGHT_DOC = {
  title: "雨后的客人",
  meta: "留白志怪 · 卷一 · 第二则",
  blocks: [
    { type: "p", text: "那是一个下了三天雨的午后。雨刚停,空气里全是湿透的木头和苔藓的味道。我在二楼的旧书房整理父亲留下来的箱子,一只猫趴在窗台上,看着楼下的青苔。" },
    { type: "h2", text: "敲门声" },
    { type: "p", text: "门铃响起的时候,我正翻到一本旧册子的中间一页¹。来访者是一个穿浅灰长衫的男人,他说他是父亲生前的朋友,路过此地,想来上一炷香。" },
    { type: "pullquote", text: "他笑得很温和。可雨后的天,本不该这样冷。" },
    { type: "p", text: "我请他进屋。他没有踩脏地板,鞋底干净得像没碰过雨水。我们聊了很久,聊父亲年轻时去过的地方,聊那本他随手翻过的旧册子。" },
    { type: "callout", variant: "warn", title: "后来", text: "父亲去世已经二十年了。他从来没有提起过这位朋友。" },
    { type: "hr" },
    { type: "p", text: "他离开时鞠了一躬,然后拐过墙角。我送他到门口,转头去关门——猫从窗台跳下来,慢慢走到他坐过的椅子前,对着空椅子,低低地叫了一声。" },
    { type: "refs", items: [
      { n: 1, label: "旧册子", note: "整理后发现是父亲手写的访客名录,最后一页的名字与那位来客一致——但日期是 1973 年。" },
    ]},
  ],
};

const GHOST_DARK_DOC = {
  title: "夏夜·空房",
  meta: "凉夜志怪 · 卷三 · 第七则",
  blocks: [
    { type: "p", text: "那年七月,我在镇上租下一间老屋。屋主是个面容慈祥的老太太,只有一个条件——夜里十二点之后,无论听见什么,都不要开二楼那扇门¹。" },
    { type: "pullquote", text: "门后没有东西。可她每夜都在敲。" },
    { type: "h2", text: "第一夜" },
    { type: "p", text: "搬进去的那天异常闷热,空气像是被一床湿被子捂住,蝉鸣也显得有气无力。我吹着风扇昏昏欲睡,直到楼上传来「咚、咚、咚」三声²,极轻,像是有人在用指节叩门。" },
    { type: "p", text: "我屏住呼吸。又是三声。然后,长久的寂静。" },
    { type: "callout", variant: "warn", title: "警示", text: "若你也住在这样的老屋,请记住——回应,远比沉默危险得多。" },
    { type: "hr" },
    { type: "p", text: "那天之后我再没回去过。但偶尔在最热的午后,我仍能听见那三声叩门,从背后某个我说不出的地方,极轻地传来。" },
    { type: "refs", items: [
      { n: 1, label: "二楼那扇门", note: "据屋主之孙后来说,那扇门后是空的——三十年前就被砌死了。" },
      { n: 2, label: "三声叩门", note: "民间俗信中,三短叩门为引魂之兆,不可应答。" },
    ]},
  ],
};

const TUTORIAL_DOC = {
  title: "公众号排版的三件事",
  meta: "tutorial · 5 min read",
  blocks: [
    { type: "p", text: "在公众号写作三年,我把所有踩过的坑总结成了三件事。它们不解决「写什么」,但能让你的文章看起来,不像随手粘贴上去的。" },
    { type: "h2", text: "段距" },
    { type: "p", text: "中文段落比英文段落更需要呼吸。把段后间距调到 1.5 倍行高以上¹,你会立刻感觉文章「松」了下来。" },
    { type: "callout", variant: "tip", title: "建议值", text: "正文 line-height: 1.9,段后 margin-bottom: 22px。在手机屏幕上反复调试。" },
    { type: "h2", text: "标点" },
    { type: "p", text: "中英文混排时,英文与中文之间留 1/4 个空格²。逗号、句号紧贴前一个字,引号靠近被引用的字。" },
    { type: "pullquote", text: "排版不是装饰,是把心意翻译给眼睛。" },
    { type: "refs", items: [
      { n: 1, label: "段后间距", note: "Inkblock 默认值,可在模板设置中调整。" },
      { n: 2, label: "中英文间距", note: "通常以 0.25em 为推荐值。" },
    ]},
  ],
};

function DocBody({ doc, title, meta }) {
  return (
    <div className="tpl-doc">
      <h1>{title || doc.title}</h1>
      <div className="meta">{meta || doc.meta}</div>
      {doc.blocks.map((b, i) => {
        if (b.type === "p") return <p key={i}>{renderInline(b.text)}</p>;
        if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
        if (b.type === "h3") return <h3 key={i}>{b.text}</h3>;
        if (b.type === "pullquote") return <div key={i} className="tpl-pullquote">{b.text}</div>;
        if (b.type === "hr") return <hr key={i} />;
        if (b.type === "callout") return (
          <div key={i} className={`tpl-callout tpl-callout-${b.variant}`}>
            {b.title && <div className="tpl-callout-title">
              <span>{b.variant === "info" ? "—" : b.variant === "tip" ? "✦" : "▲"}</span>
              <span>{b.title}</span>
            </div>}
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
  );
}

function renderInline(text) {
  if (typeof text !== "string") return text;
  const parts = [];
  let buf = "";
  for (const ch of text) {
    if ("¹²³⁴⁵⁶⁷⁸⁹".includes(ch)) {
      if (buf) { parts.push(buf); buf = ""; }
      const n = "¹²³⁴⁵⁶⁷⁸⁹".indexOf(ch) + 1;
      parts.push(<sup key={parts.length} className="tpl-fn">[{n}]</sup>);
    } else {
      buf += ch;
    }
  }
  if (buf) parts.push(buf);
  return parts;
}

function StaticTemplatePreview({ tplClass, name, zh, mood, doc = SAMPLE_DOC }) {
  return (
    <div className="static-tpl">
      <div className="static-tpl__header">
        <div>
          <div className="static-tpl__name">{name}</div>
          <div className="static-tpl__zh">{zh}</div>
        </div>
        <div className="static-tpl__mood">{mood}</div>
      </div>
      <div className={`static-tpl__doc ${tplClass}`}>
        <DocBody doc={doc} />
      </div>
    </div>
  );
}

window.SAMPLE_DOC = SAMPLE_DOC;
window.GHOST_LIGHT_DOC = GHOST_LIGHT_DOC;
window.GHOST_DARK_DOC = GHOST_DARK_DOC;
window.TUTORIAL_DOC = TUTORIAL_DOC;
window.DocBody = DocBody;
window.renderInline = renderInline;
window.StaticTemplatePreview = StaticTemplatePreview;
