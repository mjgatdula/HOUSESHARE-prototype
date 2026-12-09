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
import { Avatar } from "./Avatar";

export function AccountMenu({
  currentMember,
  onNav,
  onLogout,
  layout = "avatar",
}: {
  currentMember: Member;
  onNav: (s: Screen) => void;
  onLogout: () => void;
  layout?: "avatar" | "sidebar";
}) {
  const [open, setOpen] = useState(false);
  const go = (screen: Screen) => {
    setOpen(false);
    onNav(screen);
    window.location.hash = screen;
  };

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          background: layout === "sidebar" ? "transparent" : C.card,
          border: layout === "sidebar" ? "none" : `1px solid ${C.border}`,
          borderRadius: layout === "sidebar" ? 12 : 14,
          padding: layout === "sidebar" ? 0 : 4,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 10,
          width: layout === "sidebar" ? "100%" : "auto",
          textAlign: "left",
        }}
        aria-label="Open account menu"
      >
        <Avatar
          initials={currentMember.avatar}
          color={currentMember.color}
          size={layout === "sidebar" ? 32 : 38}
        />
        {layout === "sidebar" && (
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: C.sidebarText,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              {currentMember.name}
            </div>
            <div style={{ fontSize: 10, color: "rgba(248,255,249,0.56)" }}>
              {currentMember.role}
            </div>
          </div>
        )}
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            right: layout === "sidebar" ? "auto" : 0,
            left: layout === "sidebar" ? 0 : "auto",
            bottom: layout === "sidebar" ? 44 : "auto",
            top: layout === "sidebar" ? "auto" : 48,
            zIndex: 100,
            width: 220,
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 14,
            boxShadow: "0 20px 48px rgba(13,51,46,0.20)",
            padding: 8,
          }}
        >
          <div
            style={{
              padding: "8px 10px 10px",
              borderBottom: `1px solid ${C.border}`,
              marginBottom: 6,
            }}
          >
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 13,
                fontWeight: 800,
                color: C.text,
              }}
            >
              {currentMember.name}
            </div>
            <div style={{ fontSize: 11, color: C.muted }}>
              {memberEmail(currentMember)}
            </div>
          </div>
          {[
            { label: "View Profile", action: () => go("profile") },
            { label: "Away days", action: () => go("away-days") },
            { label: "Switch Account", action: () => go("login") },
            { label: "Log Out", action: onLogout, danger: true },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setOpen(false);
                item.action();
              }}
              style={{
                width: "100%",
                border: "none",
                background: "transparent",
                color: item.danger ? C.unpaid : C.text,
                cursor: "pointer",
                padding: "10px",
                borderRadius: 10,
                fontFamily: "Outfit, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                textAlign: "left",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
