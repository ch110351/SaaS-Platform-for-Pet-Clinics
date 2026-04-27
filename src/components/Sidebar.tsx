import type { CrmPageDefinition, CrmPageKey, NavNotification } from "../types";

interface SidebarProps {
  items: CrmPageDefinition[];
  activeKey: CrmPageKey;
  notifications: NavNotification[];
  onSelect: (key: CrmPageKey) => void;
}

export function Sidebar({ items, activeKey, notifications, onSelect }: SidebarProps) {
  return (
    <aside className="flex w-full max-w-[300px] flex-col border-r border-white/60 bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.88))] px-5 py-6 text-slate-100">
      <div>
        <div className="inline-flex rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200 ring-1 ring-cyan-300/20">
          PetCare CRM
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Clinic Command Center</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          A polished demo workspace for clinic operations, owner relationships, campaigns, and reporting.
        </p>
      </div>

      <nav className="mt-8 space-y-2">
        {items.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelect(item.key)}
              className={[
                "w-full rounded-[22px] px-4 py-3 text-left transition",
                isActive
                  ? "bg-white text-slate-950 shadow-lg shadow-slate-950/10"
                  : "text-slate-300 hover:bg-white/8 hover:text-white",
              ].join(" ")}
            >
              <p className={["text-[11px] font-semibold uppercase tracking-[0.22em]", isActive ? "text-cyan-700" : "text-slate-500"].join(" ")}>
                {item.eyebrow}
              </p>
              <p className="mt-1 text-sm font-semibold">{item.label}</p>
              <p className={["mt-1 line-clamp-2 text-xs leading-5", isActive ? "text-slate-500" : "text-slate-400"].join(" ")}>
                {item.title}
              </p>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 rounded-[26px] border border-white/10 bg-white/6 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Clinic Snapshot</p>
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Plan</span>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/20">
              Demo Showcase
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Tenant</span>
            <span className="font-medium text-slate-100">Taipei Main Branch</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Sync</span>
            <span className="font-medium text-slate-100">Mock Data</span>
          </div>
        </div>
      </div>

      <div className="mt-auto rounded-[26px] border border-cyan-300/10 bg-cyan-400/10 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">Attention Queue</p>
        <div className="mt-4 space-y-3">
          {notifications.map((item) => (
            <div key={item.id} className="rounded-2xl bg-slate-950/30 px-4 py-3">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
        >
          Logout (Mock)
        </button>
      </div>
    </aside>
  );
}
