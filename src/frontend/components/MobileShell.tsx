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
import { BottomNav } from "./BottomNav";

export function MobileShell({
  children,
  activeNav,
  onNav,
  title,
  onBack,
  rightAction,
}: {
  children: React.ReactNode;
  activeNav: string;
  onNav: (s: Screen) => void;
  title?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}) {
  return (
    <div
      className="app-shell app-shell-redesign"
      style={{
        background: `linear-gradient(180deg, ${C.bg} 0%, #EDF5EE 100%)`,
        minHeight: "100vh",
        paddingBottom: 90,
      }}
    >
      <div className="hf-global-grid" />
      <div className="ambient-ribbon ribbon-one" />
      <div className="ambient-ribbon ribbon-two" />
      {title && (
        <div
          className="mobile-titlebar household-hero panel-orbit"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            padding: "18px 20px 14px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          {onBack && (
            <button
              onClick={onBack}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 20,
                color: C.text,
                padding: 0,
                lineHeight: 1,
              }}
            >
              ←
            </button>
          )}
          <h1
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 18,
              fontWeight: 700,
              color: C.text,
              margin: 0,
              flex: 1,
            }}
          >
            {title}
          </h1>
          {rightAction}
        </div>
      )}
      <div className="screen-body">{children}</div>
      <BottomNav active={activeNav} onNav={onNav} />
    </div>
  );
}
