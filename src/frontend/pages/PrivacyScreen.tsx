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

export function PrivacyScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const [showBalance, setShowBalance] = useState(true);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <MobileShell
      activeNav="notifications"
      onNav={onNav}
      title="Privacy"
      onBack={() => onNav("profile")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>
          Control what other household members can see about you.
        </p>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          {[
            {
              label: "Show My Balance to Others",
              sub: "Household members can see your outstanding balance",
              on: showBalance,
              toggle: () => setShowBalance(!showBalance),
            },
            {
              label: "Show My Payment History",
              sub: "Members can see when and how you paid",
              on: showHistory,
              toggle: () => setShowHistory(!showHistory),
            },
          ].map((item, i, arr) => (
            <div
              key={item.label}
              style={{
                padding: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom:
                  i < arr.length - 1 ? `1px solid ${C.border}` : "none",
              }}
            >
              <div style={{ flex: 1, marginRight: 12 }}>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    color: C.text,
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                  {item.sub}
                </div>
              </div>
              <Toggle label={item.label} on={item.on} onToggle={item.toggle} />
            </div>
          ))}
        </div>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          <div
            style={{
              padding: "14px 16px",
              borderBottom: `1px solid ${C.border}`,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: C.muted,
                fontFamily: "Outfit, sans-serif",
                letterSpacing: 0.4,
              }}
            >
              DATA & ACCOUNT
            </div>
          </div>
          {["Download My Data", "Delete My Account"].map((label, i) => (
            <button
              key={label}
              style={{
                padding: "14px 16px",
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "none",
                border: "none",
                borderBottom: i === 0 ? `1px solid ${C.border}` : "none",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  color: i === 1 ? C.unpaid : C.text,
                }}
              >
                {label}
              </span>
              <ChevronRight size={16} color={C.muted} />
            </button>
          ))}
        </div>

        <p
          style={{
            fontSize: 12,
            color: C.muted,
            textAlign: "center",
            lineHeight: 1.6,
          }}
        >
          HouseShare only shares your information with members of your own
          household. Your data is never sold or shared externally.
        </p>
      </div>
    </MobileShell>
  );
}
