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

export function MakePaymentScreen({
  onNav,
  expense,
  onSubmit,
  linkedSources,
  onLinkSource,
  mode = "payment",
  reviewerName = "the main tenant",
}: {
  onNav: (s: Screen) => void;
  expense: ExpenseRecord;
  onSubmit: (method: string) => void;
  linkedSources: LinkedFundingSource[];
  onLinkSource: (source: LinkedFundingSource) => void;
  mode?: "payment" | "link-only";
  reviewerName?: string;
}) {
  const [method, setMethod] = useState("GCash");
  const [proofPreview, setProofPreview] = useState(false);
  const [showBanks, setShowBanks] = useState(false);
  const [bankHolder, setBankHolder] = useState("");
  const [bankNumber, setBankNumber] = useState("");
  const [bankLinkStatus, setBankLinkStatus] = useState<
    "idle" | "linked" | "declined" | "duplicate"
  >("idle");
  const [selectedSourceId, setSelectedSourceId] = useState("");
  const [pendingLinkSource, setPendingLinkSource] =
    useState<LinkedFundingSource | null>(null);
  const [linkSheetStep, setLinkSheetStep] = useState<
    "closed" | "confirm" | "redirect" | "success"
  >("closed");
  const linkDialogRef = useRef<HTMLDivElement>(null);
  const linkDialogOpen = linkSheetStep !== "closed";
  useEffect(() => {
    if (!linkDialogOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusable = () =>
      Array.from(
        linkDialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], input:not(:disabled), select, textarea, [tabindex="0"]',
        ) ?? [],
      );
    const frame = requestAnimationFrame(() =>
      (focusable()[0] ?? linkDialogRef.current)?.focus(),
    );
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setPendingLinkSource(null);
        setLinkSheetStep("closed");
      }
      if (event.key === "Tab") {
        const items = focusable();
        const first = items[0];
        const last = items[items.length - 1];
        if (!first) {
          event.preventDefault();
          linkDialogRef.current?.focus();
        } else if (
          event.shiftKey &&
          (document.activeElement === first ||
            !linkDialogRef.current?.contains(document.activeElement))
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === last ||
            !linkDialogRef.current?.contains(document.activeElement))
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKey);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [linkDialogOpen]);
  useEffect(() => {
    if (
      linkDialogOpen &&
      !linkDialogRef.current?.contains(document.activeElement)
    )
      linkDialogRef.current?.focus();
  }, [linkSheetStep, linkDialogOpen]);
  const exp = expense;

  const isCash = method === "Cash";
  const isBank = BANK_METHODS.some((b) => b.id === method);
  const selectedBank = BANK_METHODS.find((b) => b.id === method);
  const selectedLinkedSource = linkedSources.find(
    (source) => source.id === selectedSourceId,
  );
  const linkedForSelectedBank = selectedBank
    ? linkedSources.filter((source) => source.bankId === selectedBank.id)
    : [];
  const needsProof = !isCash;
  const canSubmit =
    !isBank || Boolean(selectedLinkedSource) || bankLinkStatus === "linked";
  const linkOnly = mode === "link-only";

  const formatAccountNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const fingerprintAccount = (bankId: string, digits: string) => {
    let hash = 0;
    for (const char of `${bankId}:${digits}`) {
      hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    }
    return hash.toString(16);
  };

  const selectMethod = (id: string) => {
    setMethod(id);
    setShowBanks(false);
    setBankLinkStatus("idle");
    setBankHolder("");
    setBankNumber("");
    setSelectedSourceId("");
    setPendingLinkSource(null);
    setLinkSheetStep("closed");
  };

  const verifyBankLink = () => {
    if (!selectedBank) return;
    const digits = bankNumber.replace(/\D/g, "");
    const fingerprint = fingerprintAccount(selectedBank.id, digits);
    const isDuplicate = linkedSources.some(
      (source) =>
        source.bankId === selectedBank.id && source.fingerprint === fingerprint,
    );
    const accepted =
      bankHolder.trim().length >= 3 &&
      digits.length === 16 &&
      !digits.endsWith("0000");

    if (isDuplicate) {
      setBankLinkStatus("duplicate");
      setSelectedSourceId("");
      return;
    }

    if (!accepted) {
      setBankLinkStatus("declined");
      setSelectedSourceId("");
      return;
    }

    const source = {
      id: `${selectedBank.id}-${digits.slice(-4)}-${Date.now()}`,
      bankId: selectedBank.id,
      label: selectedBank.label,
      holder: bankHolder.trim(),
      last4: digits.slice(-4),
      fingerprint,
      source: "Secure platform link prototype",
    };
    setPendingLinkSource(source);
    setLinkSheetStep("confirm");
  };

  const approvePlatformLink = () => {
    setLinkSheetStep("success");
  };

  const finishPlatformLink = () => {
    if (!pendingLinkSource) return;
    onLinkSource(pendingLinkSource);
    setSelectedSourceId(pendingLinkSource.id);
    setBankLinkStatus("linked");
    setBankHolder("");
    setBankNumber("");
    setPendingLinkSource(null);
    setLinkSheetStep("closed");
    if (linkOnly) onNav("profile");
  };

  const closeLinkSheet = () => {
    setPendingLinkSource(null);
    setLinkSheetStep("closed");
  };

  const submit = () => {
    if (isBank && !selectedLinkedSource) {
      verifyBankLink();
      return;
    }
    const source = selectedLinkedSource;
    onSubmit(source ? `${source.label} ending ${source.last4}` : method);
  };

  return (
    <MobileShell
      activeNav={linkOnly ? "notifications" : "payments"}
      onNav={onNav}
      title={linkOnly ? "Link Account" : "Make Payment"}
      onBack={() => onNav(linkOnly ? "profile" : "payments")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        {linkOnly ? (
          <ScreenPrelude
            label="Billing Setup"
            title="Link a payment account"
            value={`${linkedSources.length} linked`}
            icon={CreditCard}
          />
        ) : (
          <div
            className="payment-hero panel-orbit"
            style={{
              background: C.primaryLight,
              borderRadius: 16,
              padding: "18px",
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: C.muted,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              YOU NEED TO PAY
            </div>
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 32,
                fontWeight: 800,
                color: C.primary,
                margin: "6px 0 4px",
              }}
            >
              {peso(exp.myShare)}
            </div>
            <div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>
              {exp.name} · Due {exp.due}
            </div>
          </div>
        )}

        {/* E-wallets */}
        {!linkOnly && (
          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: C.muted,
                display: "block",
                marginBottom: 10,
                fontFamily: "Outfit, sans-serif",
                letterSpacing: 0.4,
              }}
            >
              E-WALLETS
            </label>
            <div style={{ display: "flex", gap: 10 }}>
              {PAYMENT_METHODS.map(
                ({ id, label, Logo, logoUrl, fallback, fallbackBg }) => {
                  const active = method === id;
                  return (
                    <button
                      className="choice-card"
                      key={id}
                      onClick={() => selectMethod(id)}
                      style={{
                        flex: 1,
                        padding: "12px 6px 10px",
                        borderRadius: 14,
                        border: `2px solid ${active ? C.primary : C.border}`,
                        background: active ? C.primaryLight : C.card,
                        cursor: "pointer",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                        transition: "border-color 0.15s",
                      }}
                    >
                      {Logo ? (
                        <Logo />
                      ) : (
                        <BrandLogo
                          src={logoUrl}
                          alt={`${label} logo`}
                          fallback={fallback}
                          fallbackBg={fallbackBg}
                          size={36}
                        />
                      )}
                      <span
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 11,
                          fontWeight: 700,
                          color: active ? C.primary : C.muted,
                        }}
                      >
                        {label}
                      </span>
                    </button>
                  );
                },
              )}
            </div>
          </div>
        )}

        {/* Bank Transfer */}
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: C.muted,
              display: "block",
              marginBottom: 10,
              fontFamily: "Outfit, sans-serif",
              letterSpacing: 0.4,
            }}
          >
            BANK TRANSFER
          </label>
          <div
            className="choice-card"
            onClick={() => setShowBanks(!showBanks)}
            role="button"
            tabIndex={0}
            aria-label={
              selectedBank
                ? `Change bank: ${selectedBank.label}`
                : "Select Bank"
            }
            aria-expanded={showBanks}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setShowBanks((open) => !open);
              }
            }}
            style={{
              background: isBank ? C.primaryLight : C.card,
              border: `2px solid ${isBank ? C.primary : C.border}`,
              borderRadius: 14,
              padding: "13px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {selectedBank ? (
                <BrandLogo
                  src={selectedBank.logoUrl}
                  alt={`${selectedBank.label} logo`}
                  fallback={selectedBank.fallback}
                  fallbackBg={selectedBank.bg}
                  fallbackColor={selectedBank.text}
                  size={36}
                />
              ) : (
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: C.border,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Building2 size={18} color={C.muted} strokeWidth={1.8} />
                </div>
              )}
              <div>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    color: isBank ? C.primary : C.text,
                  }}
                >
                  {selectedBank ? selectedBank.label : "Select Bank"}
                </div>
                <div style={{ fontSize: 11, color: C.muted }}>
                  BDO, BPI, Landbank, UnionBank +more
                </div>
              </div>
            </div>
            <ChevronRight
              size={16}
              color={C.muted}
              style={{
                transform: showBanks ? "rotate(90deg)" : "none",
                transition: "transform 0.2s",
              }}
            />
          </div>

          {showBanks && (
            <div
              className="expense-card"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 14,
                marginTop: 8,
                overflow: "hidden",
              }}
            >
              {BANK_METHODS.map((bank, i) => (
                <div
                  className="activity-row"
                  key={bank.id}
                  onClick={() => selectMethod(bank.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={bank.label}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      selectMethod(bank.id);
                    }
                  }}
                  style={{
                    padding: "12px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    cursor: "pointer",
                    background:
                      method === bank.id ? C.primaryLight : "transparent",
                    borderBottom:
                      i < BANK_METHODS.length - 1
                        ? `1px solid ${C.border}`
                        : "none",
                  }}
                >
                  <BrandLogo
                    src={bank.logoUrl}
                    alt={`${bank.label} logo`}
                    fallback={bank.fallback}
                    fallbackBg={bank.bg}
                    fallbackColor={bank.text}
                    size={36}
                  />
                  <span
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      color: C.text,
                    }}
                  >
                    {bank.label}
                  </span>
                  {method === bank.id && (
                    <CheckCircle2
                      size={16}
                      color={C.primary}
                      style={{ marginLeft: "auto" }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {selectedBank && linkedForSelectedBank.length > 0 && (
            <div style={{ marginTop: 10 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: C.muted,
                  fontFamily: "Outfit, sans-serif",
                  letterSpacing: 0.4,
                  marginBottom: 8,
                }}
              >
                LINKED ACCOUNTS
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {linkedForSelectedBank.map((source) => {
                  const active = selectedSourceId === source.id;
                  return (
                    <button
                      key={source.id}
                      onClick={() => {
                        setSelectedSourceId(source.id);
                        setBankLinkStatus("idle");
                        setBankHolder("");
                        setBankNumber("");
                      }}
                      className="choice-card"
                      style={{
                        background: active ? C.primaryLight : C.card,
                        border: `1.5px solid ${active ? C.primary : C.border}`,
                        borderRadius: 14,
                        padding: "12px 14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <BrandLogo
                          src={selectedBank.logoUrl}
                          alt={`${source.label} logo`}
                          fallback={selectedBank.fallback}
                          fallbackBg={selectedBank.bg}
                          fallbackColor={selectedBank.text}
                          size={34}
                        />
                        <div>
                          <div
                            style={{
                              fontFamily: "Outfit, sans-serif",
                              fontSize: 13,
                              fontWeight: 800,
                              color: active ? C.primary : C.text,
                            }}
                          >
                            {source.label} •••• {source.last4}
                          </div>
                          <div style={{ fontSize: 11, color: C.muted }}>
                            {source.holder}
                          </div>
                        </div>
                      </div>
                      {active && <CheckCircle2 size={18} color={C.primary} />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {selectedBank && (
            <div
              className="expense-card"
              style={{
                background: C.card,
                border: `1px solid ${bankLinkStatus === "declined" ? C.unpaid : bankLinkStatus === "linked" ? C.paid : C.border}`,
                borderRadius: 16,
                padding: 16,
                marginTop: 10,
                boxShadow: C.shadow,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <BrandLogo
                    src={selectedBank.logoUrl}
                    alt={`${selectedBank.label} logo`}
                    fallback={selectedBank.fallback}
                    fallbackBg={selectedBank.bg}
                    fallbackColor={selectedBank.text}
                    size={38}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 14,
                        fontWeight: 800,
                        color: C.text,
                      }}
                    >
                      {linkedForSelectedBank.length > 0
                        ? `Add another ${selectedBank.label} account`
                        : `Link ${selectedBank.label}`}
                    </div>
                    <div style={{ fontSize: 11, color: C.muted }}>
                      Verify funding source before payment
                    </div>
                  </div>
                </div>
                {bankLinkStatus === "linked" && (
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: C.paid,
                      background: C.paidBg,
                      borderRadius: 999,
                      padding: "5px 9px",
                    }}
                  >
                    Linked
                  </span>
                )}
              </div>

              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: C.muted,
                      display: "block",
                      marginBottom: 6,
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    ACCOUNT HOLDER
                  </label>
                  <input
                    className="auth-input"
                    value={bankHolder}
                    onChange={(e) => {
                      setBankHolder(e.target.value);
                      setBankLinkStatus("idle");
                    }}
                    placeholder="Name on account"
                    autoComplete="cc-name"
                    style={{ fontSize: 14 }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: C.muted,
                      display: "block",
                      marginBottom: 6,
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    BANK ACCOUNT NUMBER
                  </label>
                  <input
                    className="auth-input"
                    value={bankNumber}
                    onChange={(e) => {
                      setBankNumber(formatAccountNumber(e.target.value));
                      setBankLinkStatus("idle");
                    }}
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="XXXX XXXX XXXX XXXX"
                    style={{ fontSize: 14, letterSpacing: 0.4 }}
                  />
                </div>

                {bankLinkStatus === "linked" && selectedLinkedSource && (
                  <div
                    style={{
                      background: C.paidBg,
                      border: `1px solid ${C.paid}40`,
                      borderRadius: 12,
                      padding: "10px 12px",
                      color: C.paid,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 800,
                      }}
                    >
                      {selectedLinkedSource.label} linked
                    </div>
                    <div style={{ fontSize: 12, marginTop: 2 }}>
                      {selectedLinkedSource.holder} · ••••{" "}
                      {selectedLinkedSource.last4} ·{" "}
                      {selectedLinkedSource.source}
                    </div>
                  </div>
                )}

                {bankLinkStatus === "declined" && (
                  <div
                    style={{
                      background: C.unpaidBg,
                      border: `1px solid ${C.unpaid}40`,
                      borderRadius: 12,
                      padding: "10px 12px",
                      color: C.unpaid,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 800,
                      }}
                    >
                      Card declined
                    </div>
                    <div style={{ fontSize: 12, marginTop: 2 }}>
                      Enter the account holder and a valid 16-digit bank account
                      number.
                    </div>
                  </div>
                )}

                {bankLinkStatus === "duplicate" && (
                  <div
                    style={{
                      background: C.unpaidBg,
                      border: `1px solid ${C.unpaid}40`,
                      borderRadius: 12,
                      padding: "10px 12px",
                      color: C.unpaid,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: 13,
                        fontWeight: 800,
                      }}
                    >
                      Duplicate account
                    </div>
                    <div style={{ fontSize: 12, marginTop: 2 }}>
                      This bank account number is already linked for{" "}
                      {selectedBank.label}. Choose it from Linked Accounts or
                      enter a different number.
                    </div>
                  </div>
                )}

                <button
                  onClick={verifyBankLink}
                  style={{
                    background:
                      bankLinkStatus === "linked" ? C.paidBg : C.primary,
                    color: bankLinkStatus === "linked" ? C.paid : "#fff",
                    border:
                      bankLinkStatus === "linked"
                        ? `1.5px solid ${C.paid}60`
                        : "none",
                    borderRadius: 12,
                    padding: "12px 0",
                    fontSize: 14,
                    fontWeight: 800,
                    cursor: "pointer",
                    fontFamily: "Outfit, sans-serif",
                  }}
                >
                  {bankLinkStatus === "linked"
                    ? "Update Linked Account"
                    : "Verify & Link Bank"}
                </button>
              </div>
            </div>
          )}
        </div>

        {!linkOnly && needsProof && (
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: C.muted,
                display: "block",
                marginBottom: 10,
                fontFamily: "Outfit, sans-serif",
                letterSpacing: 0.4,
              }}
            >
              UPLOAD PAYMENT PROOF
            </label>
            <div
              className="upload-card"
              onClick={() => setProofPreview(!proofPreview)}
              style={{
                background: proofPreview ? C.paidBg : C.card,
                border: `2px dashed ${proofPreview ? C.paid : C.border}`,
                borderRadius: 14,
                padding: "24px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              {proofPreview ? (
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginBottom: 8,
                    }}
                  >
                    <CheckCircle2 size={32} color={C.paid} />
                  </div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 14,
                      fontWeight: 600,
                      color: C.paid,
                    }}
                  >
                    {method.toLowerCase()}_receipt_sept.jpg
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
                    Tap to change
                  </div>
                </div>
              ) : (
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginBottom: 8,
                    }}
                  >
                    <Upload size={28} color={C.muted} strokeWidth={1.5} />
                  </div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 14,
                      fontWeight: 600,
                      color: C.text,
                    }}
                  >
                    Upload Payment Proof
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
                    Take Photo · Upload Image · Choose File
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {!linkOnly && (
          <button
            onClick={submit}
            style={{
              background: canSubmit ? C.primary : C.muted,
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
              opacity: canSubmit ? 1 : 0.75,
            }}
          >
            {isBank && !canSubmit ? "Verify Bank First" : "Submit Payment"}
          </button>
        )}
        {!linkOnly && (
          <p style={{ textAlign: "center", fontSize: 12, color: C.muted }}>
            {isBank && selectedLinkedSource
              ? `Payment source selected: ${selectedLinkedSource.label} ending ${selectedLinkedSource.last4}.`
              : `Your payment will be reviewed by ${reviewerName}, the main tenant.`}
          </p>
        )}
      </div>

      {pendingLinkSource && selectedBank && linkSheetStep !== "closed" && (
        <div
          className="account-link-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(8, 24, 20, 0.34)",
            zIndex: 300,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            padding: 16,
          }}
          onClick={closeLinkSheet}
        >
          <div
            className="account-link-sheet"
            ref={linkDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Link ${selectedBank.label}`}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 392,
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: "22px 22px 18px 18px",
              padding: "18px",
              boxShadow: "0 28px 80px rgba(8, 24, 20, 0.28)",
            }}
          >
            <div
              style={{
                width: 44,
                height: 4,
                borderRadius: 999,
                background: C.border,
                margin: "0 auto 16px",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <BrandLogo
                src={selectedBank.logoUrl}
                alt={`${selectedBank.label} logo`}
                fallback={selectedBank.fallback}
                fallbackBg={selectedBank.bg}
                fallbackColor={selectedBank.text}
                size={46}
                radius={14}
              />
              <div>
                <div
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 18,
                    fontWeight: 900,
                    color: C.text,
                  }}
                >
                  {linkSheetStep === "success"
                    ? "Linked successfully"
                    : `Link ${selectedBank.label}`}
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>
                  {pendingLinkSource.holder} · •••• {pendingLinkSource.last4}
                </div>
              </div>
            </div>

            {linkSheetStep === "confirm" && (
              <>
                <div
                  style={{
                    background: C.primaryLight,
                    borderRadius: 14,
                    padding: "13px 14px",
                    color: C.text,
                    fontSize: 13,
                    lineHeight: 1.55,
                    marginBottom: 14,
                  }}
                >
                  You will be redirected to {selectedBank.label}'s secure
                  platform to authorize this account. This is a prototype
                  handoff, so no real bank login happens.
                </div>
                <button
                  onClick={() => setLinkSheetStep("redirect")}
                  style={{
                    width: "100%",
                    border: "none",
                    borderRadius: 14,
                    background: C.primary,
                    color: "#fff",
                    padding: "14px 0",
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  Continue to {selectedBank.label}
                  <ArrowRight size={17} />
                </button>
              </>
            )}

            {linkSheetStep === "redirect" && (
              <>
                <div
                  style={{
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: "16px",
                    textAlign: "center",
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: C.muted,
                      letterSpacing: 0.4,
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    SECURE PLATFORM
                  </div>
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 16,
                      fontWeight: 900,
                      color: C.text,
                      marginTop: 6,
                    }}
                  >
                    {selectedBank.label}
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
                    Review and authorize linking for HouseShare.
                  </div>
                </div>
                <button
                  onClick={approvePlatformLink}
                  style={{
                    width: "100%",
                    border: "none",
                    borderRadius: 14,
                    background: C.primary,
                    color: "#fff",
                    padding: "14px 0",
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  Authorize Link
                </button>
              </>
            )}

            {linkSheetStep === "success" && (
              <>
                <div
                  style={{
                    background: C.paidBg,
                    border: `1px solid ${C.paid}40`,
                    borderRadius: 14,
                    padding: "16px",
                    textAlign: "center",
                    marginBottom: 14,
                  }}
                >
                  <CheckCircle2 size={34} color={C.paid} />
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 14,
                      fontWeight: 900,
                      color: C.paid,
                      marginTop: 8,
                    }}
                  >
                    {selectedBank.label} account linked
                  </div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
                    You can now use this account for payment.
                  </div>
                </div>
                <button
                  onClick={finishPlatformLink}
                  style={{
                    width: "100%",
                    border: "none",
                    borderRadius: 14,
                    background: C.primary,
                    color: "#fff",
                    padding: "14px 0",
                    fontFamily: "Outfit, sans-serif",
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  Done
                </button>
              </>
            )}

            <button
              onClick={closeLinkSheet}
              style={{
                width: "100%",
                border: "none",
                background: "transparent",
                color: C.muted,
                padding: "12px 0 2px",
                fontFamily: "Outfit, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </MobileShell>
  );
}
