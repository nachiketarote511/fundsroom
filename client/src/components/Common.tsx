import type { ComponentType, ReactNode } from 'react';
import {
  AlertCircle,
  Archive,
  ArrowDown,
  ArrowUp,
  LoaderCircle,
  Search,
  SearchX,
} from 'lucide-react';

export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

export const money = (n: string | number) =>
  `₹${Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatDate = (date?: string) => {
  if (!date) return 'Not set';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return String(date).slice(0, 10);
  return parsed.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const badgeStyles: Record<string, string> = {
  ACTIVE: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  CONFIRMED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  LEAD: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  LOW: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  'LOW STOCK': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  DRAFT: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  INACTIVE: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  CANCELLED: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  IN: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  OUT: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  RETAIL: 'bg-cyan-50 text-cyan-700 ring-cyan-600/20',
  WHOLESALE: 'bg-violet-50 text-violet-700 ring-violet-600/20',
  DISTRIBUTOR: 'bg-orange-50 text-orange-700 ring-orange-600/20',
};

export function Badge({ value }: { value: string }) {
  const key = value.toUpperCase();
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset', badgeStyles[key] || 'bg-slate-100 text-slate-600 ring-slate-500/20')}>
      {value.replace(/_/g, ' ')}
    </span>
  );
}

export function Error({ message }: { message: string }) {
  return (
    <div role="alert" className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">
      <AlertCircle size={17} className="mt-0.5 shrink-0" />
      <span>{message || 'Something went wrong. Please try again.'}</span>
    </div>
  );
}

export function Loading({ label = 'Loading your data...' }: { label?: string }) {
  return (
    <div className="flex min-h-40 items-center justify-center gap-2 text-sm text-slate-500">
      <LoaderCircle size={18} className="animate-spin text-blue-600" />
      {label}
    </div>
  );
}

export function Empty({
  label = 'Nothing to show yet',
  detail,
  action,
}: {
  label?: string;
  detail?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-3 rounded-full bg-slate-100 p-3 text-slate-500">
        <Archive size={22} />
      </div>
      <p className="font-semibold text-slate-800">{label}</p>
      <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">{detail || 'New records will appear here when they are available.'}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function SearchEmpty() {
  return (
    <div className="flex min-h-32 items-center justify-center gap-2 px-6 py-10 text-center text-sm text-slate-500">
      <SearchX size={18} />
      No matching results. Try changing your search.
    </div>
  );
}

export function SectionTitle({
  title,
  description,
  eyebrow,
  action,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase text-blue-600">{eyebrow}</p>}
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-subtitle">{description}</p>}
      </div>
      {action && <div className="flex flex-wrap gap-2">{action}</div>}
    </div>
  );
}

export function Panel({
  title,
  description,
  children,
  action,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('surface overflow-hidden', className)}>
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  tone = 'blue',
  detail,
  trend,
}: {
  label: string;
  value: ReactNode;
  icon: ComponentType<{ size?: number; className?: string }>;
  tone?: 'blue' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'violet';
  detail?: string;
  trend?: 'up' | 'down';
}) {
  const tones = {
    blue: 'bg-blue-50 text-blue-700',
    emerald: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
    cyan: 'bg-cyan-50 text-cyan-700',
    violet: 'bg-violet-50 text-violet-700',
  };
  const TrendIcon = trend === 'down' ? ArrowDown : ArrowUp;
  return (
    <article className="surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-950">{value}</p>
        </div>
        <div className={cn('grid h-10 w-10 place-items-center rounded-md', tones[tone])}>
          <Icon size={20} />
        </div>
      </div>
      {detail && (
        <p className="mt-4 flex items-center gap-1 text-xs font-medium text-slate-500">
          {trend && <TrendIcon size={14} className={trend === 'down' ? 'text-rose-600' : 'text-emerald-600'} />}
          {detail}
        </p>
      )}
    </article>
  );
}

export function SearchField({
  value,
  onChange,
  placeholder,
  onSubmit,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  onSubmit?: () => void;
}) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        className="pl-10"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') onSubmit?.();
        }}
      />
    </div>
  );
}

export function InfoTile({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
      <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
      <div className="mt-1 text-sm font-semibold text-slate-800">{value}</div>
    </div>
  );
}

export function FormActions({
  saving,
  submitLabel,
  savingLabel = 'Saving...',
  onCancel,
}: {
  saving?: boolean;
  submitLabel: string;
  savingLabel?: string;
  onCancel: () => void;
}) {
  return (
    <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
      <button type="button" className="btn-secondary" disabled={saving} onClick={onCancel}>
        Cancel
      </button>
      <button disabled={saving} className="btn">
        {saving ? savingLabel : submitLabel}
      </button>
    </div>
  );
}

export function MiniBarList({ items }: { items: Array<{ label: string; value: number; tone?: string }> }) {
  const max = Math.max(1, ...items.map((item) => item.value));
  return (
    <div className="space-y-4 p-5">
      {items.map((item) => (
        <div key={item.label}>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">{item.label}</span>
            <span className="font-semibold text-slate-950">{item.value}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100">
            <div className={cn('h-2 rounded-full', item.tone || 'bg-blue-500')} style={{ width: `${Math.max(6, (item.value / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
