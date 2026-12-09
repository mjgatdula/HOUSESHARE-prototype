import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BarChart2,
  Bell,
  BellRing,
  Building2,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock,
  CreditCard,
  Droplets,
  Eye,
  EyeOff,
  FilePlus,
  HandCoins,
  Home,
  IdCard,
  ImagePlus,
  LayoutDashboard,
  LifeBuoy,
  Mail,
  MessageCircle,
  Moon,
  Receipt,
  Settings,
  Shield,
  ShoppingBasket,
  Sparkles,
  Sun,
  Upload,
  Users,
  Wifi,
  XCircle,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import bdoLogo from "../../assets/icons/payment-logos/bdo.svg";
import bpiLogo from "../../assets/icons/payment-logos/bpi.svg";
import gcashLogo from "../../assets/icons/payment-logos/gcash.svg";
import gotymeLogo from "../../assets/icons/payment-logos/gotyme.svg";
import landbankLogo from "../../assets/icons/payment-logos/landbank.svg";
import mayaLogo from "../../assets/icons/payment-logos/maya.svg";
import metrobankLogo from "../../assets/icons/payment-logos/metrobank.svg";
import paypalLogo from "../../assets/icons/payment-logos/paypal.svg";
import pnbLogo from "../../assets/icons/payment-logos/pnb.svg";
import unionbankLogo from "../../assets/icons/payment-logos/unionbank.svg";



export const getExpenseShare = (
  expense: ExpenseRecord,
  memberId: number,
  shareMap?: Record<number, number>,
) => Math.round((shareMap?.[memberId] ?? expense.myShare ?? 0) * 100) / 100;


// ── Types ──────────────────────────────────────────────────────────────────
export type Screen =
  | "welcome"
  | "login"
  | "register"
  | "dashboard"
  | "expenses"
  | "expense-detail"
  | "add-expense"
  | "payments"
  | "make-payment"
  | "link-account"
  | "payment-submitted"
  | "household"
  | "household-settings"
  | "member-detail"
  | "notifications"
  | "profile"
  | "security"
  | "notif-prefs"
  | "privacy"
  | "support-ticket"
  | "reports"
  | "away-days"
  | "verify-payments";


// ── Color tokens ───────────────────────────────────────────────────────────
export const C = {
  bg: "#F4F7F8",
  card: "#FFFFFF",
  primary: "#28786B",
  primaryDeep: "#123C36",
  primaryLight: "#E4F2EC",
  accent: "#E8894F",
  accentLight: "#FFF0E4",
  text: "#17231F",
  muted: "#64746D",
  border: "#DDE7E5",
  paid: "#257A54",
  paidBg: "#E4F3EA",
  pending: "#B36A1C",
  pendingBg: "#FFF3D9",
  unpaid: "#BE4D42",
  unpaidBg: "#FCEAE6",
  overdue: "#8F242B",
  overdueBg: "#F8E6E8",
  rejected: "#69716E",
  rejectedBg: "#EEF1EE",
  sidebar: "#10251F",
  sidebarText: "#F8FFF9",
  shadow: "0 4px 16px rgba(18, 60, 54, 0.04)",
};


export const LIGHT_COLORS = { ...C };

export const DARK_COLORS = {
  ...C,
  bg: "#071C1B",
  card: "#102B29",
  primary: "#5CC7B2",
  primaryDeep: "#07110F",
  primaryLight: "#1D3A33",
  accent: "#F0A164",
  accentLight: "#3A2A1F",
  text: "#F3FBF7",
  muted: "#9DB0A8",
  border: "#2A3C35",
  paid: "#75DCAB",
  pending: "#F2C66D",
  unpaid: "#FF9690",
  overdue: "#F9A1B6",
  rejected: "#B0C3BD",
  paidBg: "#173529",
  pendingBg: "#3B2C15",
  unpaidBg: "#3B201D",
  overdueBg: "#3B1E23",
  rejectedBg: "#25302C",
  sidebar: "#07110F",
  sidebarText: "#F3FBF7",
  shadow: "0 16px 38px rgba(0, 0, 0, 0.24)",
};


