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


export function BillingCycleChart({
  compact = false,
  expensesLive,
  paymentProgress,
}: {
  compact?: boolean;
  expensesLive: ExpenseRecord[];
  paymentProgress?: PaymentProgressEntry[];
}) {
  const today = new Date();
  const billingDays = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0,
  ).getDate();
  const currentDay = Math.min(today.getDate(), billingDays);
  const daysLeft = Math.max(billingDays - currentDay, 0);
  const monthName = currentBillingPeriod();
  const progressItems =
    paymentProgress ??
    expensesLive.map((expense) => ({
      amount: expense.myShare,
      status: expense.status,
    }));
  const totals = progressItems.reduce(
    (acc, item) => {
      const amount = item.amount;
      if (item.status === "Paid") acc.paid += amount;
      else if (item.status === "Pending Verification") acc.pending += amount;
      else if (item.status === "Overdue") acc.overdue += amount;
      else acc.unpaid += amount;
      return acc;
    },
    { paid: 0, pending: 0, unpaid: 0, overdue: 0 },
  );
  const total = totals.paid + totals.pending + totals.unpaid + totals.overdue;
  const percent = total > 0 ? Math.round((totals.paid / total) * 100) : 0;
  const segments = [
    { value: totals.paid, color: C.paid },
    { value: totals.pending, color: C.pending },
    { value: totals.unpaid, color: C.unpaid },
    { value: totals.overdue, color: C.overdue },
  ];
  let segmentStart = 0;
  const gradient = segments
    .map((segment) => {
      const segmentEnd =
        segmentStart + (total > 0 ? (segment.value / total) * 360 : 0);
      const definition = `${segment.color} ${segmentStart}deg ${segmentEnd}deg`;
      segmentStart = segmentEnd;
      return definition;
    })
    .join(", ");
  const chartBackground = total > 0 ? `conic-gradient(${gradient})` : C.border;

  return (
    <div
      className="billing-cycle-card"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: compact ? "16px" : "18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        boxShadow: C.shadow,
        marginBottom: compact ? 0 : 22,
      }}
    >
      <div>
        <div
          style={{
            fontSize: 11,
            fontWeight: 800,
            color: C.primary,
            fontFamily: "Outfit, sans-serif",
            letterSpacing: 0.4,
          }}
        >
          MONTHLY PAYMENT PROGRESS
        </div>
        <div
          style={{
            fontFamily: "Outfit, sans-serif",
            fontSize: compact ? 15 : 17,
            fontWeight: 800,
            color: C.text,
            marginTop: 4,
          }}
        >
          {monthName} payment window
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>
          {peso(totals.paid)} paid of {peso(total)} ·{" "}
          {daysLeft === 0
            ? "Billing cycle ends today"
            : `${daysLeft} day${daysLeft === 1 ? "" : "s"} left in this cycle`}
        </div>
      </div>
      <div
        style={{
          width: compact ? 74 : 88,
          height: compact ? 74 : 88,
          borderRadius: "50%",
          background: chartBackground,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
        aria-label={`${percent}% of ${monthName} expenses are paid`}
      >
        <div
          style={{
            width: compact ? 54 : 64,
            height: compact ? 54 : 64,
            borderRadius: "50%",
            background: C.card,
            display: "grid",
            placeItems: "center",
            boxShadow: "inset 0 0 0 1px rgba(35, 117, 103, 0.08)",
          }}
        >
          <span
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: compact ? 17 : 20,
              fontWeight: 900,
              color: C.text,
            }}
          >
            {percent}%
          </span>
        </div>
      </div>
    </div>
  );
}
