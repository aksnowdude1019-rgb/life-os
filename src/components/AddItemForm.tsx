import { useState, type FormEvent } from 'react';

interface AddItemFormProps {
  accent: string;
  placeholder: string;
  defaultXp: number;
  onAdd: (label: string, xp: number) => void;
}

export function AddItemForm({
  accent,
  placeholder,
  defaultXp,
  onAdd,
}: AddItemFormProps) {
  const [label, setLabel] = useState('');
  const [xp, setXp] = useState(String(defaultXp));

  function submit(e: FormEvent) {
    e.preventDefault();
    const trimmed = label.trim();
    const value = Math.max(0, Math.round(Number(xp) || 0));
    if (!trimmed || value <= 0) return;
    onAdd(trimmed, value);
    setLabel('');
    setXp(String(defaultXp));
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      <input
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder={placeholder}
        aria-label="New item name"
        className="min-w-0 flex-1 rounded-lg border border-line bg-base px-3 py-1.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-muted"
      />
      <input
        value={xp}
        onChange={(e) => setXp(e.target.value.replace(/[^0-9]/g, ''))}
        inputMode="numeric"
        aria-label="XP value"
        className="stat w-14 rounded-lg border border-line bg-base px-2 py-1.5 text-center text-sm text-ink outline-none focus:border-muted"
      />
      <button
        type="submit"
        aria-label="Add"
        className="shrink-0 rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors"
        style={{ borderColor: `${accent}66`, color: accent }}
      >
        + XP
      </button>
    </form>
  );
}
