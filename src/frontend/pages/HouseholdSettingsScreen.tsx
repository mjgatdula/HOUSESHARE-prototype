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

export function HouseholdSettingsScreen({
  onNav,
  household,
  currentMember,
}: {
  onNav: (s: Screen) => void;
  household: HouseholdRecord;
  currentMember: DemoMember;
}) {
  const rules = [
    { category: "Rent", method: "Equal Split", Icon: Home },
    { category: "Electricity", method: "Occupancy-Based", Icon: Zap },
    { category: "Water", method: "Custom", Icon: Droplets },
    { category: "Internet", method: "Equal Split", Icon: Wifi },
    {
      category: "Groceries / Supplies",
      method: "Selected Members",
      Icon: ShoppingBasket,
    },
  ];

  const sections = [
    {
      label: "Household Information",
      sub: `${household.name} · ${household.inviteCode}`,
      Icon: Users,
    },
    { label: "Invitation Link", sub: household.inviteLink, Icon: ChevronRight },
    {
      label: "Permissions",
      sub: "Who can add expenses, verify payments",
      Icon: Shield,
    },
    {
      label: "Transfer Main Tenant",
      sub: "Pass manager role to another member",
      Icon: Users,
    },
  ];
  const manager = household.mainTenantId === currentMember.id;

  return (
    <MobileShell
      activeNav="household"
      onNav={onNav}
      title="Household Settings"
      onBack={() => onNav("household")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        {/* General sections */}
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 16,
          }}
        >
          {sections.map((s, i, arr) => (
            <button
              key={s.label}
              style={{
                padding: "14px 16px",
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "none",
                border: "none",
                borderBottom:
                  i < arr.length - 1 ? `1px solid ${C.border}` : "none",
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: C.primaryLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <s.Icon size={16} color={C.primary} strokeWidth={1.8} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 14,
                      fontWeight: 600,
                      color:
                        s.label === "Transfer Main Tenant" ? C.unpaid : C.text,
                    }}
                  >
                    {s.label}
                  </div>
                  <div style={{ fontSize: 12, color: C.muted }}>{s.sub}</div>
                </div>
              </div>
              <ChevronRight size={16} color={C.muted} />
            </button>
          ))}
        </div>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: C.primary,
              fontFamily: "Outfit, sans-serif",
              letterSpacing: 0.4,
            }}
          >
            HOUSEHOLD SETUP
          </div>
          <h3
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 16,
              fontWeight: 900,
              color: C.text,
              margin: "5px 0 10px",
            }}
          >
            {household.name}
          </h3>
          <div
            style={{
              background: C.bg,
              border: `1px solid ${C.border}`,
              borderRadius: 12,
              padding: 12,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: C.muted,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              CURRENT INVITE CODE
            </div>
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 16,
                fontWeight: 900,
                color: C.text,
                marginTop: 3,
              }}
            >
              {household.inviteCode}
            </div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
              {household.inviteLink}
            </div>
          </div>
          {(household.fixedBills.length
            ? household.fixedBills
            : [
                {
                  label: "No fixed bills yet",
                  value: manager
                    ? "Add expenses to start"
                    : "Waiting for main tenant",
                  Icon: Receipt,
                },
              ]
          ).map((bill) => (
            <div
              key={bill.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 0",
                borderTop: `1px solid ${C.border}`,
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 13,
                  fontWeight: 800,
                  color: C.text,
                }}
              >
                <bill.Icon size={15} color={C.primary} /> {bill.label}
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: C.muted,
                  background: C.bg,
                  border: `1px solid ${C.border}`,
                  borderRadius: 8,
                  padding: "4px 9px",
                }}
              >
                {bill.value}
              </span>
            </div>
          ))}
        </div>

        {/* Cost-sharing rules */}
        <div style={{ marginBottom: 8 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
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
              COST-SHARING RULES
            </div>
            <button
              style={{
                background: "none",
                border: "none",
                color: C.primary,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "Outfit, sans-serif",
              }}
            >
              Edit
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
            {rules.map((r, i, arr) => (
              <div
                key={r.category}
                style={{
                  padding: "13px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom:
                    i < arr.length - 1 ? `1px solid ${C.border}` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <r.Icon size={15} color={C.muted} strokeWidth={1.8} />
                  <span
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      color: C.text,
                    }}
                  >
                    {r.category}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    color: C.muted,
                    background: C.bg,
                    border: `1px solid ${C.border}`,
                    borderRadius: 8,
                    padding: "3px 9px",
                    fontFamily: "Outfit, sans-serif",
                  }}
                >
                  {r.method}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileShell>
  );
}
