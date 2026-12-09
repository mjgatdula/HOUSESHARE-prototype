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

export function DashboardScreen({
  onNav,
  expensesLive,
  paymentProgress,
  myUnpaid,
  unpaidCount,
  pendingQueue,
  onSelectExpense,
  currentMember,
  household,
  onLogout,
}: {
  onNav: (s: Screen) => void;
  expensesLive: ExpenseRecord[];
  paymentProgress: PaymentProgressEntry[];
  myUnpaid: number;
  unpaidCount: number;
  pendingQueue: number[];
  onSelectExpense: (id: number, dest?: Screen) => void;
  currentMember: DemoMember;
  household: HouseholdRecord;
  onLogout: () => void;
}) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const upcoming = expensesLive.filter((e) => e.status !== "Paid").slice(0, 3);
  const nextDue = upcoming[0]?.due ?? "—";
  const manager = household.mainTenantId === currentMember.id;

  return (
    <MobileShell activeNav="dashboard" onNav={onNav}>
      <div style={{ padding: "20px 20px 0" }}>
        <div className="dashboard-showcase">
          <div>
            <div className="screen-prelude-label">{household.name}</div>
            <h2>
              {manager
                ? "Your household, together."
                : "A clearer view of home."}
            </h2>
            <p>
              {manager
                ? `${pendingQueue.length} payment needs your review.`
                : unpaidCount === 0
                  ? "Everyone is settled."
                  : `${unpaidCount} bills need attention before ${nextDue}.`}
            </p>
          </div>
          <HiggsfieldScene compact />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 20,
          }}
        >
          <div>
            <p
              style={{
                color: C.muted,
                fontSize: 13,
                margin: 0,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              {greeting},
            </p>
            <h1
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: C.text,
                margin: "2px 0 0",
              }}
            >
              {currentMember.nick}
            </h1>
            <p style={{ color: C.muted, fontSize: 12, margin: "3px 0 0" }}>
              {currentMember.role}
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={() => onNav("notifications")}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                width: 38,
                height: 38,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <Bell size={18} color={C.text} strokeWidth={1.8} />
              {pendingQueue.length > 0 && (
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
              )}
            </button>
            <AccountMenu
              currentMember={currentMember}
              onNav={onNav}
              onLogout={onLogout}
            />
          </div>
        </div>

        {/* Balance Card */}
        <div
          className="balance-card"
          style={{
            background: `linear-gradient(135deg, ${C.primaryDeep} 0%, ${C.primary} 58%, ${C.accent} 145%)`,
            borderRadius: 20,
            padding: "24px 20px",
            marginBottom: 24,
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 18px 38px rgba(18,60,54,0.22)",
          }}
        >
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              opacity: 0.16,
              pointerEvents: "none",
            }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="balanceLines"
                x="0"
                y="0"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path d="M0 18H36M18 0V36" stroke="#fff" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#balanceLines)" />
          </svg>
          <div className="echo-wave" />
          <div className="balance-callout callout-top">AUTO SPLIT</div>
          <div className="balance-callout callout-bottom">
            {unpaidCount} DUE
          </div>
          <p
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 0.5,
              fontFamily: "Outfit, sans-serif",
              margin: 0,
            }}
          >
            YOUR OUTSTANDING BALANCE
          </p>
          <div
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 38,
              fontWeight: 800,
              color: "#fff",
              margin: "8px 0 4px",
              letterSpacing: -1,
            }}
          >
            {myUnpaid === 0 ? "₱0.00" : peso(myUnpaid)}
          </div>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: 13,
              margin: "0 0 16px",
            }}
          >
            {unpaidCount === 0
              ? "All caught up! No unpaid expenses"
              : `${unpaidCount} unpaid expense${unpaidCount > 1 ? "s" : ""} · Next due ${nextDue}`}
          </p>
          <button
            onClick={() => onNav("expenses")}
            style={{
              background: "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.32)",
              borderRadius: 10,
              padding: "8px 16px",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "Outfit, sans-serif",
              backdropFilter: "blur(8px)",
            }}
          >
            View Amount Breakdown →
          </button>
        </div>

        <BillingCycleChart
          expensesLive={expensesLive}
          paymentProgress={paymentProgress}
        />

        {/* Upcoming Expenses */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: C.text,
                margin: 0,
              }}
            >
              Upcoming Expenses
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
                padding: 0,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              See all
            </button>
          </div>
          {upcoming.length === 0 ? (
            <div
              style={{
                background: C.paidBg,
                borderRadius: 14,
                padding: "20px",
                textAlign: "center",
              }}
            >
              <CheckCircle2
                size={28}
                color={C.paid}
                style={{ marginBottom: 8 }}
              />
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  color: C.paid,
                }}
              >
                All expenses paid!
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {upcoming.map((exp) => (
                <div
                  key={exp.id}
                  onClick={() => onSelectExpense(exp.id, "expense-detail")}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${exp.name}`}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectExpense(exp.id, "expense-detail");
                    }
                  }}
                  className="expense-card"
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: "14px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    boxShadow: C.shadow,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: C.primaryLight,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <exp.Icon size={18} color={C.primary} strokeWidth={1.8} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 14,
                          fontWeight: 600,
                          color: C.text,
                        }}
                      >
                        {exp.name}
                      </div>
                      <div style={{ fontSize: 12, color: C.muted }}>
                        Due {exp.due}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 15,
                        fontWeight: 700,
                        color: C.text,
                      }}
                    >
                      {peso(exp.myShare)}
                    </div>
                    <StatusBadge status={exp.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Household Activity */}
        <div style={{ marginBottom: 12 }}>
          <h2
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 16,
              fontWeight: 700,
              color: C.text,
              marginBottom: 12,
            }}
          >
            Household Activity
          </h2>
          <div
            className="activity-card"
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: C.shadow,
            }}
          >
            {ACTIVITIES.map((act, i) => (
              <div
                key={act.id}
                className="activity-row"
                style={{
                  padding: "13px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  borderBottom:
                    i < ACTIVITIES.length - 1
                      ? `1px solid ${C.border}`
                      : "none",
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: C.primaryLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <act.Icon size={14} color={C.primary} strokeWidth={2} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>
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

        {/* Add Expense FAB */}
        {manager && (
          <button
            className="fab-button"
            onClick={() => onNav("add-expense")}
            style={{
              position: "fixed",
              bottom: 90,
              right: 20,
              background: C.accent,
              color: "#fff",
              border: "none",
              borderRadius: "50%",
              width: 56,
              height: 56,
              fontSize: 26,
              cursor: "pointer",
              boxShadow: "0 14px 28px rgba(232,137,79,0.34)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            +
          </button>
        )}
      </div>
    </MobileShell>
  );
}
