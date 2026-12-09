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

export function PaymentsScreen({
  onNav,
  pendingQueue,
  pendingExpenses,
  expensesLive,
  myPaid,
  myPending,
  myUnpaid,
  onSelectExpense,
  onPay,
  currentMember,
  reviewerName,
}: {
  onNav: (s: Screen) => void;
  pendingQueue: number[];
  pendingExpenses: Array<
    ExpenseRecord & {
      submittedBy?: number;
      submittedAt?: string;
      paymentMethod?: string;
    }
  >;
  expensesLive: ExpenseRecord[];
  myPaid: number;
  myPending: number;
  myUnpaid: number;
  onSelectExpense: (id: number, dest?: Screen) => void;
  onPay: (id: number) => void;
  currentMember: Member;
  reviewerName: string;
}) {
  // Payment history = expenses where Alex has submitted proof or paid
  const history = expensesLive.filter(
    (e) =>
      e.status === "Paid" ||
      e.status === "Pending Verification" ||
      e.status === "Rejected",
  );
  const unpaidExpenses = expensesLive.filter(
    (e) => e.status === "Unpaid" || e.status === "Overdue",
  );
  const manager = isMainTenant(currentMember);

  return (
    <MobileShell activeNav="payments" onNav={onNav} title="Payments">
      <div style={{ padding: "16px 20px 0" }}>
        <ScreenPrelude
          label="Payment Flow"
          title={manager ? "Review tenant payments" : "Pay, upload, verify"}
          value={peso(myPending)}
          icon={CreditCard}
        />
        {/* Summary */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 8,
            marginBottom: 20,
          }}
        >
          {[
            {
              label: "TOTAL PAID",
              value: peso(myPaid),
              color: C.paid,
              bg: C.paidBg,
            },
            {
              label: "PENDING",
              value: peso(myPending),
              color: C.pending,
              bg: C.pendingBg,
            },
            {
              label: "OUTSTANDING",
              value: peso(myUnpaid),
              color: C.unpaid,
              bg: C.unpaidBg,
            },
          ].map((item) => (
            <div
              className="metric-card"
              key={item.label}
              style={{
                background: item.bg,
                borderRadius: 12,
                padding: "12px 10px",
              }}
            >
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: item.color,
                  fontFamily: "Outfit, sans-serif",
                  letterSpacing: 0.3,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 15,
                  fontWeight: 800,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Verification queue - actionable only for the main tenant */}
        {pendingQueue.length > 0 ? (
          manager ? (
            <a
              href="#verify-payments"
              className="notice-card"
              onClick={() => onNav("verify-payments")}
              style={{
                background: C.pendingBg,
                border: `1px solid ${C.pending}40`,
                borderRadius: 14,
                padding: "14px 16px",
                marginBottom: 16,
                cursor: "pointer",
                display: "block",
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 13,
                      fontWeight: 700,
                      color: C.pending,
                    }}
                  >
                    {pendingQueue.length} Payment
                    {pendingQueue.length > 1 ? "s" : ""} Ready for Your Review
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                    {pendingExpenses.map((e) => e.name).join(", ")} needs
                    approval from the main tenant account
                  </div>
                </div>
                <ChevronRight size={16} color={C.pending} />
              </div>
            </a>
          ) : (
            <div
              className="notice-card"
              style={{
                background: C.pendingBg,
                border: `1px solid ${C.pending}40`,
                borderRadius: 14,
                padding: "14px 16px",
                marginBottom: 16,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
              aria-live="polite"
            >
              <Clock size={18} color={C.pending} />
              <div>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    color: C.pending,
                  }}
                >
                  {pendingQueue.length} Payment
                  {pendingQueue.length > 1 ? "s" : ""} Awaiting {reviewerName}'s
                  Review
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                  {pendingExpenses.map((e) => e.name).join(", ")} is pending
                  main tenant approval
                </div>
              </div>
            </div>
          )
        ) : (
          <div
            className="notice-card"
            style={{
              background: C.paidBg,
              border: `1px solid ${C.paid}40`,
              borderRadius: 14,
              padding: "14px 16px",
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <CheckCircle2 size={18} color={C.paid} />
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: C.paid,
              }}
            >
              No payments pending verification
            </div>
          </div>
        )}

        {/* Unpaid expenses — pay from here */}
        {unpaidExpenses.length > 0 && (
          <>
            <h3
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 15,
                fontWeight: 700,
                color: C.text,
                marginBottom: 10,
              }}
            >
              Pay Now
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginBottom: 16,
              }}
            >
              {unpaidExpenses.map((exp) => (
                <div
                  className="expense-card payment-row"
                  key={exp.id}
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: "14px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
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
                      {exp.name}
                    </div>
                    <div style={{ fontSize: 12, color: C.muted }}>
                      Due {exp.due}
                    </div>
                    <div style={{ marginTop: 4 }}>
                      <StatusBadge status={exp.status} />
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 15,
                        fontWeight: 800,
                        color: C.text,
                        marginBottom: 6,
                      }}
                    >
                      {peso(exp.myShare)}
                    </div>
                    <button
                      onClick={() => onPay(exp.id)}
                      style={{
                        background: C.primary,
                        color: "#fff",
                        border: "none",
                        borderRadius: 10,
                        padding: "7px 14px",
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: "pointer",
                        fontFamily: "Outfit, sans-serif",
                      }}
                    >
                      Pay
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Payment history */}
        {history.length > 0 && (
          <>
            <h3
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 15,
                fontWeight: 700,
                color: C.text,
                marginBottom: 10,
              }}
            >
              Payment History
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {history.map((exp) => (
                <div
                  className="expense-card payment-row"
                  key={exp.id}
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: "14px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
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
                      {exp.name}
                    </div>
                    <div style={{ fontSize: 12, color: C.muted }}>
                      {exp.period}
                    </div>
                    <div style={{ marginTop: 6 }}>
                      <StatusBadge status={exp.status} />
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 16,
                      fontWeight: 800,
                      color: C.text,
                    }}
                  >
                    {peso(exp.myShare)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </MobileShell>
  );
}
