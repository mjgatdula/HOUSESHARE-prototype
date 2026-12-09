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

export function HiggsfieldScene({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`hf-scene ${compact ? "hf-scene-compact" : ""}`}>
      {HIGGSFIELD_HERO_IMAGE && (
        <img className="hf-generated-art" src={HIGGSFIELD_HERO_IMAGE} alt="" />
      )}
      <div className="hf-scene-grid" />
      <div className="hf-orbit hf-orbit-one" />
      <div className="hf-orbit hf-orbit-two" />
      <div className="hf-flow hf-flow-a" />
      <div className="hf-flow hf-flow-b" />
      <div className="hf-floating-card hf-card-main">
        <div className="hf-card-kicker">HOUSE BALANCE</div>
        <div className="hf-card-amount">₱10,625</div>
        <div className="hf-card-meter">
          <span />
        </div>
      </div>
      <div className="hf-floating-card hf-card-small hf-card-paid">
        <CheckCircle2 size={16} />
        <span>3 paid</span>
      </div>
      <div className="hf-floating-card hf-card-small hf-card-due">
        <Clock size={16} />
        <span>2 due</span>
      </div>
      <div className="hf-member-ring">
        {MEMBERS.map((member, index) => (
          <div
            key={member.id}
            className={`hf-member-node hf-member-${index + 1}`}
          >
            <Avatar
              initials={member.avatar}
              color={member.color}
              size={compact ? 26 : 32}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
