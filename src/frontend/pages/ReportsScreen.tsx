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

export function ReportsScreen({
  onNav,
  household,
  expensesLive,
  members,
  memberStatuses = {},
  expenseShares = {},
}: {
  onNav: (s: Screen) => void;
  household: HouseholdRecord;
  expensesLive: ExpenseRecord[];
  members: DemoMember[];
  memberStatuses?: Record<number, Record<number, StatusKey>>;
  expenseShares?: Record<number, Record<number, number>>;
}) {
  const total = expensesLive.reduce((sum, expense) => sum + expense.total, 0);
  const categoryTotals = expensesLive.reduce<Record<string, number>>(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] ?? 0) + expense.total;
      return acc;
    },
    {},
  );
  const categoryColors = [
    C.primary,
    "#5B7FA6",
    "#4CAF7D",
    "#9B6BB5",
    "#C97D1A",
    C.accent,
  ];
  const categories = Object.entries(categoryTotals).map(
    ([name, amount], index) => ({
      name,
      amount,
      pct: total > 0 ? Math.round((amount / total) * 100) : 0,
      color: categoryColors[index % categoryColors.length],
    }),
  );
  const memberRows = members.map((member) => {
    const paid = expensesLive
      .filter(
        (expense) =>
          (memberStatuses?.[member.id]?.[expense.id] ??
            expense.status ??
            "Unpaid") === "Paid",
      )
      .reduce(
        (sum, expense) =>
          sum + getExpenseShare(expense, member.id, expenseShares[expense.id]),
        0,
      );
    const assigned = expensesLive.reduce(
      (sum, expense) =>
        sum + getExpenseShare(expense, member.id, expenseShares[expense.id]),
      0,
    );
    return { ...member, paid, assigned };
  });
  const collected = memberRows.reduce((sum, member) => sum + member.paid, 0);
  const unpaid = Math.max(total - collected, 0);

  return (
    <MobileShell
      activeNav="reports"
      onNav={onNav}
      title="Reports"
      onBack={() => onNav("dashboard")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <h3
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              color: C.text,
              margin: 0,
            }}
          >
            {household.name}
          </h3>
          <select
            style={{
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: 13,
              background: C.card,
              color: C.text,
              cursor: "pointer",
            }}
          >
            <option>September 2026</option>
            <option>August 2026</option>
          </select>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 8,
            marginBottom: 16,
          }}
        >
          {[
            { label: "Total", value: peso(total), color: C.text },
            { label: "Collected", value: peso(collected), color: C.paid },
            { label: "Unpaid", value: peso(unpaid), color: C.unpaid },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: "12px 10px",
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: C.muted,
                  fontFamily: "Outfit, sans-serif",
                }}
              >
                {s.label.toUpperCase()}
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 15,
                  fontWeight: 800,
                  color: s.color,
                  marginTop: 4,
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            padding: "18px",
            marginBottom: 14,
          }}
        >
          <h4
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: C.text,
              marginBottom: 14,
            }}
          >
            Expenses by Category
          </h4>
          {categories.length === 0 ? (
            <div style={{ fontSize: 13, color: C.muted }}>
              No household expenses yet.
            </div>
          ) : (
            categories.map((cat) => (
              <div key={cat.name} style={{ marginBottom: 12 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                  }}
                >
                  <span
                    style={{ fontSize: 13, color: C.text, fontWeight: 500 }}
                  >
                    {cat.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 13,
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    {peso(cat.amount)}
                  </span>
                </div>
                <div
                  style={{ background: C.border, borderRadius: 4, height: 6 }}
                >
                  <div
                    style={{
                      width: `${cat.pct}%`,
                      background: cat.color,
                      borderRadius: 4,
                      height: "100%",
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            padding: "18px",
            marginBottom: 14,
          }}
        >
          <h4
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: C.text,
              marginBottom: 14,
            }}
          >
            Member Contributions
          </h4>
          {memberRows.length === 0 ? (
            <div style={{ fontSize: 13, color: C.muted }}>
              No approved household members yet.
            </div>
          ) : (
            memberRows.map((m, i) => (
              <div
                key={m.id}
                style={{ marginBottom: i < memberRows.length - 1 ? 14 : 0 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{ fontSize: 13, color: C.text, fontWeight: 500 }}
                  >
                    {m.nick}
                  </span>
                  <span style={{ fontSize: 12, color: C.muted }}>
                    {peso(m.paid)} / {peso(m.assigned)}
                  </span>
                </div>
                <div
                  style={{
                    background: C.border,
                    borderRadius: 4,
                    height: 8,
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: `${m.assigned > 0 ? (m.paid / m.assigned) * 100 : 0}%`,
                      background: m.color || C.primary,
                      borderRadius: 4,
                      height: "100%",
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </MobileShell>
  );
}
