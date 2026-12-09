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

export function AddExpenseScreen({
  onNav,
  currentMember,
  members,
  household,
  awayDayRequests,
  onAddExpense,
}: {
  onNav: (s: Screen) => void;
  currentMember: DemoMember;
  members: DemoMember[];
  household: HouseholdRecord;
  awayDayRequests: AwayDayRequest[];
  onAddExpense: (expense: {
    name: string;
    category: string;
    total: number;
    due: string;
    period: string;
    method: string;
    billingType: "Monthly" | "One-time";
    Icon: typeof Home;
    shares: Record<number, number>;
  }) => void;
}) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Electricity");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [method, setMethod] = useState("Equal Split");
  const [billingType, setBillingType] = useState<"Monthly" | "One-time">(
    "Monthly",
  );
  const [customAmounts, setCustomAmounts] = useState<Record<number, string>>(
    {},
  );
  const [percentages, setPercentages] = useState<Record<number, string>>({});
  const [selectedMemberIds, setSelectedMemberIds] = useState<number[]>(
    members.map((member) => member.id),
  );
  const [expenseError, setExpenseError] = useState("");
  const validateExpense = () => {
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0)
      return "Enter an amount greater than zero.";
    if (!/^\d+(\.\d{1,2})?$/.test(amount.trim()))
      return "Use no more than two decimal places for the amount.";
    if (!dueDate || !Number.isFinite(new Date(`${dueDate}T00:00:00`).getTime()))
      return "Choose a valid due date.";
    return "";
  };
  const categories = [
    "Rent",
    "Electricity",
    "Water",
    "Internet",
    "Groceries",
    "Household Supplies",
    "Other",
  ];
  const methods = [
    "Equal Split",
    "Custom Amount",
    "Percentage",
    "Selected Members",
    "Occupancy-Based",
  ];
  const manager = household.mainTenantId === currentMember.id;
  const expenseIcon =
    category === "Rent"
      ? Home
      : category === "Electricity"
        ? Zap
        : category === "Water"
          ? Droplets
          : category === "Internet"
            ? Wifi
            : category === "Groceries" || category === "Household Supplies"
              ? ShoppingBasket
              : Receipt;
  const parsedAmount = Number(amount) || 0;
  const displayDue = dueDate
    ? new Date(`${dueDate}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Set due date";
  const expenseMonth = dueDate ? new Date(`${dueDate}T00:00:00`) : new Date();
  const defaultExpenseName = `${expenseMonth.toLocaleDateString("en-US", { month: "long" })} ${category}`;
  const cycleYear = expenseMonth.getFullYear();
  const cycleMonth = expenseMonth.getMonth();
  const cycleDays = new Date(cycleYear, cycleMonth + 1, 0).getDate();
  const awayDays = members.reduce<Record<number, number>>((acc, member) => {
    acc[member.id] =
      billingType === "Monthly"
        ? awayDayRequests
            .filter(
              (request) =>
                request.householdId === household.id &&
                request.memberId === member.id &&
                request.status === "Approved",
            )
            .reduce(
              (sum, request) =>
                sum + countAwayDaysInMonth(request, cycleYear, cycleMonth),
              0,
            )
        : 0;
    return acc;
  }, {});
  const hasAwayDays = Object.values(awayDays).some((days) => days > 0);
  const effectiveMethod =
    hasAwayDays && method === "Equal Split" ? "Occupancy-Based" : method;
  const equalShare =
    members.length > 0 ? parsedAmount / members.length : parsedAmount;
  const occupancyWeights = members.map((member) =>
    Math.max(cycleDays - (awayDays[member.id] ?? 0), 0),
  );
  const totalOccupancyWeight = occupancyWeights.reduce(
    (sum, weight) => sum + weight,
    0,
  );
  const selectedMembers = members.filter((member) =>
    selectedMemberIds.includes(member.id),
  );
  const percentageTotal = members.reduce(
    (sum, member) => sum + (Number(percentages[member.id]) || 0),
    0,
  );
  const customAmountTotal = members.reduce(
    (sum, member) => sum + (Number(customAmounts[member.id]) || 0),
    0,
  );
  const validateSharing = () => {
    const invalidCustomAmount = Object.values(customAmounts).some(
      (value) =>
        value !== "" && (!Number.isFinite(Number(value)) || Number(value) < 0),
    );
    const invalidPercentage = Object.values(percentages).some(
      (value) =>
        value !== "" &&
        (!Number.isFinite(Number(value)) ||
          Number(value) < 0 ||
          Number(value) > 100),
    );
    if (method === "Custom Amount" && invalidCustomAmount)
      return "Member amounts must be valid non-negative values.";
    if (method === "Percentage" && invalidPercentage)
      return "Member percentages must be between 0 and 100.";
    if (
      method === "Custom Amount" &&
      Math.abs(customAmountTotal - parsedAmount) > 0.01
    ) {
      return "Custom amounts must add up to the total expense.";
    }
    if (method === "Percentage" && Math.abs(percentageTotal - 100) > 0.01) {
      return "Member percentages must add up to 100%.";
    }
    if (method === "Selected Members" && selectedMembers.length === 0) {
      return "Select at least one member to share this expense.";
    }
    return "";
  };
  const computedShares = members.reduce<Record<number, number>>(
    (acc, member) => {
      if (effectiveMethod === "Custom Amount") {
        acc[member.id] =
          Math.round((Number(customAmounts[member.id]) || 0) * 100) / 100;
        return acc;
      }
      if (effectiveMethod === "Percentage") {
        acc[member.id] =
          Math.round(
            parsedAmount * ((Number(percentages[member.id]) || 0) / 100) * 100,
          ) / 100;
        return acc;
      }
      if (effectiveMethod === "Selected Members") {
        acc[member.id] =
          selectedMemberIds.includes(member.id) && selectedMembers.length > 0
            ? Math.round((parsedAmount / selectedMembers.length) * 100) / 100
            : 0;
        return acc;
      }
      if (effectiveMethod !== "Occupancy-Based" || totalOccupancyWeight === 0) {
        acc[member.id] = Math.round(equalShare * 100) / 100;
        return acc;
      }
      const memberWeight = Math.max(cycleDays - (awayDays[member.id] ?? 0), 0);
      acc[member.id] =
        Math.round(parsedAmount * (memberWeight / totalOccupancyWeight) * 100) /
        100;
      return acc;
    },
    {},
  );

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "13px 14px",
    borderRadius: 12,
    border: `1.5px solid ${C.border}`,
    fontSize: 15,
    fontFamily: "Inter, sans-serif",
    background: C.card,
    color: C.text,
    outline: "none",
    boxSizing: "border-box",
  };

  if (!manager) {
    return (
      <MobileShell
        activeNav="expenses"
        onNav={onNav}
        title="Add Expense"
        onBack={() => onNav("expenses")}
      >
        <div style={{ padding: "28px 20px 0" }}>
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 18,
              padding: "28px 20px",
              textAlign: "center",
              boxShadow: C.shadow,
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
              Only the main tenant can add expenses, calculate shares, and
              assign household bills.
            </p>
            <button
              onClick={() => onNav("expenses")}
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
              Back to Expenses
            </button>
          </div>
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell
      activeNav="expenses"
      onNav={onNav}
      title={`Add Expense`}
      onBack={() => (step > 1 ? setStep(step - 1) : onNav("expenses"))}
    >
      {/* Step indicator */}
      <div style={{ padding: "12px 20px 0" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                background: s <= step ? C.primary : C.border,
              }}
            />
          ))}
        </div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: C.muted,
            fontFamily: "Outfit, sans-serif",
            marginBottom: 16,
          }}
        >
          STEP {step} OF 4 —{" "}
          {
            ["EXPENSE INFO", "COST SHARING", "OCCUPANCY DAYS", "REVIEW"][
              step - 1
            ]
          }
        </p>

        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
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
                Expense Name
              </label>
              <input
                aria-label="Expense name"
                className="auth-input"
                style={inputStyle}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={`e.g. ${defaultExpenseName}`}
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
                Category
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {categories.map((c) => (
                  <button
                    className="filter-pill"
                    key={c}
                    onClick={() => setCategory(c)}
                    aria-pressed={category === c}
                    style={{
                      padding: "7px 12px",
                      borderRadius: 20,
                      border: `1.5px solid ${category === c ? C.primary : C.border}`,
                      background: category === c ? C.primaryLight : C.card,
                      color: category === c ? C.primary : C.muted,
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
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
                Expense frequency
              </label>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                }}
              >
                {(["Monthly", "One-time"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={billingType === type}
                    onClick={() => setBillingType(type)}
                    style={{
                      border: `1.5px solid ${billingType === type ? C.primary : C.border}`,
                      borderRadius: 10,
                      padding: 11,
                      background:
                        billingType === type ? C.primaryLight : C.card,
                      color: billingType === type ? C.primary : C.muted,
                      fontFamily: "Outfit, sans-serif",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 5 }}>
                {billingType === "Monthly"
                  ? "Repeats each billing cycle, and payment status resets monthly."
                  : "Charged once; remains in the expense list across billing cycles."}
              </div>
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
                Total Amount (₱)
              </label>
              <input
                aria-label="Total amount in pesos"
                aria-describedby={
                  expenseError ? "expense-form-error" : undefined
                }
                className="auth-input"
                style={inputStyle}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                type="number"
                min="0.01"
                step="0.01"
                inputMode="decimal"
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
                Due Date
              </label>
              <input
                aria-label="Expense due date"
                aria-describedby={
                  expenseError ? "expense-form-error" : undefined
                }
                className="auth-input"
                style={inputStyle}
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={{ color: C.muted, fontSize: 13, marginBottom: 4 }}>
              Choose how the cost will be split among household members.
            </p>
            {methods.map((m) => (
              <button
                className="choice-card"
                key={m}
                onClick={() => setMethod(m)}
                aria-pressed={method === m}
                style={{
                  padding: "14px 16px",
                  borderRadius: 12,
                  border: `1.5px solid ${method === m ? C.primary : C.border}`,
                  background: method === m ? C.primaryLight : C.card,
                  cursor: "pointer",
                  textAlign: "left",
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
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    {m}
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                    {m === "Equal Split" &&
                      "Total divided equally among all members"}
                    {m === "Custom Amount" &&
                      "Manually specify each member's amount"}
                    {m === "Percentage" && "Each member pays a set percentage"}
                    {m === "Selected Members" &&
                      "Only selected members share this expense"}
                    {m === "Occupancy-Based" &&
                      "Split based on days present in the household"}
                  </div>
                </div>
                {method === m && (
                  <span style={{ color: C.primary, fontSize: 18 }}>✓</span>
                )}
              </button>
            ))}
            {method === "Custom Amount" &&
              members.map((member) => (
                <label
                  key={member.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 10,
                    padding: 11,
                    color: C.text,
                    fontSize: 13,
                  }}
                >
                  {member.nick}
                  <input
                    aria-label={`${member.nick} custom expense amount`}
                    type="number"
                    min="0"
                    step="0.01"
                    value={customAmounts[member.id] ?? ""}
                    onChange={(event) =>
                      setCustomAmounts((previous) => ({
                        ...previous,
                        [member.id]: event.target.value,
                      }))
                    }
                    style={{
                      width: 120,
                      border: `1px solid ${C.border}`,
                      borderRadius: 8,
                      padding: 8,
                      background: C.card,
                      color: C.text,
                    }}
                  />
                </label>
              ))}
            {method === "Percentage" &&
              members.map((member) => (
                <label
                  key={member.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 10,
                    padding: 11,
                    color: C.text,
                    fontSize: 13,
                  }}
                >
                  {member.nick}
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <input
                      aria-label={`${member.nick} expense percentage`}
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={percentages[member.id] ?? ""}
                      onChange={(event) =>
                        setPercentages((previous) => ({
                          ...previous,
                          [member.id]: event.target.value,
                        }))
                      }
                      style={{
                        width: 88,
                        border: `1px solid ${C.border}`,
                        borderRadius: 8,
                        padding: 8,
                        background: C.card,
                        color: C.text,
                      }}
                    />
                    <span style={{ color: C.muted }}>%</span>
                  </div>
                </label>
              ))}
            {method === "Selected Members" && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                }}
              >
                {members.map((member) => {
                  const selected = selectedMemberIds.includes(member.id);
                  return (
                    <button
                      key={member.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        setSelectedMemberIds((previous) =>
                          selected
                            ? previous.filter((id) => id !== member.id)
                            : [...previous, member.id],
                        )
                      }
                      style={{
                        border: `1px solid ${selected ? C.primary : C.border}`,
                        borderRadius: 10,
                        background: selected ? C.primaryLight : C.card,
                        color: selected ? C.primary : C.muted,
                        padding: 11,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {selected ? "✓ " : ""}
                      {member.nick}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <p style={{ color: C.muted, fontSize: 13, marginBottom: 16 }}>
              Approved away-day requests for{" "}
              {expenseMonth.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}{" "}
              are used for occupancy-based sharing.
            </p>
            {members.length === 0 ? (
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
                No approved household members yet. Only accepted tenants are
                included in occupancy calculations.
              </div>
            ) : (
              members.map((m) => (
                <div
                  key={m.id}
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: "14px 16px",
                    marginBottom: 10,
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
                    <Avatar initials={m.avatar} color={m.color} size={32} />
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 14,
                        fontWeight: 600,
                        color: C.text,
                      }}
                    >
                      {m.nick}
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: C.muted }}>
                    Approved away days this month:{" "}
                    <strong
                      style={{
                        color: (awayDays[m.id] ?? 0) > 0 ? C.primary : C.text,
                      }}
                    >
                      {awayDays[m.id] ?? 0} day
                      {(awayDays[m.id] ?? 0) === 1 ? "" : "s"}
                    </strong>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {step === 4 && (
          <div>
            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: "18px",
                marginBottom: 14,
              }}
            >
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.text,
                  marginBottom: 14,
                }}
              >
                Review Expense
              </h3>
              {[
                { label: "Expense Name", value: name || defaultExpenseName },
                { label: "Category", value: category },
                { label: "Total Amount", value: peso(parsedAmount) },
                { label: "Sharing Method", value: effectiveMethod },
                { label: "Due Date", value: displayDue },
                {
                  label: "Members",
                  value:
                    members.map((m) => m.nick).join(", ") || currentMember.nick,
                },
              ].map((r) => (
                <div
                  key={r.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: `1px solid ${C.border}`,
                  }}
                >
                  <span style={{ fontSize: 13, color: C.muted }}>
                    {r.label}
                  </span>
                  <span
                    style={{ fontSize: 13, fontWeight: 600, color: C.text }}
                  >
                    {r.value}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: "18px",
                marginBottom: 16,
              }}
            >
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.text,
                  marginBottom: 12,
                }}
              >
                Calculated Shares
              </h3>
              {members.map((m) => (
                <div
                  key={m.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 0",
                    borderBottom: `1px solid ${C.border}`,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <Avatar initials={m.avatar} color={m.color} size={26} />
                    <span style={{ fontSize: 13, color: C.text }}>
                      {m.nick}
                    </span>
                    {effectiveMethod === "Occupancy-Based" && (
                      <span style={{ fontSize: 11, color: C.muted }}>
                        {Math.max(cycleDays - (awayDays[m.id] ?? 0), 0)} days
                        present
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 14,
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    {peso(computedShares[m.id] ?? 0)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {expenseError && (
          <p
            id="expense-form-error"
            role="alert"
            style={{ color: C.unpaid, fontSize: 13, marginTop: 16 }}
          >
            {expenseError}
          </p>
        )}
        <button
          className="primary-action"
          onClick={() => {
            const error = validateExpense();
            setExpenseError(error);
            if (error) {
              setStep(1);
              return;
            }
            if (step === 2) {
              const sharingError = validateSharing();
              setExpenseError(sharingError);
              if (sharingError) return;
            }
            if (step < 4) setStep(step + 1);
            else {
              onAddExpense({
                name: name || defaultExpenseName,
                category,
                total: parsedAmount,
                due: displayDue,
                period: expenseMonth.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                }),
                method: effectiveMethod,
                billingType,
                Icon: expenseIcon,
                shares: computedShares,
              });
              onNav("expenses");
            }
          }}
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
            marginTop: 20,
            marginBottom: 12,
          }}
        >
          {step < 4 ? "Continue →" : "✓ Confirm Expense"}
        </button>
      </div>
    </MobileShell>
  );
}
