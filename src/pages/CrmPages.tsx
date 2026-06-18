import { useMemo, useState, type ReactNode } from "react";
import type {
  Announcement,
  Appointment,
  CrmDataBundle,
  CrmPageDefinition,
  CrmPageKey,
  Member,
  Pet,
  StaffAccount,
  StatusTone,
  StitchReference,
  TableColumn,
} from "../types";
import {
  ActionButton,
  DataTable,
  DetailPanel,
  EmptyState,
  FilterTabs,
  MetricLine,
  MiniBarChart,
  RankingList,
  SectionCard,
  StatCard,
  StatusBadge,
  ProgressPill,
} from "../components/ui";
import { stitchReferences } from "../data/stitchReferences";

interface CrmPageRendererProps {
  page: CrmPageDefinition;
  data: CrmDataBundle;
  searchValue: string;
  onNavigate: (pageKey: CrmPageKey) => void;
  onToast: (message: string) => void;
}

function statusTone(status: string): StatusTone {
  switch (status) {
    case "checked_in":
    case "published":
    case "running":
    case "open":
    case "active":
    case "stable":
      return "success";
    case "pending":
    case "scheduled":
    case "invite_sent":
    case "attention":
    case "limited":
      return "warning";
    case "cancelled":
    case "inactive":
    case "restricted":
    case "closed":
    case "expired":
    case "recovery":
      return "danger";
    case "confirmed":
    case "review":
    case "follow_up":
      return "info";
    default:
      return "neutral";
  }
}

