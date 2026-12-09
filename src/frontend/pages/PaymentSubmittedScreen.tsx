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

export function PaymentSubmittedScreen({
  onNav,
  expense,
  currentMember,
  reviewerName,
}: {
  onNav: (s: Screen) => void;
  expense: ExpenseRecord;
  currentMember: Member;
  reviewerName: string;
}) {
  const manager = isMainTenant(currentMember);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: manager ? C.paidBg : C.pendingBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        {manager ? (
          <CheckCircle2 size={36} color={C.paid} strokeWidth={1.5} />
        ) : (
          <Clock size={36} color={C.pending} strokeWidth={1.5} />
        )}
      </div>
      <h2
        style={{
          fontFamily: "Outfit, sans-serif",
          fontSize: 22,
          fontWeight: 800,
          color: C.text,
          marginBottom: 8,
        }}
      >
        {manager ? "Payment Recorded" : "Payment Proof Submitted"}
      </h2>
      <StatusBadge status={manager ? "Paid" : "Pending Verification"} />
      <div
        style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          borderRadius: 16,
          padding: "20px",
          marginTop: 24,
          width: "100%",
          maxWidth: 320,
          textAlign: "left",
        }}
      >
        {[
          { label: "Amount", value: peso(expense.myShare) },
          { label: "Expense", value: expense.name },
          { label: "Date Submitted", value: "September 9, 2026" },
          { label: "Payment Method", value: "GCash" },
          {
            label: "Status",
            value: manager ? "Paid by main tenant" : "Awaiting verification",
          },
        ].map((r) => (
          <div
            key={r.label}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "8px 0",
              borderBottom: `1px solid ${C.border}`,
            }}
          >
            <span style={{ fontSize: 13, color: C.muted }}>{r.label}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
              {r.value}
            </span>
          </div>
        ))}
      </div>
      <p style={{ color: C.muted, fontSize: 13, marginTop: 16, maxWidth: 280 }}>
        {manager
          ? "Main tenant payments are recorded immediately and do not appear in the review queue."
          : `${reviewerName} will verify your payment. You'll receive a notification once it's confirmed.`}
      </p>
      <button
        onClick={() => onNav("dashboard")}
        style={{
          background: C.primary,
          color: "#fff",
          border: "none",
          borderRadius: 14,
          padding: "15px 32px",
          fontSize: 15,
          fontWeight: 700,
          fontFamily: "Outfit, sans-serif",
          cursor: "pointer",
          marginTop: 24,
        }}
      >
        Back to Dashboard
      </button>
    </div>
  );
}
