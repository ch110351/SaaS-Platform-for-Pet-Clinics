import type { ReactNode } from "react";

export type CrmPageKey =
  | "dashboard"
  | "appointments"
  | "members"
  | "pets"
  | "activities"
  | "content"
  | "marketing"
  | "reports"
  | "settings";

export type StatusTone = "success" | "warning" | "danger" | "info" | "neutral";

export interface StitchReference {
  page: string;
  key: CrmPageKey;
  screenId: string;
  title: string;
  size: string;
  screenshotUrl: string;
  htmlUrl: string;
}

export interface CrmPageDefinition {
  key: CrmPageKey;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  sections: string[];
  actions: string[];
}

export interface QuickAction {
  id: string;
  label: string;
  description: string;
}

export interface NavNotification {
  id: string;
  title: string;
  detail: string;
}

export interface Member {
  id: string;
  name: string;
  tier: "VIP" | "Gold" | "Standard";
  phone: string;
  email: string;
  pets: number;
  lastVisit: string;
  nextAppointment: string;
  lifetimeValue: number;
  segment: string;
  status: "active" | "follow_up" | "inactive";
  notes: string;
}

export interface Pet {
  id: string;
  name: string;
  species: "Dog" | "Cat" | "Rabbit";
  breed: string;
  ownerId: string;
  age: string;
  weight: string;
  status: "stable" | "attention" | "recovery";
  lastVisit: string;
  nextVaccine: string;
  allergies: string[];
  conditions: string[];
}

export interface Appointment {
  id: string;
  memberId: string;
  petId: string;
  date: string;
  time: string;
  service: string;
  doctor: string;
  room: string;
  status: "checked_in" | "confirmed" | "pending" | "cancelled";
  note: string;
}

export interface HealthRecord {
  id: string;
  petId: string;
  date: string;
  title: string;
  detail: string;
  type: "visit" | "lab" | "vaccine" | "follow_up";
}

export interface Activity {
  id: string;
  title: string;
  type: "Seminar" | "Campaign" | "Open House";
  date: string;
  status: "open" | "draft" | "closed";
  registrations: number;
  attendance: number;
  owner: string;
  summary: string;
}

export interface Announcement {
  id: string;
  title: string;
  channel: "App Banner" | "Announcement" | "Article";
  status: "published" | "scheduled" | "review";
  updatedAt: string;
  audience: string;
  summary: string;
}

export interface Coupon {
  id: string;
  title: string;
  segment: string;
  validity: string;
  status: "running" | "scheduled" | "expired";
  redeemed: number;
  conversion: number;
}

export interface ReviewQueueItem {
  id: string;
  title: string;
  type: string;
  owner: string;
  priority: "high" | "medium" | "low";
  status: "review" | "scheduled" | "published";
}

export interface PushHistoryItem {
  id: string;
  title: string;
  audience: string;
  delivered: number;
  opened: number;
  booked: number;
  sentAt: string;
}

export interface RolePermission {
  id: string;
  role: string;
  summary: string;
  permissions: string[];
  status: "active" | "restricted";
}

export interface FeatureChecklistItem {
  id: string;
  page: CrmPageKey;
  title: string;
  description: string;
  status: "done" | "planned";
}

export interface ReportMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  tone: StatusTone;
}

export interface StaffAccount {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "active" | "invite_sent" | "restricted";
  shift: string;
}

export interface ClinicProfile {
  name: string;
  branch: string;
  phone: string;
  email: string;
  address: string;
}

export interface BusinessHour {
  day: string;
  hours: string;
  status: "open" | "closed" | "limited";
}

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  delta: string;
  tone: StatusTone;
}

export interface TrendPoint {
  label: string;
  value: number;
}

export interface RankingItem {
  label: string;
  value: number;
  note: string;
}

export interface CrmDataBundle {
  quickActions: QuickAction[];
  notifications: NavNotification[];
  members: Member[];
  pets: Pet[];
  appointments: Appointment[];
  healthRecords: HealthRecord[];
  activities: Activity[];
  announcements: Announcement[];
  coupons: Coupon[];
  reviewQueue: ReviewQueueItem[];
  pushHistory: PushHistoryItem[];
  reportMetrics: ReportMetric[];
  dashboardStats: DashboardStat[];
  appointmentTrend: TrendPoint[];
  serviceMix: RankingItem[];
  reportTrend: TrendPoint[];
  memberGrowth: TrendPoint[];
  serviceRanking: RankingItem[];
  staffAccounts: StaffAccount[];
  rolePermissions: RolePermission[];
  clinicProfile: ClinicProfile;
  businessHours: BusinessHour[];
  featureChecklist: FeatureChecklistItem[];
}

export interface DetailAction {
  label: string;
  onClick?: () => void;
  tone?: "primary" | "secondary";
}

export interface TableColumn<T> {
  key: string;
  header: string;
  className?: string;
  render: (row: T) => ReactNode;
}