export const HIGGSFIELD_HERO_IMAGE =
  "https://d8j0ntlcm91z4.cloudfront.net/user_3JzVhZ42xt3xbIXbZZKbDylD838/hf_20260929_073231_c90b4166-6628-4db5-b899-929262e917f8.png";


// ── Shared helpers ─────────────────────────────────────────────────────────
export const peso = (n: number) =>
  "₱" +
  n.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });


export type StatusKey =
  | "Paid"
  | "Pending Verification"
  | "Unpaid"
  | "Overdue"
  | "Rejected";


export const STATUS_MAP: Record<
  StatusKey,
  { bg: string; color: string; dot: string; Icon: typeof CheckCircle2 }
> = {
  Paid: { bg: C.paidBg, color: C.paid, dot: "#3D9B6B", Icon: CheckCircle2 },
  "Pending Verification": {
    bg: C.pendingBg,
    color: C.pending,
    dot: "#C97D1A",
    Icon: Clock,
  },
  Unpaid: {
    bg: C.unpaidBg,
    color: C.unpaid,
    dot: "#C94C4C",
    Icon: AlertCircle,
  },
  Overdue: {
    bg: C.overdueBg,
    color: C.overdue,
    dot: "#9B2121",
    Icon: BellRing,
  },
  Rejected: {
    bg: C.rejectedBg,
    color: C.rejected,
    dot: "#6B6B6B",
    Icon: XCircle,
  },
};


// ── Sample Data ────────────────────────────────────────────────────────────
// Each member's total share = ₱7,280 (Rent 5000 + Elec 1215 + Water 460 + Internet 375 + Supplies 230)
// Per-member payment story (static for non-Alex members):
//   Alex  — tenant account. Paid: Internet ₱375. Pending: Water ₱460. Owes: Rent+Elec+Supplies = ₱6,445
//   Jamie — main tenant/manager account. Paid: Rent ₱5,000 + Internet ₱375 = ₱5,375. Owes: Electricity+Water+Supplies = ₱1,905
//   Sam   — paid everything ₱7,280. Owes: ₱0
//   Taylor— paid: Internet ₱375. Owes: Rent ₱5,000 + Electricity ₱1,215 + Water ₱460 + Supplies ₱230 = ₱6,905
export const MEMBERS = [
  {
    id: 1,
    name: "Alex Reyes",
    nick: "Alex",
    role: "Tenant",
    avatar: "AR",
    color: "#28786B",
    paid: 375,
    owed: 6445,
  },
  {
    id: 2,
    name: "Jamie Cruz",
    nick: "Jamie",
    role: "Main Tenant / Manager",
    avatar: "JC",
    color: "#5B7FA6",
    paid: 5375,
    owed: 1905,
  },
  {
    id: 3,
    name: "Sam Lim",
    nick: "Sam",
    role: "Tenant",
    avatar: "SL",
    color: "#4CAF7D",
    paid: 7280,
    owed: 0,
  },
  {
    id: 4,
    name: "Taylor Bautista",
    nick: "Taylor",
    role: "Tenant",
    avatar: "TB",
    color: "#9B6BB5",
    paid: 375,
    owed: 6905,
  },
];


export type Member = (typeof MEMBERS)[number];

export type DemoMember = Member & { householdId?: string };

export type AccountRecord = DemoMember & {
  email?: string;
  phone?: string;
  birthdate?: string;
  privacyConsent?: {
    acceptedAt: string;
    noticeVersion: string;
    purpose: string;
  };
  idType?: string;
  faceImageLabel?: string;
  idImageLabel?: string;
};

export type PendingReceipt = {
  expenseId: number;
  memberId: number;
  submittedAt: string;
  method: string;
};

export type LinkedFundingSource = {
  id: string;
  bankId: string;
  label: string;
  holder: string;
  last4: string;
  fingerprint: string;
  source: string;
};

export type AppNotification = {
  id: number;
  text: string;
  time: string;
  Icon: typeof Clock;
  today: boolean;
  memberId?: number | "all";
};

export type JoinRequest = {
  id: number;
  memberId: number;
  householdId: string;
  inviteCode: string;
  status: "Pending" | "Accepted" | "Rejected";
  submittedAt: string;
  faceVerified: boolean;
  idUploaded: boolean;
  idType?: string;
  faceImageLabel?: string;
  idImageLabel?: string;
};

