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

export function HouseholdScreen({
  onNav,
  onSelectMember,
  currentMember,
  members,
  formerMembers,
  accounts,
  household,
  expensesLive,
  expenseShares = {},
  memberStatuses = {},
  joinRequests,
  onAcceptJoin,
  onRejectJoin,
  onRemoveMember,
}: {
  onNav: (s: Screen) => void;
  onSelectMember: (id: number) => void;
  currentMember: DemoMember;
  members: DemoMember[];
  formerMembers: DemoMember[];
  accounts: AccountRecord[];
  household: HouseholdRecord;
  expensesLive: ExpenseRecord[];
  expenseShares?: Record<number, Record<number, number>>;
  memberStatuses?: Record<number, Record<number, StatusKey>>;
  joinRequests: JoinRequest[];
  onAcceptJoin: (requestId: number) => void;
  onRejectJoin: (requestId: number) => void;
  onRemoveMember: (memberId: number) => void;
}) {
  const manager = household.mainTenantId === currentMember.id;
  const pendingRequests = joinRequests.filter(
    (request) =>
      request.householdId === household.id && request.status === "Pending",
  );
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteError, setInviteError] = useState("");
  const totalExpenses = expensesLive.reduce(
    (sum, expense) => sum + expense.total,
    0,
  );
  const memberShare = (memberId: number, expense: ExpenseRecord) =>
    getExpenseShare(expense, memberId, expenseShares[expense.id]);
  const memberOwed = (memberId: number) =>
    expensesLive
      .filter(
        (expense) =>
          (memberStatuses?.[memberId]?.[expense.id] ??
            expense.status ??
            "Unpaid") !== "Paid",
      )
      .reduce((sum, expense) => sum + memberShare(memberId, expense), 0);
  const collected = members.reduce(
    (sum, member) =>
      sum +
      expensesLive
        .filter(
          (expense) =>
            (memberStatuses?.[member.id]?.[expense.id] ??
              expense.status ??
              "Unpaid") === "Paid",
        )
        .reduce(
          (paidSum, expense) => paidSum + memberShare(member.id, expense),
          0,
        ),
    0,
  );
  const outstanding = Math.max(totalExpenses - collected, 0);
  const sendEmailInvite = () => {
    if (!manager) return;
    const email = inviteEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setInviteError("Enter a valid email address.");
      return;
    }
    setInviteError("");
    const subject = encodeURIComponent(`Join ${household.name} on HouseShare`);
    const body = encodeURIComponent(
      `You are invited to join ${household.name} on HouseShare.\n\nOpen this invitation link or enter the code when you register:\n${household.inviteLink}\n\nInvitation code: ${household.inviteCode}`,
    );
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}`;
  };
  return (
    <MobileShell activeNav="household" onNav={onNav} title="Household">
      <div style={{ padding: "16px 20px 0" }}>
        <ScreenPrelude
          label="Shared Home"
          title={household.name}
          value={`${members.length} member${members.length === 1 ? "" : "s"}`}
          icon={Users}
        />
        {/* Household card */}
        <div
          style={{
            background: C.sidebar,
            borderRadius: 16,
            padding: "20px",
            marginBottom: 16,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <svg
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 160,
              height: 160,
              opacity: 0.16,
              pointerEvents: "none",
            }}
            viewBox="0 0 160 160"
          >
            <path
              d="M0 30H160M0 75H160M0 120H160M40 0V160M100 0V160"
              stroke={C.sidebarText}
              strokeWidth="1"
            />
          </svg>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "rgba(248,255,249,0.66)",
              fontFamily: "Outfit, sans-serif",
              marginBottom: 4,
            }}
          >
            HOUSEHOLD
          </div>
          <div
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: C.sidebarText,
              marginBottom: 4,
            }}
          >
            {household.name}
          </div>
          <div style={{ fontSize: 13, color: "rgba(248,255,249,0.66)" }}>
            {members.length} members · Est. March 2025
          </div>
          <div style={{ display: "flex", gap: -6, marginTop: 12 }}>
            {members.map((m, i) => (
              <div
                key={m.id}
                style={{
                  marginLeft: i > 0 ? -8 : 0,
                  border: `2px solid ${C.sidebar}`,
                  borderRadius: "50%",
                }}
              >
                <Avatar initials={m.avatar} color={m.color} size={28} />
              </div>
            ))}
          </div>
        </div>

        {manager && (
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
              INVITE A TENANT
            </div>
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 17,
                fontWeight: 900,
                color: C.text,
                marginTop: 3,
              }}
            >
              {household.inviteCode}
            </div>
            <div
              style={{
                fontSize: 11,
                color: C.muted,
                marginTop: 2,
                overflowWrap: "anywhere",
              }}
            >
              {household.inviteLink}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <input
                aria-label="Tenant invitation email"
                type="email"
                value={inviteEmail}
                onChange={(event) => {
                  setInviteEmail(event.target.value);
                  setInviteError("");
                }}
                placeholder="tenant@example.com"
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  padding: "10px 11px",
                  color: C.text,
                  background: C.card,
                  fontSize: 13,
                }}
              />
              <button
                onClick={sendEmailInvite}
                style={{
                  border: "none",
                  background: C.primary,
                  color: "#fff",
                  borderRadius: 10,
                  padding: "0 12px",
                  fontSize: 12,
                  fontWeight: 800,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Email invite
              </button>
            </div>
            {inviteError && (
              <div
                role="alert"
                style={{ color: C.unpaid, fontSize: 11, marginTop: 6 }}
              >
                {inviteError}
              </div>
            )}
            <div style={{ color: C.muted, fontSize: 11, marginTop: 7 }}>
              Opens your email app with the household link and code.
            </div>
          </div>
        )}

        {manager && pendingRequests.length > 0 && (
          <div
            style={{
              background: C.pendingBg,
              border: `1px solid ${C.pending}40`,
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <h3
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 15,
                fontWeight: 900,
                color: C.pending,
                margin: "0 0 10px",
              }}
            >
              Join Requests
            </h3>
            {pendingRequests.map((request) => {
              const newbie =
                accounts.find((m) => m.id === request.memberId) ?? members[0];
              return (
                <div
                  key={request.id}
                  style={{
                    background: C.card,
                    borderRadius: 14,
                    padding: 14,
                    marginTop: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 10,
                    }}
                  >
                    <Avatar
                      initials={newbie.avatar}
                      color={newbie.color}
                      size={38}
                    />
                    <div>
                      <div
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 14,
                          fontWeight: 900,
                          color: C.text,
                        }}
                      >
                        {newbie.name}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted }}>
                        Invite {request.inviteCode} · {request.submittedAt}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                      marginBottom: 10,
                    }}
                  >
                    <StatusBadge
                      status={
                        request.faceVerified ? "Paid" : "Pending Verification"
                      }
                    />
                    <StatusBadge
                      status={
                        request.idUploaded ? "Paid" : "Pending Verification"
                      }
                    />
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => onAcceptJoin(request.id)}
                      style={{
                        flex: 1,
                        border: `1.5px solid ${C.paid}`,
                        background: C.paidBg,
                        color: C.paid,
                        borderRadius: 12,
                        padding: "11px 0",
                        fontWeight: 900,
                        cursor: "pointer",
                      }}
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => onRejectJoin(request.id)}
                      style={{
                        flex: 1,
                        border: `1.5px solid ${C.unpaid}`,
                        background: C.unpaidBg,
                        color: C.unpaid,
                        borderRadius: 12,
                        padding: "11px 0",
                        fontWeight: 900,
                        cursor: "pointer",
                      }}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 16,
          }}
        >
          {[
            {
              label: "Total Expenses",
              value: peso(totalExpenses),
              Icon: Receipt,
            },
            { label: "Collected", value: peso(collected), Icon: CheckCircle2 },
            { label: "Outstanding", value: peso(outstanding), Icon: Clock },
            {
              label: "Members",
              value: `${members.length} Tenant${members.length === 1 ? "" : "s"}`,
              Icon: Users,
            },
          ].map((s) => (
            <div
              className="metric-card"
              key={s.label}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: "14px",
              }}
            >
              <div style={{ marginBottom: 6 }}>
                <s.Icon size={18} color={C.primary} strokeWidth={1.8} />
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 16,
                  fontWeight: 800,
                  color: C.text,
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: 11, color: C.muted }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Members */}
        <h3
          style={{
            fontFamily: "Outfit, sans-serif",
            fontSize: 15,
            fontWeight: 700,
            color: C.text,
            marginBottom: 10,
          }}
        >
          Members
        </h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginBottom: 16,
          }}
        >
          {members.map((m) => (
            <div
              className="member-card"
              key={m.id}
              onClick={() => {
                onSelectMember(m.id);
                onNav("member-detail");
              }}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                padding: "14px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar initials={m.avatar} color={m.color} size={42} />
                <div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 14,
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    {m.name}
                    {m.id === currentMember.id && (
                      <span
                        style={{
                          fontSize: 11,
                          color: C.primary,
                          fontWeight: 600,
                        }}
                      >
                        {" "}
                        (You)
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: C.muted }}>
                    {m.nick} · {m.role}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                {(() => {
                  const owed = memberOwed(m.id);
                  return owed > 0 ? (
                    <div>
                      <div
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 13,
                          fontWeight: 700,
                          color: C.unpaid,
                        }}
                      >
                        Owes {peso(owed)}
                      </div>
                      <StatusBadge status="Unpaid" />
                    </div>
                  ) : (
                    <StatusBadge status="Paid" />
                  );
                })()}
                {manager && m.id !== currentMember.id && (
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      if (
                        window.confirm(
                          `Remove ${m.nick} from ${household.name}? Their existing payment and expense records will be retained.`,
                        )
                      ) {
                        onRemoveMember(m.id);
                      }
                    }}
                    style={{
                      marginTop: 8,
                      border: `1px solid ${C.unpaid}`,
                      borderRadius: 8,
                      background: C.card,
                      color: C.unpaid,
                      padding: "6px 9px",
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Remove tenant
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {manager && formerMembers.length > 0 && (
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: 14,
              marginBottom: 16,
            }}
          >
            <h3
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 14,
                fontWeight: 800,
                color: C.text,
                margin: "0 0 10px",
              }}
            >
              Former tenants · Records retained
            </h3>
            {formerMembers.map((member) => (
              <div
                key={member.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "8px 0",
                  borderTop: `1px solid ${C.border}`,
                }}
              >
                <Avatar
                  initials={member.avatar}
                  color={member.color}
                  size={30}
                />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>
                    {member.name}
                  </div>
                  <div style={{ fontSize: 11, color: C.muted }}>
                    Prior expense and payment records are retained.
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Settings button */}
        <button
          className="expense-card"
          onClick={() => onNav("household-settings")}
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 14,
            padding: "14px 16px",
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            cursor: "pointer",
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: C.text,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Settings size={16} color={C.muted} strokeWidth={1.8} /> Household
            Settings
          </span>
          <span style={{ color: C.muted }}>→</span>
        </button>
      </div>
    </MobileShell>
  );
}
