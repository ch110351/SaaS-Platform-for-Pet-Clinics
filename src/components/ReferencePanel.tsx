import type { StitchReference } from "../types";

interface ReferencePanelProps {
  reference: StitchReference;
}

export function ReferencePanel({ reference }: ReferencePanelProps) {
  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/60">
      <div className="flex flex-col gap-6 xl:flex-row">
        <div className="xl:w-[22rem] xl:flex-none">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-700">Stitch Reference</p>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">{reference.page}</h3>
          <dl className="mt-5 space-y-3 text-sm text-slate-600">
            <div>
              <dt className="font-medium text-slate-900">Screen ID</dt>
              <dd className="mt-1 break-all">{reference.screenId}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-900">Stitch Title</dt>
              <dd className="mt-1">{reference.title}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-900">Canvas Size</dt>
              <dd className="mt-1">{reference.size}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={reference.screenshotUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white"
            >
              Open Screenshot
            </a>
            <a
              href={reference.htmlUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700"
            >
              Open HTML Export
            </a>
          </div>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50">
          <img
            src={reference.screenshotUrl}
            alt={`${reference.page} Stitch wireframe`}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