export type AwayDayRequest = {
  id: number;
  memberId: number;
  householdId: string;
  startDate: string;
  endDate: string;
  status: "Pending" | "Approved" | "Rejected";
  submittedAt: string;
};

export const countAwayDaysInMonth = (
  request: AwayDayRequest,
  year: number,
  month: number,
) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let count = 0;
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(Date.UTC(year, month, day))
      .toISOString()
      .slice(0, 10);
    if (date >= request.startDate && date <= request.endDate) count += 1;
  }
  return count;
};

export const formatAwayDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const dateRangesOverlap = (
  startA: string,
  endA: string,
  startB: string,
  endB: string,
) => startA <= endB && startB <= endA;


export type HouseholdRecord = {
  id: string;
  name: string;
  inviteCode: string;
  inviteLink: string;
  mainTenantId: number;
  expenseIds: number[];
  fixedBills: Array<{ label: string; value: string; Icon: typeof Home }>;
};


export const memberEmail = (member: AccountRecord) =>
  member.email ?? `${member.nick.toLowerCase()}@email.com`;

export const isMainTenant = (member: DemoMember) =>
  member.role.includes("Main Tenant");

export const ACCEPTED_ID_TYPES = [
  "Philippine National ID",
  "Philippine Passport",
  "Driver's License",
  "UMID",
  "Postal ID",
  "Voter's ID",
  "PRC ID",
  "PhilHealth ID",
  "SSS ID",
  "Alien Certificate of Registration",
];

export const HOUSEHOLD_INVITE_CODE = "HS-SUNRISE-2026";

export const HOUSEHOLD_INVITE_LINK = `https://houseshare.app/join/${HOUSEHOLD_INVITE_CODE}`;

export const SUNRISE_HOUSEHOLD_ID = "sunrise";


export const normalizeInvite = (value: string) => {
  const trimmed = value.trim();
  try {
    return decodeURIComponent(trimmed).toUpperCase();
  } catch {
    return trimmed.toUpperCase();
  }
};

export const inviteMatches = (input: string, code: string) => {
  const normalizedInput = normalizeInvite(input);
  const normalizedCode = normalizeInvite(code);
  return (
    normalizedInput === normalizedCode ||
    normalizedInput.includes(normalizedCode) ||
    normalizedInput.includes(`/JOIN/${normalizedCode}`)
  );
};

export const normalizePHPhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("63")) return digits;
  if (digits.startsWith("0")) return `63${digits.slice(1)}`;
  if (digits.startsWith("9")) return `63${digits}`;
  return digits;
};

export const formatPHPhone = (value: string) => {
  const normalized = normalizePHPhone(value);
  return normalized.startsWith("63") ? `+${normalized}` : value;
};

export const clampPHPhoneInput = (value: string) => {
  const startsWithPlus = value.trim().startsWith("+");
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("63")) digits = digits.slice(0, 12);
  else if (digits.startsWith("0")) digits = digits.slice(0, 11);
  else digits = digits.slice(0, 10);
  return startsWithPlus || digits.startsWith("63") ? `+${digits}` : digits;
};

export const makeInviteCode = (name: string, memberId: number) => {
  const prefix =
    name
      .replace(/[^a-z0-9]/gi, "")
      .slice(0, 4)
      .toUpperCase() || "HOME";
  const entropy = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `HS-${prefix}-${memberId}-${entropy}`;
};

export const makeInviteLink = (code: string) => `https://houseshare.app/join/${code}`;

export const memberHouseholdId = (member: DemoMember) =>
  member.householdId ?? SUNRISE_HOUSEHOLD_ID;


