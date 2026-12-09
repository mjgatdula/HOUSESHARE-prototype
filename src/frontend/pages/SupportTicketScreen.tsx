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

export function SupportTicketScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hasImage, setHasImage] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <MobileShell
      activeNav="notifications"
      onNav={onNav}
      title="Support"
      onBack={() => onNav("profile")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <ScreenPrelude
          label="Help Desk"
          title="Report a concern"
          value={sent ? "Sent" : "Draft"}
          icon={LifeBuoy}
        />
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            padding: 18,
            marginBottom: 14,
          }}
        >
          <label
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: C.muted,
              display: "block",
              marginBottom: 6,
              fontFamily: "Outfit, sans-serif",
            }}
          >
            TITLE OF CONCERN
          </label>
          <input
            className="auth-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Payment proof won't upload"
            style={{
              width: "100%",
              padding: "13px 14px",
              borderRadius: 12,
              border: `1.5px solid ${C.border}`,
              fontSize: 14,
              background: C.bg,
              color: C.text,
              boxSizing: "border-box",
              marginBottom: 12,
            }}
          />
          <label
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: C.muted,
              display: "block",
              marginBottom: 6,
              fontFamily: "Outfit, sans-serif",
            }}
          >
            DESCRIPTION
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what happened, what screen you were on, and what you expected."
            style={{
              width: "100%",
              minHeight: 116,
              padding: "13px 14px",
              borderRadius: 12,
              border: `1.5px solid ${C.border}`,
              fontSize: 14,
              background: C.bg,
              color: C.text,
              boxSizing: "border-box",
              resize: "vertical",
              fontFamily: "Inter, sans-serif",
              marginBottom: 12,
            }}
          />
          <button
            onClick={() => setHasImage(!hasImage)}
            style={{
              width: "100%",
              border: `1.5px dashed ${hasImage ? C.paid : C.border}`,
              background: hasImage ? C.paidBg : C.bg,
              color: hasImage ? C.paid : C.muted,
              borderRadius: 14,
              padding: "18px 12px",
              cursor: "pointer",
              fontFamily: "Outfit, sans-serif",
              fontWeight: 800,
            }}
          >
            <ImagePlus
              size={20}
              style={{ verticalAlign: "middle", marginRight: 8 }}
            />
            {hasImage
              ? "Screenshot attached: issue_screen.png"
              : "Attach screenshot / image"}
          </button>
        </div>
        {sent && (
          <div
            style={{
              background: C.paidBg,
              color: C.paid,
              border: `1px solid ${C.paid}40`,
              borderRadius: 14,
              padding: 14,
              marginBottom: 12,
              fontWeight: 800,
              fontFamily: "Outfit, sans-serif",
            }}
          >
            Ticket submitted. The support/community team can review it.
          </div>
        )}
        <button
          onClick={() => setSent(Boolean(title && description))}
          style={{
            width: "100%",
            border: "none",
            borderRadius: 14,
            background: C.primary,
            color: "#fff",
            padding: "15px 0",
            fontFamily: "Outfit, sans-serif",
            fontSize: 15,
            fontWeight: 800,
            cursor: "pointer",
            opacity: title && description ? 1 : 0.55,
          }}
        >
          Send Concern
        </button>
      </div>
    </MobileShell>
  );
}