function PageIntro({
  page,
  actions,
  data,
}: {
  page: CrmPageDefinition;
  actions: ReactNode;
  data: CrmDataBundle;
}) {
  const completedFeatures = data.featureChecklist.filter((item) => item.page === page.key && item.status === "done").length;
  const totalFeatures = data.featureChecklist.filter((item) => item.page === page.key).length;
  const reference = stitchReferences.find((item) => item.key === page.key);

  return (
    <section className="grid gap-6 xl:grid-cols-[1.4fr_0.95fr]">
      <div className="rounded-[32px] bg-[linear-gradient(135deg,rgba(15,118,110,0.98),rgba(14,116,144,0.94))] px-6 py-7 text-white shadow-[0_30px_80px_rgba(8,47,73,0.22)]">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-100/80">{page.eyebrow}</p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight">{page.title}</h3>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-cyan-50/88">
          Designed from the Stitch references, tuned into a consistent product UI, and wired to local mock data for demo walkthroughs.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <ProgressPill complete={completedFeatures} total={Math.max(totalFeatures, 1)} />
          {reference ? (
            <a
              href={reference.screenshotUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-white/10"
            >
              Open Stitch Screenshot
            </a>
          ) : null}
        </div>
      </div>
      <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">Primary Actions</p>
        <div className="mt-4 flex flex-wrap gap-3">{actions}</div>
        <div className="mt-5 grid gap-3 text-sm text-slate-500">
          {page.sections.map((section) => (
            <div key={section} className="rounded-2xl bg-slate-50 px-4 py-3">
              {section}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureChecklistCard({
  page,
  data,
}: {
  page: CrmPageDefinition;
  data: CrmDataBundle;
}) {
  const items = data.featureChecklist.filter((item) => item.page === page.key);
  const reference = stitchReferences.find((item) => item.key === page.key);

  return (
    <SectionCard
      title="Feature checklist validation"
      eyebrow="Implementation Coverage"
      description="Every item below is tied to the CRM feature list and currently rendered with mock data."
    >
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <StatusBadge tone={item.status === "done" ? "success" : "warning"}>{item.status}</StatusBadge>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-white p-4">
          <p className="text-sm font-semibold text-slate-900">Wireframe reference</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Use the Stitch screenshot and HTML export as layout references while we replace demo sections with production-ready components.
          </p>
          {reference ? (
            <div className="mt-4 space-y-3">
              <MetricLine label="Screen ID" value={reference.screenId} />
              <MetricLine label="Canvas" value={reference.size} />
              <div className="flex flex-wrap gap-3">
                <ActionButton onClick={() => window.open(reference.screenshotUrl, "_blank")}>Screenshot</ActionButton>
                <ActionButton onClick={() => window.open(reference.htmlUrl, "_blank")}>HTML Export</ActionButton>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </SectionCard>
  );
}

function DashboardPage({ page, data, onNavigate, onToast }: CrmPageRendererProps) {
  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Appointment draft opened.")}>
              Add appointment
            </ActionButton>
            <ActionButton onClick={() => onNavigate("reports")}>View reports</ActionButton>
            <ActionButton onClick={() => onNavigate("activities")}>Open campaign board</ActionButton>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
        {data.dashboardStats.map((item) => (
          <StatCard key={item.id} label={item.label} value={item.value} delta={item.delta} tone={item.tone} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
        <SectionCard title="Appointment trend" eyebrow="This Week" description="Daily appointment volume used by reception and staffing leads.">
          <MiniBarChart data={data.appointmentTrend} />
        </SectionCard>
        <SectionCard title="Service mix" eyebrow="Operational Focus" description="Quick read on which services are shaping today's workload.">
          <RankingList items={data.serviceMix} />
        </SectionCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.9fr]">
        <SectionCard
          title="Today's appointments"
          eyebrow="Front Desk Queue"
          description="Click a row to jump into member or pet workflow from the dashboard."
          action={<ActionButton onClick={() => onNavigate("appointments")}>Open schedule</ActionButton>}
        >
          <DataTable
            columns={[
              {
                key: "time",
                header: "Time",
                render: (row: Appointment) => <span className="font-semibold text-slate-900">{row.time}</span>,
              },
              {
                key: "service",
                header: "Service",
                render: (row: Appointment) => (
                  <div>
                    <p className="font-semibold text-slate-900">{row.service}</p>
                    <p className="mt-1 text-xs text-slate-500">{row.doctor}</p>
                  </div>
                ),
              },
              {
                key: "status",
                header: "Status",
                render: (row: Appointment) => <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>,
              },
            ]}
            rows={data.appointments.filter((item) => item.date === "2026-04-24")}
            rowKey={(row) => row.id}
            onRowClick={() => onNavigate("appointments")}
          />
        </SectionCard>
        <DetailPanel
          title="Demo walkthrough"
          subtitle="Use this path during product demos to show the system end-to-end."
          actions={[
            { label: "Go to members", onClick: () => onNavigate("members"), tone: "primary" },
            { label: "Open pets", onClick: () => onNavigate("pets") },
          ]}
        >
          <MetricLine label="1. Review today's clinic load" value="Dashboard" />
          <MetricLine label="2. Open a member profile" value="Members" />
          <MetricLine label="3. Inspect a health timeline" value="Pets" />
          <MetricLine label="4. Close with business analytics" value="Reports" />
        </DetailPanel>
      </section>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function AppointmentsPage({ page, data, onToast }: CrmPageRendererProps) {
  const [activeStatus, setActiveStatus] = useState("All");
  const [selectedId, setSelectedId] = useState(data.appointments[0]?.id ?? "");
  const statuses = ["All", "checked_in", "confirmed", "pending", "cancelled"];
  const filtered = data.appointments.filter((item) => activeStatus === "All" || item.status === activeStatus);
  const selected = filtered.find((item) => item.id === selectedId) ?? filtered[0];

  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("New appointment form opened.")}>
              Add appointment
            </ActionButton>
            <ActionButton onClick={() => onToast("Same-day capacity refreshed.")}>Refresh queue</ActionButton>
          </>
        }
      />

      <SectionCard title="Schedule controls" eyebrow="Today" description="Switch the view by appointment status to simulate front desk operations.">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <FilterTabs items={statuses} active={activeStatus} onChange={setActiveStatus} />
          <div className="flex flex-wrap gap-3">
            <ActionButton onClick={() => onToast("Capacity plan exported.")}>Export queue</ActionButton>
            <ActionButton tone="primary" onClick={() => onToast("Walk-in booking draft opened.")}>
              Check in patient
            </ActionButton>
          </div>
        </div>
      </SectionCard>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
        <SectionCard title="Appointment board" eyebrow="Operational Table" description="Dense, action-first view for reception and doctor coordination.">
          <DataTable
            columns={[
              { key: "time", header: "Time", render: (row: Appointment) => <span className="font-semibold text-slate-900">{row.time}</span> },
              { key: "service", header: "Service", render: (row: Appointment) => row.service },
              { key: "doctor", header: "Doctor", render: (row: Appointment) => row.doctor },
              { key: "room", header: "Room", render: (row: Appointment) => row.room },
              {
                key: "status",
                header: "Status",
                render: (row: Appointment) => <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>,
              },
            ]}
            rows={filtered}
            rowKey={(row) => row.id}
            onRowClick={(row) => setSelectedId(row.id)}
          />
        </SectionCard>
        {selected ? (
          <DetailPanel
            title={`${selected.time} ${selected.service}`}
            subtitle={selected.note}
            actions={[
              { label: "Reschedule", onClick: () => onToast("Reschedule drawer opened.") },
              { label: "Cancel", onClick: () => onToast("Cancellation reason captured."), tone: "primary" },
            ]}
          >
            <MetricLine label="Doctor" value={selected.doctor} />
            <MetricLine label="Room" value={selected.room} />
            <MetricLine label="Status" value={selected.status} />
            <MetricLine label="Date" value={selected.date} />
          </DetailPanel>
        ) : (
          <EmptyState title="No appointments in this tab" description="Switch the status filter to inspect another operational slice." />
        )}
      </section>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function MembersPage({ page, data, searchValue, onNavigate, onToast }: CrmPageRendererProps) {
  const [selectedId, setSelectedId] = useState(data.members[0]?.id ?? "");
  const [activeSegment, setActiveSegment] = useState("All");
  const segments = ["All", ...new Set(data.members.map((member) => member.segment))];
  const query = searchValue.trim().toLowerCase();
  const rows = data.members.filter((member) => {
    const matchQuery =
      !query ||
      member.name.toLowerCase().includes(query) ||
      member.phone.includes(query) ||
      member.email.toLowerCase().includes(query);
    const matchSegment = activeSegment === "All" || member.segment === activeSegment;
    return matchQuery && matchSegment;
  });
  const selected = rows.find((member) => member.id === selectedId) ?? rows[0];
  const linkedPets = data.pets.filter((pet) => pet.ownerId === selected?.id);

  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Member creation form opened.")}>
              Add member
            </ActionButton>
            <ActionButton onClick={() => onToast("Follow-up call list exported.")}>Call list</ActionButton>
          </>
        }
      />

      <SectionCard title="Member filters" eyebrow="Relationship CRM" description="Search-heavy workflow with segmenting and linked pet context.">
        <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-500">
            Global search is controlled from the top header. Try member names like <span className="font-semibold text-slate-900">Olivia</span> or
            pet names like <span className="font-semibold text-slate-900">Mochi</span>.
          </div>
          <FilterTabs items={segments} active={activeSegment} onChange={setActiveSegment} />
        </div>
      </SectionCard>

      <section className="grid gap-6 xl:grid-cols-[1.28fr_0.92fr]">
        <SectionCard title="Member directory" eyebrow="Owners" description="Click any owner to reveal the drawer with pets and visit context.">
          <DataTable
            columns={[
              {
                key: "name",
                header: "Member",
                render: (row: Member) => (
                  <div>
                    <p className="font-semibold text-slate-900">{row.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{row.email}</p>
                  </div>
                ),
              },
              { key: "tier", header: "Tier", render: (row: Member) => <StatusBadge tone={statusTone(row.status)}>{row.tier}</StatusBadge> },
              { key: "pets", header: "Pets", render: (row: Member) => row.pets },
              { key: "next", header: "Next Appointment", render: (row: Member) => row.nextAppointment },
            ]}
            rows={rows}
            rowKey={(row) => row.id}
            onRowClick={(row) => setSelectedId(row.id)}
          />
        </SectionCard>

        {selected ? (
          <DetailPanel
            title={selected.name}
            subtitle={selected.notes}
            actions={[
              { label: "Create appointment", onClick: () => onToast(`Appointment draft opened for ${selected.name}.`), tone: "primary" },
              { label: "Open pet profile", onClick: () => onNavigate("pets") },
            ]}
          >
            <MetricLine label="Phone" value={selected.phone} />
            <MetricLine label="Segment" value={selected.segment} />
            <MetricLine label="Lifetime value" value={`NT$ ${selected.lifetimeValue.toLocaleString()}`} />
            <div className="rounded-[22px] bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">Linked pets</p>
              <div className="mt-3 space-y-3">
                {linkedPets.map((pet) => (
                  <button
                    key={pet.id}
                    type="button"
                    onClick={() => onNavigate("pets")}
                    className="w-full rounded-2xl bg-slate-900/60 px-4 py-3 text-left transition hover:bg-slate-900"
                  >
                    <p className="font-semibold">{pet.name}</p>
                    <p className="mt-1 text-sm text-slate-300">{pet.species} - {pet.breed}</p>
                  </button>
                ))}
              </div>
            </div>
          </DetailPanel>
        ) : (
          <EmptyState title="No member matched the current filter" description="Adjust the search or segment to keep the demo moving." />
        )}
      </section>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function PetsPage({ page, data, searchValue, onNavigate, onToast }: CrmPageRendererProps) {
  const [selectedId, setSelectedId] = useState(data.pets[0]?.id ?? "");
  const query = searchValue.trim().toLowerCase();
  const rows = data.pets.filter((pet) => !query || pet.name.toLowerCase().includes(query) || pet.breed.toLowerCase().includes(query));
  const selected = rows.find((pet) => pet.id === selectedId) ?? rows[0];
  const owner = data.members.find((member) => member.id === selected?.ownerId);
  const history = data.healthRecords.filter((record) => record.petId === selected?.id);

  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Medical note composer opened.")}>
              Add medical note
            </ActionButton>
            <ActionButton onClick={() => onNavigate("members")}>Open owner profile</ActionButton>
          </>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <SectionCard title="Pet roster" eyebrow="Patients" description="Stitch used Patients, but the product keeps the CRM term Pets consistently.">
          <DataTable
            columns={[
              {
                key: "pet",
                header: "Pet",
                render: (row: Pet) => (
                  <div>
                    <p className="font-semibold text-slate-900">{row.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{row.species} - {row.breed}</p>
                  </div>
                ),
              },
              { key: "age", header: "Age", render: (row: Pet) => row.age },
              { key: "status", header: "Status", render: (row: Pet) => <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge> },
            ]}
            rows={rows}
            rowKey={(row) => row.id}
            onRowClick={(row) => setSelectedId(row.id)}
          />
        </SectionCard>

        {selected ? (
          <SectionCard title={`${selected.name} profile`} eyebrow="Pet Summary" description="Owner details, allergies, and next vaccine timing stay visible.">
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <StatCard label="Weight" value={selected.weight} delta={selected.status} tone={statusTone(selected.status)} />
                <StatCard label="Next vaccine" value={selected.nextVaccine} delta="Scheduled" tone="info" />
              </div>
              <div className="rounded-[22px] bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Owner</p>
                <p className="mt-2 text-sm text-slate-600">{owner?.name}</p>
                <p className="mt-1 text-sm text-slate-500">{owner?.phone}</p>
              </div>
              <div className="rounded-[22px] bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Allergies</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(selected.allergies.length ? selected.allergies : ["No known allergies"]).map((item) => (
                    <StatusBadge key={item} tone="warning">
                      {item}
                    </StatusBadge>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>
        ) : null}

        {selected ? (
          <DetailPanel
            title="Health timeline"
            subtitle="A compact clinical timeline for demos and master-detail flows."
            actions={[{ label: "View reports", onClick: () => onNavigate("reports"), tone: "primary" }]}
          >
            {history.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white/5 px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{item.title}</p>
                  <StatusBadge tone={statusTone(item.type)}>{item.type}</StatusBadge>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.detail}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">{item.date}</p>
              </div>
            ))}
          </DetailPanel>
        ) : null}
      </section>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function ActivitiesPage({ page, data, onToast }: CrmPageRendererProps) {
  const [selectedId, setSelectedId] = useState(data.activities[0]?.id ?? "");
  const selected = data.activities.find((activity) => activity.id === selectedId) ?? data.activities[0];

  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Activity creation flow opened.")}>
              Create activity
            </ActionButton>
            <ActionButton onClick={() => onToast("Registration list exported.")}>Export registrations</ActionButton>
          </>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.9fr]">
        <SectionCard title="Activity board" eyebrow="Growth Ops" description="Cards are easier for campaign storytelling and event review.">
          <div className="grid gap-4">
            {data.activities.map((activity) => (
              <button
                key={activity.id}
                type="button"
                onClick={() => setSelectedId(activity.id)}
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 text-left transition hover:border-cyan-200 hover:bg-cyan-50/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{activity.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{activity.summary}</p>
                  </div>
                  <StatusBadge tone={statusTone(activity.status)}>{activity.status}</StatusBadge>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">Type: {activity.type}</div>
                  <div className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">Registrations: {activity.registrations}</div>
                  <div className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">Owner: {activity.owner}</div>
                </div>
              </button>
            ))}
          </div>
        </SectionCard>

        {selected ? (
          <DetailPanel
            title={selected.title}
            subtitle={selected.summary}
            actions={[
              { label: "Edit activity", onClick: () => onToast("Activity editor opened."), tone: "primary" },
              { label: "Close registrations", onClick: () => onToast("Registration state updated.") },
            ]}
          >
            <MetricLine label="Date" value={selected.date} />
            <MetricLine label="Status" value={selected.status} />
            <MetricLine label="Registrations" value={String(selected.registrations)} />
            <MetricLine label="Attendance" value={String(selected.attendance)} />
          </DetailPanel>
        ) : null}
      </section>

      <SectionCard
        title="Registration and feedback summary"
        eyebrow="Operational Follow-through"
        description="Extra structure from the Stitch prompt for sign-ups, attendance, and feedback review."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Registrations" value={String(selected?.registrations ?? 0)} delta="Live count" tone="info" />
          <StatCard label="Attendance" value={String(selected?.attendance ?? 0)} delta="Completed event" tone="success" />
          <StatCard label="Feedback score" value="4.7 / 5" delta="Mock summary" tone="warning" />
        </div>
      </SectionCard>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function ContentPage({ page, data, onToast }: CrmPageRendererProps) {
  const [activeChannel, setActiveChannel] = useState("All");
  const channels = ["All", "Announcement", "App Banner", "Article"];
  const rows = data.announcements.filter((item) => activeChannel === "All" || item.channel === activeChannel);

  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Announcement composer opened.")}>
              Create announcement
            </ActionButton>
            <ActionButton onClick={() => onToast("Editorial review queue opened.")}>Review queue</ActionButton>
          </>
        }
      />

      <SectionCard title="Content channels" eyebrow="Editorial Workflow" description="Tab through channel types to preview the mock moderation and publishing layout.">
        <FilterTabs items={channels} active={activeChannel} onChange={setActiveChannel} />
      </SectionCard>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.95fr]">
        <SectionCard title="Publishing queue" eyebrow="Content Library" description="Editorial management patterns for banners, announcements, and knowledge content.">
          <div className="grid gap-4">
            {rows.map((item: Announcement) => (
              <div key={item.id} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.summary}</p>
                  </div>
                  <StatusBadge tone={statusTone(item.status)}>{item.status}</StatusBadge>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                  <span className="rounded-full bg-white px-3 py-2">{item.channel}</span>
                  <span className="rounded-full bg-white px-3 py-2">{item.audience}</span>
                  <span className="rounded-full bg-white px-3 py-2">Updated {item.updatedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Preview and moderation" eyebrow="Mock Review" description="This area stands in for preview, comments, and scheduling details.">
          <div className="space-y-4">
            <div className="rounded-[26px] bg-[linear-gradient(135deg,#fef3c7,#fde68a)] p-6">
              <p className="text-sm font-semibold text-slate-900">Banner Preview</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Spring dental package is almost ready</p>
              <p className="mt-3 text-sm leading-6 text-slate-700">Use this mock preview block to demonstrate campaign messaging and CTA placement.</p>
            </div>
            <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Moderation notes</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">Medical review pending for article accuracy. Banner can go live after CTA copy approval.</p>
              <div className="mt-4 flex gap-3">
                <ActionButton onClick={() => onToast("Draft moved to scheduled state.")}>Schedule</ActionButton>
                <ActionButton tone="primary" onClick={() => onToast("Preview shared with approver.")}>
                  Share preview
                </ActionButton>
              </div>
            </div>
          </div>
        </SectionCard>
      </section>

      <SectionCard
        title="Community review queue"
        eyebrow="Moderation"
        description="Feature checklist coverage for editorial review and community moderation."
      >
        <DataTable
          columns={[
            { key: "title", header: "Title", render: (row) => row.title },
            { key: "type", header: "Type", render: (row) => row.type },
            { key: "owner", header: "Owner", render: (row) => row.owner },
            { key: "priority", header: "Priority", render: (row) => <StatusBadge tone={statusTone(row.priority)}>{row.priority}</StatusBadge> },
            { key: "status", header: "Status", render: (row) => <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge> },
          ]}
          rows={data.reviewQueue}
          rowKey={(row) => row.id}
        />
      </SectionCard>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function MarketingPage({ page, data, onToast }: CrmPageRendererProps) {
  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Coupon creation form opened.")}>
              Create coupon
            </ActionButton>
            <ActionButton onClick={() => onToast("Push audience preview refreshed.")}>Target segment</ActionButton>
          </>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1.22fr_0.92fr]">
        <SectionCard title="Coupon management" eyebrow="Retention Engine" description="Frontline marketing tools with segments, conversion, and status visibility.">
          <DataTable
            columns={[
              {
                key: "title",
                header: "Coupon",
                render: (row) => (
                  <div>
                    <p className="font-semibold text-slate-900">{row.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{row.segment}</p>
                  </div>
                ),
              },
              { key: "validity", header: "Validity", render: (row) => row.validity },
              {
                key: "status",
                header: "Status",
                render: (row) => <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge>,
              },
              { key: "conversion", header: "Conversion", render: (row) => `${row.conversion}%` },
            ]}
            rows={data.coupons}
            rowKey={(row) => row.id}
          />
        </SectionCard>
        <SectionCard title="Segment playbook" eyebrow="Audience View" description="Simple placeholders for point campaigns and push targeting.">
          <RankingList
            items={[
              { label: "Lapsed Owners", value: 88, note: "High comeback potential with dental offers." },
              { label: "Preventive Care Loyalists", value: 71, note: "Good upsell fit for annual wellness bundles." },
              { label: "Multi-pet Households", value: 63, note: "Bundle campaigns drive higher basket value." },
            ]}
          />
          <div className="mt-6 rounded-[24px] bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-900">Push history</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">Last send: Vaccine reminder wave to 184 members with 34 same-week bookings.</p>
          </div>
        </SectionCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.92fr_1.22fr]">
        <SectionCard title="Point campaign mock" eyebrow="Loyalty Layer" description="Placeholder block for reward mechanics and retention experiments.">
          <div className="rounded-[24px] bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-900">Spring care points booster</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Members earn 2x points on wellness exams and vaccine bundles through the end of the month.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <StatCard label="Eligible members" value="642" delta="Auto segment" tone="info" />
              <StatCard label="Projected uplift" value="+11%" delta="Mock estimate" tone="success" />
            </div>
          </div>
        </SectionCard>
        <SectionCard title="Push notification history" eyebrow="Mock Delivery Log" description="Matches the Stitch marketing prompt and helps demo campaign follow-through.">
          <DataTable
            columns={[
              { key: "title", header: "Campaign", render: (row) => row.title },
              { key: "audience", header: "Audience", render: (row) => row.audience },
              { key: "opened", header: "Opened", render: (row) => `${row.opened}` },
              { key: "booked", header: "Booked", render: (row) => `${row.booked}` },
              { key: "sentAt", header: "Sent At", render: (row) => row.sentAt },
            ]}
            rows={data.pushHistory}
            rowKey={(row) => row.id}
          />
        </SectionCard>
      </section>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function ReportsPage({ page, data, onToast }: CrmPageRendererProps) {
  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Report export started.")}>
              Export report
            </ActionButton>
            <ActionButton onClick={() => onToast("Date range switched to last 90 days.")}>Last 90 days</ActionButton>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
        {data.reportMetrics.map((item) => (
          <StatCard key={item.id} label={item.label} value={item.value} delta={item.delta} tone={item.tone} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.95fr]">
        <SectionCard title="Revenue trend" eyebrow="Business Health" description="High-level monthly performance snapshot for clinic owners.">
          <MiniBarChart data={data.reportTrend} colorClassName="bg-emerald-500" />
        </SectionCard>
        <SectionCard title="New member growth" eyebrow="Acquisition" description="Simple acquisition pulse paired with member and campaign reporting.">
          <MiniBarChart data={data.memberGrowth} colorClassName="bg-amber-400" />
        </SectionCard>
      </section>

      <SectionCard title="Service ranking" eyebrow="Top Movers" description="Most relevant services to feature in reviews with management or investors.">
        <RankingList items={data.serviceRanking} />
      </SectionCard>

      <section className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Activity conversion" eyebrow="Campaign ROI" description="Low-fidelity analytics block for event-to-booking conversion.">
          <MiniBarChart
            data={[
              { label: "Seminar", value: 42 },
              { label: "Dental", value: 28 },
              { label: "Open House", value: 18 },
              { label: "Reminder", value: 34 },
            ]}
            colorClassName="bg-violet-500"
          />
        </SectionCard>
        <SectionCard title="Health record usage" eyebrow="Clinical Adoption" description="Usage proxy for timeline and documentation flows.">
          <MiniBarChart
            data={[
              { label: "Notes", value: 65 },
              { label: "Labs", value: 24 },
              { label: "Vaccines", value: 51 },
              { label: "Calls", value: 19 },
            ]}
            colorClassName="bg-sky-500"
          />
        </SectionCard>
      </section>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

function SettingsPage({ page, data, onToast }: CrmPageRendererProps) {
  const staffColumns: Array<TableColumn<StaffAccount>> = [
    {
      key: "staff",
      header: "Staff",
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.name}</p>
          <p className="mt-1 text-xs text-slate-500">{row.department}</p>
        </div>
      ),
    },
    { key: "role", header: "Role", render: (row) => row.role },
    { key: "shift", header: "Shift", render: (row) => row.shift },
    { key: "status", header: "Status", render: (row) => <StatusBadge tone={statusTone(row.status)}>{row.status}</StatusBadge> },
  ];

  return (
    <div className="space-y-6">
      <PageIntro
        page={page}
        data={data}
        actions={
          <>
            <ActionButton tone="primary" onClick={() => onToast("Clinic profile edit mode opened.")}>
              Edit clinic profile
            </ActionButton>
            <ActionButton onClick={() => onToast("Staff invitation drafted.")}>Invite staff</ActionButton>
          </>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.25fr]">
        <SectionCard title="Clinic profile" eyebrow="Branch Configuration" description="A settings area grounded in operational admin work rather than abstract placeholders.">
          <div className="space-y-3">
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">Clinic: {data.clinicProfile.name}</div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">Branch: {data.clinicProfile.branch}</div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">Phone: {data.clinicProfile.phone}</div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">Email: {data.clinicProfile.email}</div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">Address: {data.clinicProfile.address}</div>
          </div>
        </SectionCard>

        <SectionCard title="Business hours" eyebrow="Weekly Schedule" description="Hours table, status badges, and room for future holiday exceptions.">
          <div className="grid gap-3 sm:grid-cols-2">
            {data.businessHours.map((item) => (
              <div key={item.day} className="rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{item.day}</p>
                  <StatusBadge tone={statusTone(item.status)}>{item.status}</StatusBadge>
                </div>
                <p className="mt-2 text-sm text-slate-500">{item.hours}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      <SectionCard title="Staff accounts and permissions" eyebrow="Admin Control" description="Supports the demo story for staffing, role access, and future tenant controls.">
        <DataTable columns={staffColumns} rows={data.staffAccounts} rowKey={(row) => row.id} />
      </SectionCard>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard title="Role permissions" eyebrow="Access Matrix" description="Maps core product areas to staff roles for a realistic admin demo.">
          <div className="space-y-4">
            {data.rolePermissions.map((item) => (
              <div key={item.id} className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.role}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.summary}</p>
                  </div>
                  <StatusBadge tone={statusTone(item.status)}>{item.status}</StatusBadge>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.permissions.map((permission) => (
                    <StatusBadge key={permission} tone="neutral">
                      {permission}
                    </StatusBadge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Future sections" eyebrow="Tenant Roadmap" description="Explicit placeholders from the CRM settings prompt for future expansion.">
          <div className="space-y-4">
            <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Branch settings</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">Reserved for multi-branch profile setup, hours inheritance, and local staff routing.</p>
            </div>
            <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">SaaS tenant settings</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">Reserved for billing, feature toggles, data retention, and cross-branch governance.</p>
            </div>
          </div>
        </SectionCard>
      </section>

      <FeatureChecklistCard page={page} data={data} />
    </div>
  );
}

export function CrmPageRenderer(props: CrmPageRendererProps) {
  switch (props.page.key) {
    case "dashboard":
      return <DashboardPage {...props} />;
    case "appointments":
      return <AppointmentsPage {...props} />;
    case "members":
      return <MembersPage {...props} />;
    case "pets":
      return <PetsPage {...props} />;
    case "activities":
      return <ActivitiesPage {...props} />;
    case "content":
      return <ContentPage {...props} />;
    case "marketing":
      return <MarketingPage {...props} />;
    case "reports":
      return <ReportsPage {...props} />;
    case "settings":
      return <SettingsPage {...props} />;
    default:
      return null;
  }
}

export function useGlobalSearch(data: CrmDataBundle, searchValue: string) {
  return useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (!query) {
      return [];
    }

    const petMatches = data.pets
      .filter((pet) => pet.name.toLowerCase().includes(query))
      .map((pet) => ({ id: pet.id, label: `${pet.name} - Pet`, page: "pets" as CrmPageKey }));
    const memberMatches = data.members
      .filter((member) => member.name.toLowerCase().includes(query))
      .map((member) => ({ id: member.id, label: `${member.name} - Member`, page: "members" as CrmPageKey }));
    const appointmentMatches = data.appointments
      .filter((appointment) => appointment.service.toLowerCase().includes(query))
      .map((appointment) => ({ id: appointment.id, label: `${appointment.service} - Appointment`, page: "appointments" as CrmPageKey }));

    return [...memberMatches, ...petMatches, ...appointmentMatches].slice(0, 6);
  }, [data, searchValue]);
}
