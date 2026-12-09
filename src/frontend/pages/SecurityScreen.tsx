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

export function SecurityScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("15 minutes");

  return (
    <MobileShell
      activeNav="notifications"
      onNav={onNav}
      title="Security"
      onBack={() => onNav("profile")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>
          Manage how you secure your HouseShare account.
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
              label: "Face ID / Biometric Login",
              sub: "Use biometrics to log in faster",
              on: biometric,
              toggle: () => setBiometric(!biometric),
            },
            {
              label: "Two-Factor Authentication",
              sub: "Extra code required on new devices",
              on: twoFactor,
              toggle: () => setTwoFactor(!twoFactor),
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
              <div>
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
            style={{ padding: "16px", borderBottom: `1px solid ${C.border}` }}
          >
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: C.text,
                marginBottom: 4,
              }}
            >
              Auto Lock
            </div>
            <select
              value={sessionTimeout}
              onChange={(e) => setSessionTimeout(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                border: `1px solid ${C.border}`,
                fontSize: 13,
                background: C.bg,
                color: C.text,
                marginTop: 6,
              }}
            >
              {["5 minutes", "15 minutes", "30 minutes", "1 hour", "Never"].map(
                (o) => (
                  <option key={o}>{o}</option>
                ),
              )}
            </select>
          </div>
          <button
            style={{
              padding: "16px",
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  color: C.text,
                }}
              >
                Change Password
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                Last changed 3 months ago
              </div>
            </div>
            <ChevronRight size={16} color={C.muted} />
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
              ACTIVE SESSIONS
            </div>
          </div>
          {[
            {
              device: "iPhone 14 Pro",
              location: "Manila, PH",
              time: "Now · Current session",
            },
            {
              device: "Chrome on MacBook",
              location: "Quezon City, PH",
              time: "2 days ago",
            },
          ].map((s, i, arr) => (
            <div
              key={s.device}
              style={{
                padding: "13px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom:
                  i < arr.length - 1 ? `1px solid ${C.border}` : "none",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: C.text,
                  }}
                >
                  {s.device}
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>
                  {s.location} · {s.time}
                </div>
              </div>
              {i > 0 && (
                <button
                  style={{
                    background: C.unpaidBg,
                    color: C.unpaid,
                    border: "none",
                    borderRadius: 8,
                    padding: "5px 10px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "Outfit, sans-serif",
                  }}
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
