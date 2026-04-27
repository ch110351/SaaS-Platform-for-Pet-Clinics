import type { CrmPageDefinition } from "../types";

interface SectionBlueprintProps {
  page: CrmPageDefinition;
}

export function SectionBlueprint({ page }: SectionBlueprintProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.25fr_0.85fr]">
      <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/60">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Page Structure</p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">Key sections to implement</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {page.sections.map((section, index) => (
            <div key={section} className="rounded-3xl bg-slate-50 px-5 py-5 ring-1 ring-slate-200/70">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Section {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 text-base font-semibold text-slate-900">{section}</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Replace this placeholder with a reusable React component informed by the Stitch screenshot and export.
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/60">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Primary Actions</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {page.actions.map((action) => (
              <span
                key={action}
                className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-900 ring-1 ring-cyan-200"
              >
                {action}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/70 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Implementation Notes</p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <li>Keep the shell stable across all 9 pages.</li>
            <li>Promote shared primitives: `PageShell`, `StatCard`, `DataTable`, `FilterBar`, `DetailPanel`.</li>
            <li>Start with layout parity before wiring real data or interactions.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
