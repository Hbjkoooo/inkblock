import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { TEMPLATES, getTemplate } from '@/templates';
import type { TemplateId } from '@/types';

interface Props {
  value: TemplateId;
  onChange: (id: TemplateId) => void;
}

export default function TemplateSwitcher({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = getTemplate(value);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        className="btn btn--ghost"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-ink-4)' }}>
          {String(TEMPLATES.findIndex((t) => t.id === current.id) + 1).padStart(2, '0')}
        </span>
        <span>{current.zh}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            right: 0,
            background: 'var(--ink-paper)',
            border: '1px solid var(--ink-paper-3)',
            borderRadius: 'var(--r-md)',
            boxShadow: 'var(--shadow-md)',
            padding: 4,
            minWidth: 280,
            zIndex: 100,
          }}
        >
          {TEMPLATES.map((t, i) => {
            const selected = t.id === value;
            return (
              <button
                key={t.id}
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(t.id);
                  setOpen(false);
                }}
                style={{
                  display: 'flex',
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 'var(--r-sm)',
                  background: selected ? 'var(--ink-paper-2)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  gap: 12,
                  alignItems: 'baseline',
                }}
                onMouseEnter={(e) => {
                  if (!selected) e.currentTarget.style.background = 'var(--ink-paper-2)';
                }}
                onMouseLeave={(e) => {
                  if (!selected) e.currentTarget.style.background = 'transparent';
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--ink-ink-4)',
                    minWidth: 24,
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: 'var(--ink-ink)',
                      letterSpacing: 1,
                    }}
                  >
                    {t.zh}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        color: 'var(--ink-ink-4)',
                        marginLeft: 8,
                        letterSpacing: 1,
                      }}
                    >
                      {t.en}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--ink-ink-3)',
                      marginTop: 4,
                      lineHeight: 1.5,
                    }}
                  >
                    {t.scene}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--ink-ink-4)',
                      marginTop: 2,
                      lineHeight: 1.5,
                    }}
                  >
                    {t.mood}
                  </div>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
