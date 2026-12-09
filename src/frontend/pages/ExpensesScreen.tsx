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

export function ExpensesScreen({
  onNav,
  expensesLive,
  onSelectExpense,
  currentMember,
}: {
  onNav: (s: Screen) => void;
  expensesLive: ExpenseRecord[];
  onSelectExpense: (id: number, dest?: Screen) => void;
  currentMember: Member;
}) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Unpaid", "Paid", "Pending", "Overdue"];
  const manager = isMainTenant(currentMember);

  const filtered =
    filter === "All"
      ? expensesLive
      : expensesLive.filter((e) => {
          if (filter === "Pending") return e.status === "Pending Verification";
          return e.status === filter;
        });

  const myUnpaid = expensesLive
    .filter((e) => e.status === "Unpaid" || e.status === "Overdue")
    .reduce((s, e) => s + e.myShare, 0);
  const myPaid = expensesLive
    .filter((e) => e.status === "Paid")
    .reduce((s, e) => s + e.myShare, 0);

  return (
    <MobileShell
      activeNav="expenses"
      onNav={onNav}
      title="Expenses"
      rightAction={
        manager ? (
          <button
            onClick={() => onNav("add-expense")}
            style={{
              background: C.primary,
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "7px 14px",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "Outfit, sans-serif",
            }}
          >
            + Add
          </button>
        ) : null
      }
    >
      <div style={{ padding: "16px 20px 0" }}>
        <ScreenPrelude
          label="Expense Control"
          title="Track every shared bill"
          value={peso(myUnpaid)}
          icon={Receipt}
        />
        {/* Summary row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 16,
          }}
        >
          <div
            className="metric-card warning-card"
            style={{
              background: C.unpaidBg,
              borderRadius: 12,
              padding: "12px 14px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: C.unpaid,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              TOTAL OWED
            </div>
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: C.text,
              }}
            >
              {peso(myUnpaid)}
            </div>
          </div>
          <div
            className="metric-card success-card"
            style={{
              background: C.paidBg,
              borderRadius: 12,
              padding: "12px 14px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: C.paid,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              TOTAL PAID
            </div>
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: C.text,
              }}
            >
              {peso(myPaid)}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            paddingBottom: 4,
            marginBottom: 14,
          }}
        >
          {filters.map((f) => (
            <button
              className="filter-pill"
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? C.primary : C.card,
                color: filter === f ? "#fff" : C.muted,
                border: `1px solid ${filter === f ? C.primary : C.border}`,
                borderRadius: 20,
                padding: "6px 14px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontFamily: "Outfit, sans-serif",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length === 0 ? (
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: "24px 18px",
                textAlign: "center",
              }}
            >
              <Receipt
                size={30}
                color={C.primary}
                strokeWidth={1.7}
                style={{ marginBottom: 8 }}
              />
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 15,
                  fontWeight: 900,
                  color: C.text,
                }}
              >
                No expenses yet
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
                The main tenant can add rent, internet, water, electricity, or
                custom bills here.
              </div>
            </div>
          ) : (
            filtered.map((exp) => (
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
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: C.primaryLight,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <exp.Icon size={17} color={C.primary} strokeWidth={1.8} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 14,
                          fontWeight: 700,
                          color: C.text,
                        }}
                      >
                        {exp.name}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted }}>
                        {exp.period}
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={exp.status} />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 12,
                    paddingTop: 10,
                    borderTop: `1px solid ${C.border}`,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: C.muted }}>Total</div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 600,
                        color: C.text,
                      }}
                    >
                      {peso(exp.total)}
                    </div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 11, color: C.muted }}>
                      Your share
                    </div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 700,
                        color: C.primary,
                      }}
                    >
                      {peso(exp.myShare)}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: C.muted }}>Due</div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 600,
                        color: C.text,
                      }}
                    >
                      {exp.due}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </MobileShell>
  );
}
