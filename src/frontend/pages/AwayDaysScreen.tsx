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

export function AwayDaysScreen({
  onNav,
  currentMember,
  household,
  members,
  requests,
  manager,
  onSubmit,
  onResolve,
}: {
  onNav: (s: Screen) => void;
  currentMember: DemoMember;
  household: HouseholdRecord;
  members: DemoMember[];
  requests: AwayDayRequest[];
  manager: boolean;
  onSubmit: (startDate: string, endDate: string) => void;
  onResolve: (requestId: number, decision: "Approved" | "Rejected") => void;
}) {
  const [startDate, setStartDate] = useState("");
  const [duration, setDuration] = useState("1");
  const [error, setError] = useState("");
  const [browserAlertMessage, setBrowserAlertMessage] = useState("");
  const [browserAlertsEnabled, setBrowserAlertsEnabled] = useState(
    typeof Notification !== "undefined" &&
      Notification.permission === "granted",
  );
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const dayCount = Number(duration);
  const calculatedEndDate =
    startDate && Number.isInteger(dayCount) && dayCount > 0
      ? new Date(
          Date.UTC(
            Number(startDate.slice(0, 4)),
            Number(startDate.slice(5, 7)) - 1,
            Number(startDate.slice(8, 10)) + dayCount - 1,
          ),
        )
      : null;
  const endDate =
    calculatedEndDate && Number.isFinite(calculatedEndDate.getTime())
      ? calculatedEndDate.toISOString().slice(0, 10)
      : "";
  const householdRequests = requests
    .filter((request) => request.householdId === household.id)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
  const visibleRequests = manager
    ? householdRequests
    : householdRequests.filter(
        (request) => request.memberId === currentMember.id,
      );
  const pendingRequests = householdRequests.filter(
    (request) => request.status === "Pending",
  );

  const submitRequest = () => {
    if (manager) return;
    if (
      !startDate ||
      startDate < minDate ||
      !endDate ||
      !Number.isInteger(dayCount) ||
      dayCount < 1
    ) {
      setError("Choose a valid start date and a duration of at least one day.");
      return;
    }
    const overlaps = householdRequests.some(
      (request) =>
        request.memberId === currentMember.id &&
        request.status !== "Rejected" &&
        dateRangesOverlap(
          startDate,
          endDate,
          request.startDate,
          request.endDate,
        ),
    );
    if (overlaps) {
      setError(
        "These dates overlap an existing pending or approved request. Update that request before submitting another.",
      );
      return;
    }
    setError("");
    onSubmit(startDate, endDate);
    setStartDate("");
    setDuration("1");
  };
  const enableBrowserAlerts = async () => {
    if (typeof Notification === "undefined") {
      setBrowserAlertMessage(
        "Browser notifications are not supported here. The request will still appear in the in-app inbox.",
      );
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      const enabled = permission === "granted";
      setBrowserAlertsEnabled(enabled);
      setBrowserAlertMessage(
        enabled
          ? "Browser alerts are enabled while this app is open."
          : "Browser alerts were not enabled. Requests will still appear in the in-app inbox.",
      );
    } catch (notificationError) {
      setBrowserAlertMessage(
        notificationError instanceof Error
          ? `Could not enable browser alerts: ${notificationError.message}`
          : "Could not enable browser alerts. Requests will still appear in the in-app inbox.",
      );
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    border: `1px solid ${C.border}`,
    borderRadius: 10,
    padding: "11px 12px",
    background: C.card,
    color: C.text,
    fontSize: 14,
    boxSizing: "border-box",
  };

  return (
    <MobileShell
      activeNav="away-days"
      onNav={onNav}
      title="Away days"
      onBack={() => onNav("dashboard")}
    >
      <div style={{ padding: "18px 20px 0" }}>
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            padding: 18,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 8,
            }}
          >
            <CalendarDays size={20} color={C.primary} />
            <h2
              style={{
                margin: 0,
                fontFamily: "Outfit, sans-serif",
                fontSize: 17,
                fontWeight: 800,
                color: C.text,
              }}
            >
              {manager ? "Review away-day requests" : "Request away days"}
            </h2>
          </div>
          <p
            style={{
              margin: "0 0 16px",
              color: C.muted,
              fontSize: 13,
              lineHeight: 1.55,
            }}
          >
            {manager
              ? "Check each tenant's dates and approve only valid requests. Approved days are used in occupancy-based expense sharing."
              : `Choose when you will be away. ${members.find((member) => member.id === household.mainTenantId)?.nick ?? "The main tenant"} will review your request.`}
          </p>

          {!manager && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              <label style={{ fontSize: 12, fontWeight: 700, color: C.muted }}>
                First day away
                <input
                  aria-label="First day away"
                  type="date"
                  min={minDate}
                  value={startDate}
                  onChange={(event) => {
                    setStartDate(event.target.value);
                    setError("");
                  }}
                  style={{ ...inputStyle, display: "block", marginTop: 6 }}
                />
              </label>
              <label style={{ fontSize: 12, fontWeight: 700, color: C.muted }}>
                How many days?
                <input
                  aria-label="Away duration in days"
                  type="number"
                  min="1"
                  step="1"
                  value={duration}
                  onChange={(event) => {
                    setDuration(event.target.value);
                    setError("");
                  }}
                  style={{ ...inputStyle, display: "block", marginTop: 6 }}
                />
              </label>
              <div
                style={{ gridColumn: "1 / -1", color: C.muted, fontSize: 12 }}
              >
                {endDate
                  ? `Last day away: ${formatAwayDate(endDate)}`
                  : "Choose a start date to see the last day."}
              </div>
              {error && (
                <div
                  role="alert"
                  style={{
                    gridColumn: "1 / -1",
                    color: C.unpaid,
                    fontSize: 12,
                  }}
                >
                  {error}
                </div>
              )}
              <button
                onClick={submitRequest}
                style={{
                  gridColumn: "1 / -1",
                  background: C.primary,
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: 12,
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Send request to main tenant
              </button>
            </div>
          )}
        </div>

        {manager && pendingRequests.length > 0 && (
          <div
            style={{
              background: C.pendingBg,
              border: `1px solid ${C.border}`,
              borderRadius: 12,
              padding: "11px 14px",
              marginBottom: 14,
              color: C.pending,
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {pendingRequests.length} request
            {pendingRequests.length === 1 ? "" : "s"} waiting for your decision
          </div>
        )}
        {manager && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 12,
              padding: 12,
              marginBottom: 14,
            }}
          >
            <div style={{ color: C.muted, fontSize: 11, lineHeight: 1.4 }}>
              {browserAlertMessage ||
                "Get a browser alert when a tenant submits an away-day request."}
            </div>
            <button
              type="button"
              onClick={enableBrowserAlerts}
              disabled={browserAlertsEnabled}
              style={{
                border: "none",
                background: browserAlertsEnabled ? C.paidBg : C.primary,
                color: browserAlertsEnabled ? C.paid : "#fff",
                borderRadius: 9,
                padding: "9px 10px",
                fontSize: 11,
                fontWeight: 800,
                cursor: browserAlertsEnabled ? "default" : "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {browserAlertsEnabled ? "Alerts on" : "Enable alerts"}
            </button>
          </div>
        )}

        <h3
          style={{
            fontFamily: "Outfit, sans-serif",
            fontSize: 15,
            fontWeight: 800,
            color: C.text,
            margin: "18px 0 10px",
          }}
        >
          {manager ? "Household requests" : "My requests"}
        </h3>
        {visibleRequests.length === 0 ? (
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: 18,
              color: C.muted,
              fontSize: 13,
            }}
          >
            {manager
              ? "No away-day requests have been submitted."
              : "You have not requested any away days yet."}
          </div>
        ) : (
          visibleRequests.map((request) => {
            const requester = members.find(
              (member) => member.id === request.memberId,
            );
            const inclusiveDays =
              Math.floor(
                (Date.parse(`${request.endDate}T00:00:00Z`) -
                  Date.parse(`${request.startDate}T00:00:00Z`)) /
                  86400000,
              ) + 1;
            const statusColor =
              request.status === "Approved"
                ? C.paid
                : request.status === "Rejected"
                  ? C.unpaid
                  : C.pending;
            const statusBg =
              request.status === "Approved"
                ? C.paidBg
                : request.status === "Rejected"
                  ? C.unpaidBg
                  : C.pendingBg;
            return (
              <div
                key={request.id}
                style={{
                  background: C.card,
                  border: `1px solid ${C.border}`,
                  borderRadius: 14,
                  padding: 15,
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 10,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 14,
                        fontWeight: 800,
                        color: C.text,
                      }}
                    >
                      {manager ? (requester?.nick ?? "Tenant") : "Away request"}
                    </div>
                    <div style={{ marginTop: 5, fontSize: 13, color: C.muted }}>
                      {formatAwayDate(request.startDate)} –{" "}
                      {formatAwayDate(request.endDate)}
                    </div>
                    <div style={{ marginTop: 3, fontSize: 12, color: C.muted }}>
                      {inclusiveDays} day{inclusiveDays === 1 ? "" : "s"} ·
                      Requested {request.submittedAt}
                    </div>
                  </div>
                  <span
                    style={{
                      borderRadius: 20,
                      background: statusBg,
                      color: statusColor,
                      padding: "5px 9px",
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    {request.status}
                  </span>
                </div>
                {manager &&
                  request.status === "Pending" &&
                  request.memberId !== currentMember.id && (
                    <div style={{ display: "flex", gap: 8, marginTop: 13 }}>
                      <button
                        onClick={() => onResolve(request.id, "Approved")}
                        style={{
                          flex: 1,
                          background: C.primary,
                          color: "#fff",
                          border: "none",
                          borderRadius: 9,
                          padding: 10,
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onResolve(request.id, "Rejected")}
                        style={{
                          flex: 1,
                          background: C.card,
                          color: C.unpaid,
                          border: `1px solid ${C.unpaid}`,
                          borderRadius: 9,
                          padding: 10,
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        Reject
                      </button>
                    </div>
                  )}
              </div>
            );
          })
        )}
      </div>
    </MobileShell>
  );
}
