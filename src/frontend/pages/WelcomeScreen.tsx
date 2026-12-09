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

export function WelcomeScreen({ onNav }: { onNav: (s: Screen) => void }) {
  return (
    <div
      className="welcome-screen hf-welcome"
      style={{
        minHeight: "100vh",
        padding: "28px 22px 26px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="hf-global-grid" />
      <div className="ambient-ribbon ribbon-one" />
      <div className="ambient-ribbon ribbon-two" />

      <div className="welcome-topline">
        <div className="welcome-logo">
          <Logo size={38} light />
        </div>
        <div className="welcome-badge">
          <Sparkles size={14} />
          <span>Live household ledger</span>
        </div>
      </div>

      <HiggsfieldScene />

      <div className="welcome-copy">
        <div className="welcome-kicker">A little more together</div>
        <h1>HouseShare</h1>
        <p>Shared expenses. Stronger homes.</p>
      </div>

      <div className="welcome-proof-grid">
        <div>
          <CircleDollarSign size={17} />
          <strong>₱29,120</strong>
          <span>tracked this month</span>
        </div>
        <div>
          <HandCoins size={17} />
          <strong>1 pending</strong>
          <span>Jamie review</span>
        </div>
      </div>

      <div className="welcome-actions">
        <a
          href="#login"
          className="primary-action"
          onClick={() => onNav("login")}
          style={{
            background: C.sidebarText,
            color: C.primary,
            border: "none",
            borderRadius: 14,
            padding: "16px 0",
            fontSize: 16,
            fontWeight: 700,
            fontFamily: "Outfit, sans-serif",
            cursor: "pointer",
            width: "100%",
            boxShadow: "0 16px 34px rgba(16,37,31,0.22)",
            textDecoration: "none",
          }}
        >
          Log in <ArrowRight size={17} />
        </a>
        <a
          href="#register"
          className="secondary-action"
          onClick={() => onNav("register")}
          style={{
            background: "transparent",
            color: C.sidebarText,
            border: "2px solid rgba(248,255,249,0.38)",
            borderRadius: 14,
            padding: "15px 0",
            fontSize: 16,
            fontWeight: 600,
            fontFamily: "Outfit, sans-serif",
            cursor: "pointer",
            width: "100%",
            textDecoration: "none",
            display: "inline-flex",
            justifyContent: "center",
          }}
        >
          Create Account
        </a>
      </div>
    </div>
  );
}
