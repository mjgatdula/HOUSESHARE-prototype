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

export function VerifyPaymentsScreen({
  onNav,
  pendingExpenses,
  onAccept,
  onReject,
  currentMember,
  members,
}: {
  onNav: (s: Screen) => void;
  pendingExpenses: Array<
    ExpenseRecord & {
      submittedBy?: number;
      submittedAt?: string;
      paymentMethod?: string;
    }
  >;
  onAccept: (id: number, memberId: number) => void;
  onReject: (id: number, memberId: number, reason: string) => void;
  currentMember: DemoMember;
  members: DemoMember[];
}) {
  const [rejectedId, setRejectedId] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const manager = isMainTenant(currentMember);

  if (!manager) {
    return (
      <MobileShell
        activeNav="payments"
        onNav={onNav}
        title="Verify Payments"
        onBack={() => onNav("payments")}
      >
        <div style={{ padding: "28px 20px 0" }}>
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 18,
              padding: "28px 20px",
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(20, 54, 45, 0.08)",
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 18,
                background: C.pendingBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 14px",
              }}
            >
              <Shield size={28} color={C.pending} strokeWidth={1.7} />
            </div>
            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: C.text,
                margin: "0 0 8px",
              }}
            >
              Main Tenant Only
            </h2>
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.55,
                color: C.muted,
                margin: "0 auto 18px",
                maxWidth: 300,
              }}
            >
              Only the main tenant can accept or reject payment receipts and
              household requests.
            </p>
            <button
              onClick={() => onNav("payments")}
              style={{
                background: C.primary,
                color: "#fff",
                border: "none",
                borderRadius: 14,
                padding: "13px 24px",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "Outfit, sans-serif",
              }}
            >
              Back to Payments
            </button>
          </div>
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell
      activeNav="payments"
      onNav={onNav}
      title="Verify Payments"
      onBack={() => onNav("payments")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>
          Review payment proof submitted by household members.
        </p>

        {pendingExpenses.length === 0 ? (
          <div
            style={{
              background: C.paidBg,
              borderRadius: 16,
              padding: "32px",
              textAlign: "center",
            }}
          >
            <CheckCircle2
              size={40}
              color={C.paid}
              style={{ marginBottom: 12 }}
            />
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 15,
                fontWeight: 700,
                color: C.paid,
              }}
            >
              All payments have been verified
            </div>
          </div>
        ) : (
          pendingExpenses.map((exp) => {
            const submitterMember =
              members.find((member) => member.id === exp.submittedBy) ??
              members[0] ??
              currentMember;
            const submitter = {
              name: submitterMember.name,
              initials: submitterMember.avatar,
              color: submitterMember.color,
            };
            const receiptKey = `${exp.id}:${exp.submittedBy}`;
            const isRejecting = rejectedId === receiptKey;
            return (
              <div
                key={receiptKey}
                role="region"
                aria-label={`Payment from ${submitter.name} for ${exp.name}`}
                style={{
                  background: C.card,
                  border: `1px solid ${C.border}`,
                  borderRadius: 16,
                  padding: "18px",
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <Avatar
                    initials={submitter.initials}
                    color={submitter.color}
                    size={40}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 15,
                        fontWeight: 700,
                        color: C.text,
                      }}
                    >
                      {submitter.name}
                    </div>
                    <div style={{ fontSize: 12, color: C.muted }}>
                      Submitted {exp.submittedAt ?? "Sept. 9, 2026"} ·{" "}
                      {exp.paymentMethod ?? "GCash"}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 14,
                    paddingBottom: 14,
                    borderBottom: `1px solid ${C.border}`,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: C.muted }}>Expense</div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 600,
                        color: C.text,
                      }}
                    >
                      {exp.name}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: C.muted }}>Amount</div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 18,
                        fontWeight: 800,
                        color: C.text,
                      }}
                    >
                      {peso(exp.myShare)}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    background: C.bg,
                    borderRadius: 10,
                    height: 120,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 14,
                    border: `1px solid ${C.border}`,
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <Receipt size={36} color={C.muted} strokeWidth={1.5} />
                  <span style={{ fontSize: 12, color: C.muted }}>
                    gcash_receipt_{exp.name.toLowerCase().replace(/ /g, "_")}
                    .jpg
                  </span>
                </div>

                {isRejecting && (
                  <div style={{ marginBottom: 12 }}>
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
                      REASON FOR REJECTION
                    </label>
                    <textarea
                      aria-label="Reason for rejection"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Please upload a clearer payment receipt..."
                      style={{
                        width: "100%",
                        padding: "12px 14px",
                        borderRadius: 10,
                        border: `1.5px solid ${C.unpaid}`,
                        fontSize: 13,
                        fontFamily: "Inter, sans-serif",
                        background: C.unpaidBg,
                        color: C.text,
                        resize: "none",
                        height: 80,
                        boxSizing: "border-box",
                        outline: "none",
                      }}
                    />
                  </div>
                )}

                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => {
                      if (exp.submittedBy === undefined) return;
                      onAccept(exp.id, exp.submittedBy);
                      onNav("payments");
                    }}
                    style={{
                      flex: 1,
                      background: C.paidBg,
                      color: C.paid,
                      border: `1.5px solid ${C.paid}`,
                      borderRadius: 12,
                      padding: "13px 0",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => {
                      setReason("");
                      setRejectedId(isRejecting ? null : receiptKey);
                    }}
                    style={{
                      flex: 1,
                      background: C.unpaidBg,
                      color: C.unpaid,
                      border: `1.5px solid ${C.unpaid}`,
                      borderRadius: 12,
                      padding: "13px 0",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    Reject
                  </button>
                </div>
                {isRejecting && (
                  <button
                    onClick={() => {
                      if (exp.submittedBy === undefined) return;
                      onReject(exp.id, exp.submittedBy, reason.trim());
                      onNav("payments");
                    }}
                    style={{
                      marginTop: 10,
                      background: C.unpaid,
                      color: "#fff",
                      border: "none",
                      borderRadius: 12,
                      padding: "13px 0",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      width: "100%",
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    Send Rejection
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </MobileShell>
  );
}
