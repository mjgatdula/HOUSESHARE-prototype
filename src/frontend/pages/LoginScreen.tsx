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

export function LoginScreen({
  onNav,
  currentMember,
  onLogin,
  members,
}: {
  onNav: (s: Screen) => void;
  currentMember: DemoMember;
  onLogin: (memberId: number) => void;
  members: DemoMember[];
}) {
  const [email, setEmail] = useState(memberEmail(currentMember));
  const [password, setPassword] = useState("••••••••");

  useEffect(() => {
    setEmail(memberEmail(currentMember));
  }, [currentMember]);

  const selectedMember =
    members.find((m) => memberEmail(m) === email.trim().toLowerCase()) ??
    currentMember;
  const loginAs = (member: DemoMember = selectedMember) => {
    onLogin(member.id);
    onNav("dashboard");
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 12,
    border: `1.5px solid ${C.border}`,
    fontSize: 15,
    fontFamily: "Inter, sans-serif",
    background: C.card,
    color: C.text,
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div
      className="auth-screen"
      style={{
        minHeight: "100vh",
        background: C.bg,
        padding: "0 24px 32px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="ambient-ribbon ribbon-one" />
      <div className="ambient-ribbon ribbon-two" />

      {/* Decorative background blobs */}
      <svg
        style={{
          position: "absolute",
          top: -60,
          right: -60,
          opacity: 0.07,
          pointerEvents: "none",
        }}
        width="260"
        height="260"
        viewBox="0 0 260 260"
      >
        <circle cx="130" cy="130" r="130" fill={C.primary} />
      </svg>
      <svg
        style={{
          position: "absolute",
          bottom: 80,
          left: -70,
          opacity: 0.06,
          pointerEvents: "none",
        }}
        width="220"
        height="220"
        viewBox="0 0 220 220"
      >
        <circle cx="110" cy="110" r="110" fill={C.primary} />
      </svg>
      <svg
        style={{
          position: "absolute",
          bottom: 0,
          right: 20,
          opacity: 0.04,
          pointerEvents: "none",
        }}
        width="140"
        height="140"
        viewBox="0 0 140 140"
      >
        <circle cx="70" cy="70" r="70" fill={C.text} />
      </svg>

      {/* Subtle dot grid */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.035,
          pointerEvents: "none",
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="dots"
            x="0"
            y="0"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.5" fill={C.text} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      <div
        className="auth-hero panel-orbit"
        style={{
          background: `linear-gradient(145deg, ${C.primaryDeep} 0%, ${C.primary} 62%, ${C.accent} 140%)`,
          margin: "0 -24px 32px",
          padding: "48px 24px 32px",
          borderRadius: "0 0 28px 28px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 18px 34px rgba(18,60,54,0.16)",
        }}
      >
        {/* Header inner decoration */}
        <svg
          style={{
            position: "absolute",
            top: -30,
            right: -30,
            opacity: 0.12,
            pointerEvents: "none",
          }}
          width="160"
          height="160"
          viewBox="0 0 160 160"
        >
          <path
            d="M0 80H160M80 0V160M20 20L140 140"
            stroke={C.sidebarText}
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
        <svg
          style={{
            position: "absolute",
            bottom: -20,
            right: 60,
            opacity: 0.08,
            pointerEvents: "none",
          }}
          width="90"
          height="90"
          viewBox="0 0 90 90"
        >
          <path
            d="M0 45H90M45 0V90"
            stroke={C.sidebarText}
            strokeWidth="1.4"
            fill="none"
          />
        </svg>

        <Logo size={28} light />
        <h1
          style={{
            fontFamily: "Outfit, sans-serif",
            fontSize: 26,
            fontWeight: 700,
            color: C.sidebarText,
            marginTop: 20,
            marginBottom: 4,
          }}
        >
          Welcome back
        </h1>
        <p style={{ color: "rgba(248,255,249,0.76)", fontSize: 15, margin: 0 }}>
          Sign in to your household account.
        </p>
      </div>
      <div
        className="auth-form"
        style={{ display: "flex", flexDirection: "column", gap: 14 }}
      >
        <div>
          <label
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: C.muted,
              display: "block",
              marginBottom: 6,
              fontFamily: "Outfit, sans-serif",
            }}
          >
            Email address
          </label>
          <input
            className="auth-input"
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: C.muted,
              display: "block",
              marginBottom: 6,
              fontFamily: "Outfit, sans-serif",
            }}
          >
            Password
          </label>
          <input
            className="auth-input"
            style={inputStyle}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div style={{ textAlign: "right", marginTop: 6 }}>
            <button
              style={{
                background: "none",
                border: "none",
                color: C.primary,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                padding: 0,
                fontFamily: "Inter, sans-serif",
              }}
            >
              Forgot password?
            </button>
          </div>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
        >
          {members.map((member) => (
            <a
              href="#dashboard"
              key={member.id}
              onClick={() => loginAs(member)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px",
                borderRadius: 12,
                border: `1px solid ${member.id === selectedMember.id ? C.primary : C.border}`,
                background:
                  member.id === selectedMember.id ? C.primaryLight : C.card,
                color: C.text,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              <Avatar initials={member.avatar} color={member.color} size={28} />
              <div>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 12,
                    fontWeight: 800,
                  }}
                >
                  {member.nick}
                </div>
                <div style={{ fontSize: 10, color: C.muted }}>
                  {isMainTenant(member) ? "Manager" : "Tenant"}
                </div>
              </div>
            </a>
          ))}
        </div>

        <a
          href="#dashboard"
          className="primary-action"
          onClick={() => loginAs()}
          style={{
            background: C.primary,
            color: "#fff",
            border: "none",
            borderRadius: 14,
            padding: "16px 0",
            fontSize: 16,
            fontWeight: 700,
            fontFamily: "Outfit, sans-serif",
            cursor: "pointer",
            marginTop: 8,
            textDecoration: "none",
            textAlign: "center",
          }}
        >
          Log In as {selectedMember.nick}
        </a>
      </div>

      <p
        style={{
          textAlign: "center",
          marginTop: 28,
          color: C.muted,
          fontSize: 14,
        }}
      >
        No account yet?{" "}
        <button
          onClick={() => onNav("register")}
          style={{
            background: "none",
            border: "none",
            color: C.primary,
            fontWeight: 600,
            cursor: "pointer",
            fontSize: 14,
            padding: 0,
          }}
        >
          Create Account
        </button>
      </p>
    </div>
  );
}
