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

export function NotifPrefsScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const [prefs, setPrefs] = useState({
    dueReminders: true,
    paymentSubmitted: true,
    paymentAccepted: true,
    paymentRejected: true,
    newExpense: true,
    householdInvite: false,
    activityFeed: false,
  });
  const toggle = (key: keyof typeof prefs) =>
    setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const groups = [
    {
      label: "PAYMENTS",
      items: [
        {
          key: "dueReminders",
          label: "Payment Due Reminders",
          sub: "Get notified before an expense is due",
        },
        {
          key: "paymentSubmitted",
          label: "Payment Proof Submitted",
          sub: "When a member submits payment proof",
        },
        {
          key: "paymentAccepted",
          label: "Payment Accepted",
          sub: "When your payment is verified",
        },
        {
          key: "paymentRejected",
          label: "Payment Rejected",
          sub: "When your payment proof is rejected",
        },
      ],
    },
    {
      label: "HOUSEHOLD",
      items: [
        {
          key: "newExpense",
          label: "New Expense Added",
          sub: "When a new bill is posted",
        },
        {
          key: "householdInvite",
          label: "Household Invitations",
          sub: "When someone invites you to a household",
        },
        {
          key: "activityFeed",
          label: "Activity Feed Updates",
          sub: "General household activity",
        },
      ],
    },
  ] as const;

  return (
    <MobileShell
      activeNav="notifications"
      onNav={onNav}
      title="Notifications"
      onBack={() => onNav("profile")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>
          Choose which notifications you want to receive.
        </p>
        {groups.map((group) => (
          <div key={group.label} style={{ marginBottom: 16 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: C.muted,
                fontFamily: "Outfit, sans-serif",
                letterSpacing: 0.4,
                marginBottom: 8,
              }}
            >
              {group.label}
            </div>
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              {group.items.map((item, i, arr) => (
                <div
                  key={item.key}
                  style={{
                    padding: "14px 16px",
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
                  <Toggle
                    label={item.label}
                    on={prefs[item.key]}
                    onToggle={() => toggle(item.key)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </MobileShell>
  );
}
