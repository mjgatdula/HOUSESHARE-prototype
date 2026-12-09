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

export function RegisterScreen({
  onNav,
  onRegister,
  nextMemberId,
  inviteCodes,
  accounts,
}: {
  onNav: (s: Screen) => void;
  onRegister: (
    member: AccountRecord,
    householdValue: string,
    role: "main" | "tenant",
    faceVerified: boolean,
    idUploaded: boolean,
    idType: string,
  ) => void;
  nextMemberId: number;
  inviteCodes: string[];
  accounts: AccountRecord[];
}) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [role, setRole] = useState<"main" | "tenant">("tenant");
  const [household, setHousehold] = useState("");
  const [faceVerified, setFaceVerified] = useState(false);
  const [idUploaded, setIdUploaded] = useState(false);
  const [idType, setIdType] = useState(ACCEPTED_ID_TYPES[0]);
  const [inviteError, setInviteError] = useState("");
  const [formError, setFormError] = useState("");
  const tenantInviteValid =
    role === "tenant" && household
      ? inviteCodes.some((code) => inviteMatches(household, code))
      : false;
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPhone = normalizePHPhone(phone);
  const hasFullName = name.trim().split(/\s+/).length >= 2;
  const phoneValid = /^09\d{9}$/.test(phone);
  const emailTaken = accounts.some(
    (member) => memberEmail(member).toLowerCase() === normalizedEmail,
  );
  const phoneTaken =
    Boolean(normalizedPhone) &&
    accounts.some(
      (member) => normalizePHPhone(member.phone ?? "") === normalizedPhone,
    );
  const passwordValid = password.length >= 8;

  const inp = (
    val: string,
    set: (v: string) => void,
    placeholder: string,
    type = "text",
  ) => (
    <input
      className="auth-input"
      type={type}
      value={val}
      onChange={(e) => set(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        padding: "13px 14px",
        borderRadius: 12,
        border: `1.5px solid ${C.border}`,
        fontSize: 14,
        background: C.bg,
        color: C.text,
        fontFamily: "Inter, sans-serif",
        boxSizing: "border-box",
        outline: "none",
      }}
    />
  );
  const completeRegistration = () => {
    if (
      !privacyAccepted ||
      !hasFullName ||
      !phoneValid ||
      emailTaken ||
      phoneTaken ||
      !passwordValid ||
      password !== confirm
    )
      return;
    if (!household || !name || !email) return;
    if (role === "tenant" && !tenantInviteValid) {
      setInviteError(
        "Invitation declined. Tenants need a valid household invite link or code from the main tenant.",
      );
      return;
    }
    setInviteError("");
    const names = name.trim().split(/\s+/);
    const first = names[0] ?? "New";
    const last = names.slice(1).join(" ") || "Tenant";
    onRegister(
      {
        id: nextMemberId,
        name: `${first} ${last}`,
        nick: first,
        role: role === "main" ? "Main Tenant / Manager" : "Tenant",
        avatar: `${first[0] ?? "N"}${last[0] ?? "T"}`.toUpperCase(),
        color: "#6D8C7F",
        paid: 0,
        owed: 0,
        email: normalizedEmail,
        phone: normalizedPhone,
        birthdate,
        privacyConsent: {
          acceptedAt: new Date().toISOString(),
          noticeVersion: "registration-v1",
          purpose: "Account creation and household membership review",
        },
        idType,
        faceImageLabel: faceVerified
          ? `${first.toLowerCase()}_${last.toLowerCase()}_face_capture.jpg`
          : undefined,
        idImageLabel: idUploaded
          ? `${idType.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_upload.jpg`
          : undefined,
      },
      household,
      role,
      faceVerified,
      idUploaded,
      idType,
    );
    onNav("dashboard");
  };
  const continuePersonalDetails = () => {
    const nextError = !hasFullName
      ? "Enter first name and last name."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
        ? "Enter a valid email address."
        : emailTaken
          ? "That email is already used by another account."
          : !birthdate
            ? "Enter your birthdate."
            : !phoneValid
              ? "Enter 11 digits starting with 09, for example 09171234567."
              : phoneTaken
                ? "That phone number is already used by another account."
                : "";
    setFormError(nextError);
    if (!nextError) setStep(2);
  };

  return (
    <div
      className="auth-screen register-screen"
      style={{
        minHeight: "100vh",
        background: C.bg,
        display: "flex",
        flexDirection: "column",
        padding: "52px 28px 32px",
      }}
    >
      <div className="ambient-ribbon ribbon-one" />
      <button
        onClick={() => {
          setFormError("");
          step === 1 ? onNav("welcome") : setStep(step - 1);
        }}
        style={{
          background: "none",
          border: "none",
          color: C.muted,
          cursor: "pointer",
          fontSize: 13,
          textAlign: "left",
          marginBottom: 24,
          padding: 0,
          fontFamily: "Outfit, sans-serif",
          fontWeight: 600,
        }}
      >
        ← {step === 1 ? "Back" : "Previous"}
      </button>

      <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
        {[1, 2, 3].map((s) => (
          <div
            className="progress-bar"
            key={s}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 4,
              background: s <= step ? C.primary : C.border,
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>

      <h1
        style={{
          fontFamily: "Outfit, sans-serif",
          fontSize: 26,
          fontWeight: 800,
          color: C.text,
          marginBottom: 4,
        }}
      >
        {step === 1
          ? "Create Account"
          : step === 2
            ? "Secure Your Account"
            : "Your Household"}
      </h1>
      <p style={{ color: C.muted, fontSize: 13, marginBottom: 28 }}>
        Step {step} of 3 -{" "}
        {step === 1
          ? "Personal details"
          : step === 2
            ? "Password and privacy"
            : "Household setup"}
      </p>

      {step === 1 && (
        <div
          className="auth-form"
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          {inp(name, setName, "Full Name")}
          {inp(email, setEmail, "Email Address", "email")}
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontSize: 11,
              fontWeight: 800,
              color: C.muted,
              fontFamily: "Outfit, sans-serif",
              letterSpacing: 0.35,
            }}
          >
            BIRTHDAY (MONTH / DAY / YEAR)
            <input
              className="auth-input"
              type="date"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              aria-label="Birthday, month day year"
              style={{
                width: "100%",
                padding: "13px 14px",
                borderRadius: 12,
                border: `1.5px solid ${C.border}`,
                fontSize: 14,
                background: C.bg,
                color: C.text,
                fontFamily: "Inter, sans-serif",
                boxSizing: "border-box",
                outline: "none",
              }}
            />
          </label>
          <input
            className="auth-input"
            type="tel"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))
            }
            placeholder="0917 123 4567"
            aria-label="Philippine mobile number"
            aria-describedby="registration-phone-help"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={11}
            style={{
              width: "100%",
              padding: "13px 14px",
              borderRadius: 12,
              border: `1.5px solid ${C.border}`,
              fontSize: 14,
              background: C.bg,
              color: C.text,
              fontFamily: "Inter, sans-serif",
              boxSizing: "border-box",
              outline: "none",
            }}
          />
          <p
            id="registration-phone-help"
            style={{ fontSize: 12, color: C.muted }}
          >
            PH mobile number: 11 digits, starting with 09.
          </p>
          {formError && (
            <p role="alert" style={{ color: C.unpaid }}>
              {formError}
            </p>
          )}
          <button className="primary-action" onClick={continuePersonalDetails}>
            Continue
          </button>
          <button
            onClick={() => onNav("login")}
            style={{
              color: C.primary,
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            Already have an account? Log In
          </button>
        </div>
      )}

      {step === 2 && (
        <div
          className="auth-form"
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          <div style={{ position: "relative" }}>
            <input
              className="auth-input"
              type="text"
              aria-label="Create Password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create Password"
              style={{
                width: "100%",
                padding: "13px 46px 13px 14px",
                borderRadius: 12,
                border: `1.5px solid ${C.border}`,
                fontSize: 14,
                background: C.bg,
                color: C.text,
                fontFamily: "Inter, sans-serif",
                boxSizing: "border-box",
                outline: "none",
              }}
            />
          </div>
          <div style={{ position: "relative" }}>
            <input
              className="auth-input"
              type={showConfirmPassword ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm Password"
              aria-label="Confirm Password"
              autoComplete="new-password"
              style={{
                width: "100%",
                padding: "13px 46px 13px 14px",
                borderRadius: 12,
                border: `1.5px solid ${C.border}`,
                fontSize: 14,
                background: C.bg,
                color: C.text,
                fontFamily: "Inter, sans-serif",
                boxSizing: "border-box",
                outline: "none",
              }}
            />
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShowConfirmPassword((visible) => !visible)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              style={{
                position: "absolute",
                right: 10,
                top: "50%",
                transform: "translateY(-50%)",
                width: 30,
                height: 30,
                border: "none",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: C.muted,
              }}
            >
              {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.45 }}>
            Password minimum: 8 characters. Confirm Password is hidden until you
            select the eye icon.
          </div>
          <details style={{ color: C.muted, fontSize: 12, lineHeight: 1.6 }}>
            <summary style={{ cursor: "pointer", color: C.text }}>
              Privacy notice
            </summary>
            <p>
              HouseShare uses your name, birthday, contact details, and
              submitted identity details to create your account and support
              household membership review. The household main tenant can review
              submitted identity details. This prototype keeps account data and
              your acknowledgement in memory; refreshing clears this record. Do
              not submit real identity documents in this demo.
            </p>
          </details>
          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              color: C.text,
              fontSize: 13,
              lineHeight: 1.5,
            }}
          >
            <input
              type="checkbox"
              checked={privacyAccepted}
              onChange={(e) => setPrivacyAccepted(e.target.checked)}
              style={{ marginTop: 4, flexShrink: 0 }}
            />
            <span>
              I have read the privacy notice and agree to the described use of
              my information. Data Privacy Act acknowledgement.
            </span>
          </label>
          {formError && (
            <div
              style={{
                background: C.unpaidBg,
                border: `1px solid ${C.unpaid}40`,
                color: C.unpaid,
                borderRadius: 12,
                padding: "10px 12px",
                fontSize: 12,
                lineHeight: 1.45,
              }}
            >
              {formError}
            </div>
          )}
          <button
            className="primary-action"
            onClick={() => {
              const error = !passwordValid
                ? "Password must be at least 8 characters."
                : password !== confirm
                  ? "Passwords do not match."
                  : !privacyAccepted
                    ? "Read and acknowledge the privacy notice to continue."
                    : "";
              setFormError(error);
              if (!error) setStep(3);
            }}
            style={{
              marginTop: 8,
              background: C.primary,
              color: "#fff",
              border: "none",
              borderRadius: 14,
              padding: "15px 0",
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "Outfit, sans-serif",
              cursor: "pointer",
              opacity:
                name && email && birthdate && phone && password && confirm
                  ? 1
                  : 0.5,
            }}
          >
            Continue
          </button>
          <p style={{ textAlign: "center", color: C.muted, fontSize: 13 }}>
            Already have an account?{" "}
            <button
              onClick={() => onNav("login")}
              style={{
                background: "none",
                border: "none",
                color: C.primary,
                fontWeight: 600,
                cursor: "pointer",
                fontSize: 13,
                padding: 0,
              }}
            >
              Log In
            </button>
          </p>
        </div>
      )}

      {step === 3 && (
        <div
          className="auth-form"
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          <div>
            <p
              style={{
                fontSize: 13,
                color: C.muted,
                marginBottom: 8,
                fontWeight: 600,
              }}
            >
              Your Role
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {(
                [
                  ["main", "Main Tenant", "Manage bills & verify payments"],
                  ["tenant", "Tenant", "Pay your share of bills"],
                ] as const
              ).map(([val, label, sub]) => (
                <button
                  className="choice-card"
                  key={val}
                  onClick={() => setRole(val)}
                  style={{
                    flex: 1,
                    padding: "12px 10px",
                    borderRadius: 12,
                    border: `2px solid ${role === val ? C.primary : C.border}`,
                    background: role === val ? C.primaryLight : C.card,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 13,
                      fontWeight: 700,
                      color: role === val ? C.primary : C.text,
                    }}
                  >
                    {label}
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
                    {sub}
                  </div>
                </button>
              ))}
            </div>
          </div>
          {role === "main"
            ? inp(
                household,
                setHousehold,
                "Household Name (e.g. Sunrise Apartment)",
              )
            : inp(
                household,
                setHousehold,
                "Invite Link or Code e.g. HS-SUNRISE-2026",
              )}
          <p style={{ fontSize: 12, color: C.muted }}>
            {role === "main"
              ? "You will create a new household and can invite members."
              : `Join link sample: ${HOUSEHOLD_INVITE_LINK}`}
          </p>
          {role === "tenant" && household && !tenantInviteValid && (
            <div
              style={{
                background: C.pendingBg,
                border: `1px solid ${C.pending}40`,
                color: C.pending,
                borderRadius: 12,
                padding: "10px 12px",
                fontSize: 12,
                lineHeight: 1.45,
              }}
            >
              This invite does not match an existing household. The tenant
              account will be declined until the code is correct.
            </div>
          )}
          {inviteError && (
            <div
              style={{
                background: C.unpaidBg,
                border: `1px solid ${C.unpaid}40`,
                color: C.unpaid,
                borderRadius: 12,
                padding: "10px 12px",
                fontSize: 12,
                lineHeight: 1.45,
              }}
            >
              {inviteError}
            </div>
          )}
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 14,
              padding: 14,
            }}
          >
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 13,
                fontWeight: 800,
                color: C.text,
                marginBottom: 10,
              }}
            >
              Identity Verification
            </div>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                fontSize: 11,
                fontWeight: 800,
                color: C.muted,
                fontFamily: "Outfit, sans-serif",
                letterSpacing: 0.35,
                marginBottom: 10,
              }}
            >
              VALID ID TYPE
              <select
                value={idType}
                onChange={(e) => setIdType(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: 12,
                  border: `1.5px solid ${C.border}`,
                  fontSize: 13,
                  background: C.bg,
                  color: C.text,
                  fontFamily: "Inter, sans-serif",
                  boxSizing: "border-box",
                  outline: "none",
                }}
              >
                {ACCEPTED_ID_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              <button
                className="choice-card"
                onClick={() => setFaceVerified(true)}
                style={{
                  border: `1.5px solid ${faceVerified ? C.paid : C.border}`,
                  background: faceVerified ? C.paidBg : C.card,
                  borderRadius: 12,
                  padding: 12,
                  cursor: "pointer",
                }}
              >
                <Camera size={18} color={faceVerified ? C.paid : C.primary} />
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.text,
                    marginTop: 6,
                  }}
                >
                  {faceVerified ? "Face captured" : "Face check"}
                </div>
              </button>
              <button
                className="choice-card"
                onClick={() => setIdUploaded(true)}
                style={{
                  border: `1.5px solid ${idUploaded ? C.paid : C.border}`,
                  background: idUploaded ? C.paidBg : C.card,
                  borderRadius: 12,
                  padding: 12,
                  cursor: "pointer",
                }}
              >
                <IdCard size={18} color={idUploaded ? C.paid : C.primary} />
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.text,
                    marginTop: 6,
                  }}
                >
                  {idUploaded ? "ID uploaded" : "Upload ID"}
                </div>
              </button>
            </div>
            <p style={{ fontSize: 11, color: C.muted, margin: "10px 0 0" }}>
              Prototype only: main tenant reviews face capture, ID type, and
              uploaded ID preview before approving a tenant.
            </p>
          </div>
          <button
            className="primary-action"
            onClick={completeRegistration}
            style={{
              marginTop: 8,
              background: C.primary,
              color: "#fff",
              border: "none",
              borderRadius: 14,
              padding: "15px 0",
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "Outfit, sans-serif",
              cursor: "pointer",
              opacity:
                household && (role === "main" || tenantInviteValid) ? 1 : 0.55,
            }}
          >
            Create Account
          </button>
        </div>
      )}
    </div>
  );
}
