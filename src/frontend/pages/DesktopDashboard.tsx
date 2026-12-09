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

export function DesktopDashboard({
  screen,
  onNav,
  expensesLive,
  paymentProgress,
  myUnpaid,
  unpaidCount,
  pendingQueue,
  onSelectExpense,
  currentMember,
  household,
  members,
  expenseShares = {},
  memberStatuses = {},
  onSelectMember,
  onLogout,
}: {
  screen: Screen;
  onNav: (s: Screen) => void;
  expensesLive: ExpenseRecord[];
  paymentProgress: PaymentProgressEntry[];
  myUnpaid: number;
  unpaidCount: number;
  pendingQueue: number[];
  onSelectExpense: (id: number, dest?: Screen) => void;
  currentMember: DemoMember;
  household: HouseholdRecord;
  members: DemoMember[];
  expenseShares?: Record<number, Record<number, number>>;
  memberStatuses?: Record<number, Record<number, StatusKey>>;
  onSelectMember: (id: number) => void;
  onLogout: () => void;
}) {
  const manager = household.mainTenantId === currentMember.id;
  const paidTotal = expensesLive
    .filter((e) => e.status === "Paid")
    .reduce((sum, e) => sum + e.myShare, 0);
  const pendingTotal = expensesLive
    .filter((e) => e.status === "Pending Verification")
    .reduce((sum, e) => sum + e.myShare, 0);
  const memberOwed = (memberId: number) =>
    expensesLive
      .filter(
        (expense) =>
          (memberStatuses?.[memberId]?.[expense.id] ??
            expense.status ??
            "Unpaid") !== "Paid",
      )
      .reduce(
        (sum, expense) =>
          sum + getExpenseShare(expense, memberId, expenseShares[expense.id]),
        0,
      );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
      <DesktopSidebar
        active={screen}
        onNav={onNav}
        currentMember={currentMember}
        onLogout={onLogout}
      />
      <div
        className="desktop-content"
        style={{
          marginLeft: 220,
          flex: 1,
          padding: "28px 32px",
          maxWidth: 1220,
        }}
      >
        {/* Top bar */}
        <header className="household-masthead">
          <div>
            <span className="ledger-eyebrow">HOUSESHARE / OVERVIEW</span>
            <h2>{household.name}</h2>
            <p>
              <Users size={14} aria-hidden="true" /> {members.length} members{" "}
              <span aria-hidden="true">/</span> Shared living, accounted for.
            </p>
          </div>
          <img src={HIGGSFIELD_HERO_IMAGE} alt="" />
        </header>
        <div
          className="desktop-heading"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 28,
          }}
        >
          <div>
            <p style={{ color: C.muted, fontSize: 13, margin: 0 }}>
              Good evening,
            </p>
            <h1
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 26,
                fontWeight: 800,
                color: C.text,
                margin: "2px 0 0",
              }}
            >
              {currentMember.name} · {currentMember.role} · {household.name}
            </h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {manager && (
              <button
                style={{
                  background: C.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "10px 18px",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "Outfit, sans-serif",
                }}
                onClick={() => onNav("add-expense")}
              >
                + Add Expense
              </button>
            )}
            <button
              onClick={() => onNav("notifications")}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <Bell size={18} color={C.text} strokeWidth={1.8} />
              <span
                style={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  width: 8,
                  height: 8,
                  background: C.primary,
                  borderRadius: "50%",
                  border: "2px solid white",
                }}
              />
            </button>
            <AccountMenu
              currentMember={currentMember}
              onNav={onNav}
              onLogout={onLogout}
            />
          </div>
        </div>

        {/* KPI row */}
        <div
          className="desktop-metrics"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
            marginBottom: 28,
          }}
        >
          {[
            {
              label: "Your Balance",
              value: peso(myUnpaid),
              sub: `${unpaidCount} unpaid expense${unpaidCount === 1 ? "" : "s"}`,
              color: C.primary,
              bg: C.primaryLight,
            },
            {
              label: "Total Paid",
              value: peso(paidTotal),
              sub: "This month",
              color: C.paid,
              bg: C.paidBg,
            },
            {
              label: "Household Total",
              value: peso(
                expensesLive.reduce((sum, expense) => sum + expense.total, 0),
              ),
              sub: "September 2026",
              color: C.text,
              bg: C.card,
            },
            {
              label: manager ? "Pending Review" : "Pending",
              value: manager
                ? `${pendingQueue.length} payment${pendingQueue.length === 1 ? "" : "s"}`
                : peso(pendingTotal),
              sub: manager ? "Main tenant queue" : "Awaiting review",
              color: C.pending,
              bg: C.pendingBg,
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                background: kpi.bg,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: "20px",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: kpi.color,
                  fontFamily: "Outfit, sans-serif",
                  letterSpacing: 0.3,
                }}
              >
                {kpi.label.toUpperCase()}
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 24,
                  fontWeight: 800,
                  color: C.text,
                  margin: "8px 0 4px",
                }}
              >
                {kpi.value}
              </div>
              <div style={{ fontSize: 12, color: C.muted }}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        <div
          className="desktop-cycle"
          style={{ maxWidth: 460, marginBottom: 22 }}
        >
          <BillingCycleChart
            compact
            expensesLive={expensesLive}
            paymentProgress={paymentProgress}
          />
        </div>

        {/* Two-column content */}
        <div
          className="desktop-columns"
          style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}
        >
          {/* Expenses table */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 17,
                  fontWeight: 700,
                  color: C.text,
                  margin: 0,
                }}
              >
                Expenses
              </h2>
              <button
                onClick={() => onNav("expenses")}
                style={{
                  background: "none",
                  border: "none",
                  color: C.primary,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "Outfit, sans-serif",
                }}
              >
                View all
              </button>
            </div>
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: C.bg }}>
                    {[
                      "Expense",
                      "Period",
                      "Total",
                      "Your Share",
                      "Due",
                      "Status",
                    ].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: "12px 16px",
                          textAlign: "left",
                          fontSize: 11,
                          fontWeight: 700,
                          color: C.muted,
                          fontFamily: "Outfit, sans-serif",
                          borderBottom: `1px solid ${C.border}`,
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {expensesLive.map((exp, i) => (
                    <tr
                      key={exp.id}
                      tabIndex={0}
                      aria-label={`Open ${exp.name}`}
                      onClick={() => onSelectExpense(exp.id, "expense-detail")}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          onSelectExpense(exp.id, "expense-detail");
                        }
                      }}
                      style={{
                        borderBottom:
                          i < expensesLive.length - 1
                            ? `1px solid ${C.border}`
                            : "none",
                        cursor: "pointer",
                      }}
                    >
                      <td style={{ padding: "13px 16px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <exp.Icon
                            size={15}
                            color={C.primary}
                            strokeWidth={1.8}
                          />
                          <span
                            style={{
                              fontFamily: "Outfit, sans-serif",
                              fontSize: 13,
                              fontWeight: 600,
                              color: C.text,
                            }}
                          >
                            {exp.name}
                          </span>
                        </div>
                      </td>
                      <td
                        style={{
                          padding: "13px 16px",
                          fontSize: 13,
                          color: C.muted,
                        }}
                      >
                        {exp.period}
                      </td>
                      <td
                        style={{
                          padding: "13px 16px",
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 13,
                          fontWeight: 600,
                          color: C.text,
                        }}
                      >
                        {peso(exp.total)}
                      </td>
                      <td
                        style={{
                          padding: "13px 16px",
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 13,
                          fontWeight: 700,
                          color: C.primary,
                        }}
                      >
                        {peso(exp.myShare)}
                      </td>
                      <td
                        style={{
                          padding: "13px 16px",
                          fontSize: 13,
                          color: C.muted,
                        }}
                      >
                        {exp.due}
                      </td>
                      <td style={{ padding: "13px 16px" }}>
                        <StatusBadge status={exp.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Members */}
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: "18px",
              }}
            >
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.text,
                  marginBottom: 14,
                }}
              >
                Members
              </h3>
              {members.length === 0 ? (
                <div style={{ padding: "8px 0", fontSize: 12, color: C.muted }}>
                  No approved tenants yet.
                </div>
              ) : (
                members.map((m, i) => (
                  <div
                    key={m.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "9px 0",
                      borderBottom:
                        i < members.length - 1
                          ? `1px solid ${C.border}`
                          : "none",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      onSelectMember(m.id);
                      onNav("member-detail");
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <Avatar initials={m.avatar} color={m.color} size={30} />
                      <div>
                        <div
                          style={{
                            fontFamily: "Outfit, sans-serif",
                            fontSize: 13,
                            fontWeight: 600,
                            color: C.text,
                          }}
                        >
                          {m.nick}
                        </div>
                        <div style={{ fontSize: 11, color: C.muted }}>
                          {m.role}
                        </div>
                      </div>
                    </div>
                    {memberOwed(m.id) > 0 ? (
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: C.unpaid,
                        }}
                      >
                        {peso(memberOwed(m.id))} owed
                      </span>
                    ) : (
                      <StatusBadge status="Paid" />
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Activity */}
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: "18px",
              }}
            >
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.text,
                  marginBottom: 14,
                }}
              >
                Activity
              </h3>
              {ACTIVITIES.map((act, i) => (
                <div
                  key={act.id}
                  style={{
                    display: "flex",
                    gap: 10,
                    padding: "8px 0",
                    borderBottom:
                      i < ACTIVITIES.length - 1
                        ? `1px solid ${C.border}`
                        : "none",
                  }}
                >
                  <act.Icon size={14} color={C.primary} strokeWidth={2} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: C.text }}>
                      {act.text}
                    </div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
                      {act.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