export const EXPENSES = [
  {
    id: 1,
    name: "September Rent",
    category: "Rent",
    total: 20000,
    myShare: 5000,
    due: "Sept 30, 2026",
    status: "Unpaid" as StatusKey,
    period: "September 2026",
    method: "Equal Split",
    billingType: "Monthly" as const,
    Icon: Home,
  },
  {
    id: 2,
    name: "September Electricity",
    category: "Electricity",
    total: 4860,
    myShare: 1215,
    due: "Sept 15, 2026",
    status: "Unpaid" as StatusKey,
    period: "September 2026",
    method: "Occupancy-Based",
    billingType: "Monthly" as const,
    Icon: Zap,
  },
  {
    id: 3,
    name: "September Water",
    category: "Water",
    total: 1840,
    myShare: 460,
    due: "Sept 20, 2026",
    status: "Pending Verification" as StatusKey,
    period: "September 2026",
    method: "Custom",
    billingType: "Monthly" as const,
    Icon: Droplets,
  },
  {
    id: 4,
    name: "Internet",
    category: "Internet",
    total: 1500,
    myShare: 375,
    due: "Sept 18, 2026",
    status: "Paid" as StatusKey,
    period: "September 2026",
    method: "Equal Split",
    billingType: "Monthly" as const,
    Icon: Wifi,
  },
  {
    id: 5,
    name: "Household Supplies",
    category: "Household Supplies",
    total: 920,
    myShare: 230,
    due: "Sept 10, 2026",
    status: "Overdue" as StatusKey,
    period: "September 2026",
    method: "Selected Members",
    billingType: "Monthly" as const,
    Icon: ShoppingBasket,
  },
];


export type ExpenseRecord = Omit<(typeof EXPENSES)[number], "billingType"> & {
  billingType: "Monthly" | "One-time";
};

export const currentBillingPeriod = () =>
  new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

export const billingPeriodOrdinal = (period: string) => {
  const parsed = /^([A-Za-z]+) (\d{4})$/.exec(period);
  if (!parsed) return Number.POSITIVE_INFINITY;
  const date = new Date(`${parsed[1]} 1, ${parsed[2]}`);
  return Number.isNaN(date.getTime())
    ? Number.POSITIVE_INFINITY
    : date.getFullYear() * 12 + date.getMonth();
};

export const billingPeriodHasStarted = (period: string) =>
  billingPeriodOrdinal(period) <= billingPeriodOrdinal(currentBillingPeriod());

export const displayMonthExpense = (expense: ExpenseRecord): ExpenseRecord => {
  const today = new Date();
  const monthName = today.toLocaleDateString("en-US", { month: "long" });
  const year = today.getFullYear();
  const month = today.getMonth();
  const requestedDay =
    Number(expense.due.match(/\d{1,2}, \d{4}$/)?.[0].split(",")[0]) || 1;
  const dueDate = new Date(
    year,
    month,
    Math.min(requestedDay, new Date(year, month + 1, 0).getDate()),
  );
  return {
    ...expense,
    name: expense.name.replace(
      /^(January|February|March|April|May|June|July|August|September|October|November|December)\s/,
      `${monthName} `,
    ),
    period: currentBillingPeriod(),
    due: dueDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };
};


export const DEFAULT_HOUSEHOLDS: Record<string, HouseholdRecord> = {
  [SUNRISE_HOUSEHOLD_ID]: {
    id: SUNRISE_HOUSEHOLD_ID,
    name: "Sunrise Apartment",
    inviteCode: HOUSEHOLD_INVITE_CODE,
    inviteLink: HOUSEHOLD_INVITE_LINK,
    mainTenantId: 2,
    expenseIds: EXPENSES.map((expense) => expense.id),
    fixedBills: [
      { label: "Rent", value: "₱20,000.00", Icon: Home },
      { label: "Internet", value: "₱1,500.00", Icon: Wifi },
      { label: "Water", value: "₱1,840.00", Icon: Droplets },
      { label: "Electricity", value: "Variable monthly", Icon: Zap },
    ],
  },
};


export const ACTIVITIES = [
  {
    id: 1,
    text: "Alex submitted payment proof",
    time: "2 hours ago",
    Icon: Upload,
    type: "payment",
  },
  {
    id: 2,
    text: "Jamie added the electricity bill",
    time: "Yesterday",
    Icon: FilePlus,
    type: "expense",
  },
  {
    id: 3,
    text: "Jamie verified Alex's partial payment",
    time: "2 days ago",
    Icon: CheckCircle2,
    type: "paid",
  },
  {
    id: 4,
    text: "Water bill is due in 3 days",
    time: "Today",
    Icon: Clock,
    type: "reminder",
  },
];


