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

export function ExpenseDetailScreen({
  onNav,
  expense,
  onPay,
  currentMember,
  members,
  memberStatuses = {},
  expenseShares = {},
}: {
  onNav: (s: Screen) => void;
  expense: ExpenseRecord;
  onPay: () => void;
  currentMember: DemoMember;
  members: DemoMember[];
  memberStatuses?: Record<number, Record<number, StatusKey>>;
  expenseShares?: Record<number, Record<number, number>>;
}) {
  const [showCalc, setShowCalc] = useState(false);
  const exp = expense;

  const memberShares = members.map((member) => ({
    member,
    status: memberStatuses?.[member.id]?.[exp.id] ?? ("Unpaid" as StatusKey),
    share: getExpenseShare(exp, member.id, expenseShares[exp.id]),
  }));

  return (
    <MobileShell
      activeNav="expenses"
      onNav={onNav}
      title={exp.name}
      onBack={() => onNav("expenses")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        {/* Header card */}
        <div
          className="expense-detail-summary"
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            padding: "20px",
            marginBottom: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  color: C.muted,
                  fontWeight: 600,
                  fontFamily: "Outfit, sans-serif",
                }}
              >
                TOTAL EXPENSE
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 28,
                  fontWeight: 800,
                  color: C.text,
                }}
              >
                {peso(exp.total)}
              </div>
            </div>
            <StatusBadge status={exp.status} />
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            {[
              {
                label: "Your Share",
                value: peso(exp.myShare),
                highlight: true,
              },
              { label: "Due Date", value: exp.due },
              { label: "Period", value: exp.period },
              { label: "Sharing Method", value: exp.method },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: C.bg,
                  borderRadius: 10,
                  padding: "10px 12px",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: C.muted,
                    fontFamily: "Outfit, sans-serif",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    color: item.highlight ? C.primary : C.text,
                    marginTop: 2,
                  }}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowCalc(!showCalc)}
            aria-expanded={showCalc}
            aria-controls="expense-calculation"
            style={{
              marginTop: 14,
              background: C.primaryLight,
              border: "none",
              borderRadius: 10,
              padding: "10px 14px",
              color: C.primary,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              width: "100%",
              fontFamily: "Outfit, sans-serif",
            }}
          >
            How was my amount calculated? {showCalc ? "▲" : "▼"}
          </button>

          {showCalc && (
            <div
              id="expense-calculation"
              style={{
                marginTop: 10,
                background: C.primaryLight,
                borderRadius: 10,
                padding: "14px",
                fontSize: 13,
                color: C.text,
                lineHeight: 1.7,
              }}
            >
              <strong style={{ fontFamily: "Outfit, sans-serif" }}>
                Calculation Breakdown
              </strong>
              <div
                style={{
                  marginTop: 8,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div>
                  Original Bill: <strong>{peso(exp.total)}</strong>
                </div>
                <div>
                  Sharing Rule: <strong>{exp.method}</strong>
                </div>
                <div>
                  Members included:{" "}
                  <strong>
                    {members.map((member) => member.nick).join(", ") ||
                      currentMember.nick}
                  </strong>
                </div>
                {exp.method === "Occupancy-Based" ? (
                  <div>
                    Away days reduce a member's presence weight, then the bill
                    is split by present days.
                  </div>
                ) : (
                  <div>
                    The bill is split using the selected household sharing
                    method.
                  </div>
                )}
                <div
                  style={{
                    marginTop: 4,
                    borderTop: `1px solid ${C.border}`,
                    paddingTop: 8,
                    fontWeight: 700,
                    color: C.primary,
                  }}
                >
                  Your share = <strong>{peso(exp.myShare)}</strong>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Member breakdown */}
        <div style={{ marginBottom: 14 }}>
          <h3
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 15,
              fontWeight: 700,
              color: C.text,
              marginBottom: 10,
            }}
          >
            Member Breakdown
          </h3>
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            {memberShares.map(({ member, status, share }, i) => (
              <div
                key={member.id}
                style={{
                  padding: "12px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom:
                    i < memberShares.length - 1
                      ? `1px solid ${C.border}`
                      : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Avatar
                    initials={member.avatar}
                    color={member.color}
                    size={32}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 600,
                        color: C.text,
                      }}
                    >
                      {member.nick}
                      {member.id === currentMember.id && " (You)"}
                    </div>
                    <div style={{ fontSize: 11, color: C.muted }}>
                      {member.role}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 14,
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    {peso(share)}
                  </div>
                  <StatusBadge status={status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pay button — only show when unpaid/overdue */}
        {(exp.status === "Unpaid" || exp.status === "Overdue") && (
          <button
            onClick={onPay}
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
              width: "100%",
              marginBottom: 10,
            }}
          >
            Pay {peso(exp.myShare)}
          </button>
        )}
      </div>
    </MobileShell>
  );
}
