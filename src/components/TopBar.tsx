import type { CrmPageDefinition, QuickAction } from "../types";
import { ActionButton, SearchInput } from "./ui";

interface TopBarProps {
  page: CrmPageDefinition;
  quickActions: QuickAction[];
  searchValue: string;
  onSearchChange: (value: string) => void;
  onQuickAction: (label: string) => void;
}

export function TopBar({ page, quickActions, searchValue, onSearchChange, onQuickAction }: TopBarProps) {
  return (
    <header className="border-b border-white/60 bg-white/70 px-6 py-5 backdrop-blur-xl">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-700">{page.eyebrow}</p>
          <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">{page.label}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">{page.description}</p>
            </div>
            <div className="inline-flex rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Demo flow ready
            </div>
          </div>
        </div>

        <div className="flex w-full max-w-3xl flex-col gap-3">
          <SearchInput value={searchValue} onChange={onSearchChange} placeholder="Search members, pets, campaigns, or reports" />
          <div className="flex flex-wrap gap-3">
            <ActionButton onClick={() => onQuickAction("Notifications")}>Notifications</ActionButton>
            {quickActions.map((action, index) => (
              <ActionButton
                key={action.id}
                tone={index === 0 ? "primary" : "secondary"}
                onClick={() => onQuickAction(action.label)}
              >
                {action.label}
              </ActionButton>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
