import type { ReactNode } from "react";
import type { DetailAction, StatusTone, TableColumn } from "../types";

function toneClasses(tone: StatusTone) {
  switch (tone) {
    case "success":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    case "warning":
      return "bg-amber-50 text-amber-700 ring-amber-200";
    case "danger":
      return "bg-rose-50 text-rose-700 ring-rose-200";
    case "info":
      return "bg-cyan-50 text-cyan-700 ring-cyan-200";
    default:
      return "bg-slate-100 text-slate-700 ring-slate-200";
  }
}

function joinClasses(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function StatusBadge({ tone, children }: { tone: StatusTone; children: ReactNode }) {
  return (
    <span className={joinClasses("inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1", toneClasses(tone))}>
      {children}
    </span>
  );
}

export function ActionButton({
  children,
  tone = "secondary",
  onClick,
}: {
  children: ReactNode;
  tone?: "primary" | "secondary";
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={joinClasses(
        "rounded-2xl px-4 py-2.5 text-sm font-semibold transition",
        tone === "primary"
          ? "bg-[linear-gradient(135deg,#0f766e,#164e63)] text-white shadow-lg shadow-cyan-950/15 hover:opacity-95"
          : "border border-slate-200 bg-white text-slate-700 hover:border-cyan-200 hover:text-cyan-900",
      )}
    >
      {children}
    </button>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-100"
    />
  );
}

export function FilterTabs({
  items,
  active,
  onChange,
}: {
  items: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const isActive = item === active;
        return (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            className={joinClasses(
              "rounded-full px-3 py-2 text-sm font-medium transition",
              isActive ? "bg-slate-950 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900",
            )}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}

export function SectionCard({
  title,
  eyebrow,
  description,
  action,
  children,
  className,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={joinClasses(
        "rounded-[28px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur",
        className,
      )}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          {eyebrow ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-700">{eyebrow}</p>
          ) : null}
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">{title}</h3>
          {description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{description}</p> : null}
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  tone: StatusTone;
}) {
  return (
    <div className="rounded-[24px] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(248,250,252,0.96))] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
        </div>
        <StatusBadge tone={tone}>{delta}</StatusBadge>
      </div>
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      <p className="text-base font-semibold text-slate-900">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  );
}

export function MiniBarChart({
  data,
  colorClassName = "bg-cyan-500",
}: {
  data: Array<{ label: string; value: number }>;
  colorClassName?: string;
}) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="grid grid-cols-6 gap-3">
      {data.map((item) => (
        <div key={item.label} className="flex flex-col items-center gap-3">
          <div className="flex h-40 w-full items-end rounded-3xl bg-slate-100 p-2">
            <div
              className={joinClasses("w-full rounded-2xl", colorClassName)}
              style={{ height: `${Math.max(16, (item.value / max) * 100)}%` }}
            />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-900">{item.value}</p>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function RankingList({ items }: { items: Array<{ label: string; value: number; note: string }> }) {
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">{item.label}</p>
              <p className="mt-1 text-sm text-slate-500">{item.note}</p>
            </div>
            <p className="text-sm font-semibold text-slate-700">{item.value}</p>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-100">
            <div
              className="h-2 rounded-full bg-[linear-gradient(90deg,#0f766e,#14b8a6)]"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
}: {
  columns: Array<TableColumn<T>>;
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
}) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-200/80">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={joinClasses(
                    "px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.22em] text-slate-400",
                    column.className,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((row) => (
              <tr
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={joinClasses(onRowClick ? "cursor-pointer transition hover:bg-cyan-50/50" : "")}
              >
                {columns.map((column) => (
                  <td key={column.key} className={joinClasses("px-4 py-4 align-top text-sm text-slate-600", column.className)}>
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DetailPanel({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: DetailAction[];
  children: ReactNode;
}) {
  return (
    <aside className="rounded-[28px] border border-slate-200/80 bg-slate-950 p-6 text-slate-50 shadow-[0_24px_80px_rgba(15,23,42,0.28)]">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Detail Panel</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h3>
      {subtitle ? <p className="mt-2 text-sm leading-6 text-slate-300">{subtitle}</p> : null}
      {actions?.length ? (
        <div className="mt-5 flex flex-wrap gap-3">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className={joinClasses(
                "rounded-2xl px-4 py-2.5 text-sm font-semibold transition",
                action.tone === "primary"
                  ? "bg-white text-slate-950"
                  : "border border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400 hover:text-white",
              )}
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : null}
      <div className="mt-6 space-y-4">{children}</div>
    </aside>
  );
}

export function MetricLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-4 py-3">
      <span className="text-sm text-slate-300">{label}</span>
      <span className="text-sm font-semibold text-white">{value}</span>
    </div>
  );
}

export function ProgressPill({
  complete,
  total,
}: {
  complete: number;
  total: number;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
      <span>{complete}/{total}</span>
      <span>features done</span>
    </div>
  );
}