export const NOTIFICATIONS: AppNotification[] = [
  {
    id: 1,
    text: "Your electricity payment is due tomorrow.",
    time: "Just now",
    Icon: Clock,
    today: true,
  },
  {
    id: 2,
    text: "Alex's proof for September Water is waiting for Jamie's review.",
    time: "2h ago",
    Icon: Upload,
    today: true,
    memberId: 2,
  },
  {
    id: 3,
    text: "Your payment for Internet was accepted.",
    time: "Yesterday",
    Icon: CheckCircle2,
    today: false,
  },
  {
    id: 4,
    text: "A new expense was added: Household Supplies.",
    time: "2 days ago",
    Icon: FilePlus,
    today: false,
  },
  {
    id: 5,
    text: "Your proof for September Water is waiting for Jamie's review.",
    time: "2h ago",
    Icon: Upload,
    today: true,
    memberId: 1,
  },
];


export type PaymentProgressEntry = { amount: number; status?: StatusKey };


// ── Bottom Nav ─────────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: "dashboard", label: "Home", Icon: LayoutDashboard },
  { id: "expenses", label: "Expenses", Icon: Receipt },
  { id: "payments", label: "Payments", Icon: CreditCard },
  { id: "household", label: "Household", Icon: Users },
  { id: "notifications", label: "More", Icon: Bell },
];


// ── Desktop Sidebar ────────────────────────────────────────────────────────
export const SIDEBAR_ITEMS = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "expenses", label: "Expenses", Icon: Receipt },
  { id: "payments", label: "Payments", Icon: CreditCard },
  { id: "household", label: "Household", Icon: Users },
  { id: "away-days", label: "Away days", Icon: CalendarDays },
  { id: "reports", label: "Reports", Icon: BarChart2 },
  { id: "notifications", label: "Notifications", Icon: Bell },
  { id: "profile", label: "Settings", Icon: Settings },
];


// ── Make Payment ───────────────────────────────────────────────────────────



export const BANK_METHODS = [
  {
    id: "BDO",
    label: "BDO Unibank",
    logoUrl: bdoLogo,
    fallback: "BDO",
    bg: "#004EA8",
    text: "#fff",
  },
  {
    id: "BPI",
    label: "Bank of the Philippine Islands",
    logoUrl: bpiLogo,
    fallback: "BPI",
    bg: "#C90019",
    text: "#fff",
  },
  {
    id: "Landbank",
    label: "Land Bank of the Philippines",
    logoUrl: landbankLogo,
    fallback: "LBP",
    bg: "#007A3D",
    text: "#fff",
  },
  {
    id: "UnionBank",
    label: "UnionBank",
    logoUrl: unionbankLogo,
    fallback: "UB",
    bg: "#E87722",
    text: "#fff",
  },
  {
    id: "Metrobank",
    label: "Metrobank",
    logoUrl: metrobankLogo,
    fallback: "MB",
    bg: "#003A8C",
    text: "#fff",
  },
  {
    id: "PNB",
    label: "Philippine National Bank",
    logoUrl: pnbLogo,
    fallback: "PNB",
    bg: "#003A8C",
    text: "#FFD34D",
  },
  {
    id: "GoTyme",
    label: "GoTyme Bank",
    logoUrl: gotymeLogo,
    fallback: "GT",
    bg: "#00D1C1",
    text: "#061C24",
  },
];


// ── Member Detail ──────────────────────────────────────────────────────────
// Per-member expense statuses (static story for non-Alex members)
export const MEMBER_EXPENSE_STATUSES: Record<number, Record<number, StatusKey>> = {
  1: {
    1: "Unpaid",
    2: "Unpaid",
    3: "Pending Verification",
    4: "Paid",
    5: "Overdue",
  }, // Alex
  2: { 1: "Paid", 2: "Unpaid", 3: "Unpaid", 4: "Paid", 5: "Unpaid" }, // Jamie
  3: { 1: "Paid", 2: "Paid", 3: "Paid", 4: "Paid", 5: "Paid" }, // Sam
  4: { 1: "Unpaid", 2: "Unpaid", 3: "Unpaid", 4: "Paid", 5: "Unpaid" }, // Taylor
};


// ── App State Types ────────────────────────────────────────────────────────
export type AppStatuses = Record<number, StatusKey>;
