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
import { getExpenseShare, Screen, C, LIGHT_COLORS, DARK_COLORS, HIGGSFIELD_HERO_IMAGE, peso, StatusKey, STATUS_MAP, MEMBERS, Member, DemoMember, AccountRecord, PendingReceipt, LinkedFundingSource, AppNotification, JoinRequest, AwayDayRequest, countAwayDaysInMonth, formatAwayDate, dateRangesOverlap, HouseholdRecord, memberEmail, isMainTenant, ACCEPTED_ID_TYPES, HOUSEHOLD_INVITE_CODE, HOUSEHOLD_INVITE_LINK, SUNRISE_HOUSEHOLD_ID, normalizeInvite, inviteMatches, normalizePHPhone, formatPHPhone, clampPHPhoneInput, makeInviteCode, makeInviteLink, memberHouseholdId, EXPENSES, ExpenseRecord, currentBillingPeriod, billingPeriodOrdinal, billingPeriodHasStarted, displayMonthExpense, DEFAULT_HOUSEHOLDS, ACTIVITIES, NOTIFICATIONS, PaymentProgressEntry, NAV_ITEMS, SIDEBAR_ITEMS, BANK_METHODS, MEMBER_EXPENSE_STATUSES, AppStatuses } from "../context/AppContext";
import { BrandLogo, CashLogo, PAYMENT_METHODS, StatusBadge, Avatar, Logo, AccountMenu, HiggsfieldScene, ScreenPrelude, BillingCycleChart, BottomNav, DesktopSidebar, MobileShell, Toggle } from "../components";

export function MemberDetailScreen({
  onNav,
  memberId,
  members,
  household,
  expensesLive,
  memberStatuses = {},
  expenseShares = {},
}: {
  onNav: (s: Screen) => void;
  memberId: number;
  members: DemoMember[];
  household: HouseholdRecord;
  expensesLive: ExpenseRecord[];
  memberStatuses?: Record<number, Record<number, StatusKey>>;
  expenseShares?: Record<number, Record<number, number>>;
}) {
  const m = members.find((mb) => mb.id === memberId) ?? members[0];
  if (!m) {
    return (
      <MobileShell
        activeNav="household"
        onNav={onNav}
        title="Member"
        onBack={() => onNav("household")}
      >
        <div style={{ padding: "24px 20px" }}>
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 24,
              textAlign: "center",
              color: C.muted,
            }}
          >
            No member details yet.
          </div>
        </div>
      </MobileShell>
    );
  }
  const dynamicPaid = expensesLive
    .filter(
      (exp) =>
        (memberStatuses?.[m.id]?.[exp.id] ?? exp.status ?? "Unpaid") === "Paid",
    )
    .reduce(
      (sum, exp) => sum + getExpenseShare(exp, m.id, expenseShares[exp.id]),
      0,
    );
  const dynamicOwed = expensesLive
    .filter(
      (exp) =>
        (memberStatuses?.[m.id]?.[exp.id] ?? exp.status ?? "Unpaid") !== "Paid",
    )
    .reduce(
      (sum, exp) => sum + getExpenseShare(exp, m.id, expenseShares[exp.id]),
      0,
    );
  return (
    <MobileShell
      activeNav="household"
      onNav={onNav}
      title={m.nick}
      onBack={() => onNav("household")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <Avatar initials={m.avatar} color={m.color} size={72} />
          <h2
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 20,
              fontWeight: 800,
              color: C.text,
              margin: "12px 0 2px",
            }}
          >
            {m.name}
          </h2>
          <p style={{ color: C.muted, fontSize: 14 }}>
            {m.role} · {household.name}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 16,
          }}
        >
          {[
            {
              label: "Total Paid",
              value: peso(dynamicPaid),
              color: C.paid,
              bg: C.paidBg,
            },
            {
              label: "Currently Owes",
              value: peso(dynamicOwed),
              color: dynamicOwed > 0 ? C.unpaid : C.paid,
              bg: dynamicOwed > 0 ? C.unpaidBg : C.paidBg,
            },
          ].map((s) => (
            <div
              className="metric-card"
              key={s.label}
              style={{ background: s.bg, borderRadius: 12, padding: "14px" }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: s.color,
                  fontFamily: "Outfit, sans-serif",
                }}
              >
                {s.label.toUpperCase()}
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 20,
                  fontWeight: 800,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>

        <h3
          style={{
            fontFamily: "Outfit, sans-serif",
            fontSize: 15,
            fontWeight: 700,
            color: C.text,
            marginBottom: 10,
          }}
        >
          Assigned Expenses
        </h3>
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 14,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          {expensesLive.length === 0 ? (
            <div style={{ padding: "16px", color: C.muted, fontSize: 13 }}>
              No assigned expenses yet.
            </div>
          ) : (
            expensesLive.map((exp, i) => {
              const memberStatus = memberStatuses?.[m.id]?.[exp.id] ?? "Unpaid";
              return (
                <div
                  key={exp.id}
                  style={{
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom:
                      i < expensesLive.length - 1
                        ? `1px solid ${C.border}`
                        : "none",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <exp.Icon size={14} color={C.muted} strokeWidth={1.8} />
                    <span style={{ fontSize: 13, color: C.text }}>
                      {exp.name}
                    </span>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <span
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {peso(getExpenseShare(exp, m.id, expenseShares[exp.id]))}
                    </span>
                    <StatusBadge status={memberStatus} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </MobileShell>
  );
}
