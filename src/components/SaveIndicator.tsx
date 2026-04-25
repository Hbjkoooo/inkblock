import type { SaveStatus } from '@/types';

interface Props {
  status: SaveStatus;
}

const TEXT: Record<SaveStatus, string> = {
  idle: '',
  saving: '保存中…',
  saved: '已保存',
  error: '保存失败',
};

export default function SaveIndicator({ status }: Props) {
  if (status === 'idle') return null;
  const cls =
    status === 'saving'
      ? 'save-status save-status--saving'
      : status === 'error'
        ? 'save-status save-status--error'
        : 'save-status';
  return <span className={cls}>{TEXT[status]}</span>;
}
