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

export function ProfileScreen({
  onNav,
  onReset,
  currentMember,
  linkedSources,
  theme,
  onToggleTheme,
  profilePhotos,
  onSetProfilePhoto,
  householdName,
  onSaveNickname,
}: {
  onNav: (s: Screen) => void;
  onReset: () => void;
  currentMember: DemoMember;
  linkedSources: LinkedFundingSource[];
  theme: "light" | "dark";
  onToggleTheme: () => void;
  profilePhotos: Record<number, string>;
  onSetProfilePhoto: (memberId: number, value: string) => void;
  householdName: string;
  onSaveNickname: (nickname: string) => void;
}) {
  const [nick, setNick] = useState(currentMember.nick);
  const [editing, setEditing] = useState(false);
  const linkedAccounts = linkedSources.map((source) => ({
    source,
    bank: BANK_METHODS.find((bank) => bank.id === source.bankId),
  }));

  useEffect(() => {
    setNick(currentMember.nick);
  }, [currentMember]);

  return (
    <MobileShell
      activeNav="notifications"
      onNav={onNav}
      title="Profile"
      onBack={() => onNav("notifications")}
    >
      <div style={{ padding: "16px 20px 0" }}>
        <div
          className="profile-summary"
          style={{ textAlign: "center", marginBottom: 24 }}
        >
          {profilePhotos[currentMember.id] ? (
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: profilePhotos[currentMember.id],
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Outfit, sans-serif",
                fontSize: 26,
                fontWeight: 900,
                border: `3px solid ${C.primaryLight}`,
              }}
            >
              {currentMember.avatar}
            </div>
          ) : (
            <Avatar
              initials={currentMember.avatar}
              color={currentMember.color}
              size={72}
            />
          )}
          <h2
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 20,
              fontWeight: 800,
              color: C.text,
              margin: "12px 0 2px",
            }}
          >
            {currentMember.name}
          </h2>
          <p style={{ color: C.muted, fontSize: 13 }}>
            {memberEmail(currentMember)} · {currentMember.role}
          </p>
          <p style={{ color: C.muted, fontSize: 13 }}>{householdName}</p>
          <button
            onClick={() =>
              onSetProfilePhoto(
                currentMember.id,
                `linear-gradient(135deg, ${currentMember.color}, ${C.accent})`,
              )
            }
            style={{
              marginTop: 10,
              border: `1px solid ${C.border}`,
              background: C.card,
              color: C.primary,
              borderRadius: 999,
              padding: "8px 12px",
              fontFamily: "Outfit, sans-serif",
              fontSize: 12,
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            <Camera
              size={14}
              style={{ verticalAlign: "middle", marginRight: 6 }}
            />{" "}
            Edit profile photo
          </button>
        </div>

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
              fontSize: 14,
              fontWeight: 700,
              color: C.text,
              marginBottom: 14,
            }}
          >
            Account Information
          </h3>
          {[
            {
              label: "Registered Name",
              value: currentMember.name,
              editable: false,
            },
            {
              label: "Email",
              value: memberEmail(currentMember),
              editable: false,
            },
          ].map((f) => (
            <div key={f.label} style={{ marginBottom: 12 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: C.muted,
                  fontFamily: "Outfit, sans-serif",
                  marginBottom: 4,
                }}
              >
                {f.label.toUpperCase()}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 14, color: C.text }}>{f.value}</span>
                {!f.editable && (
                  <span
                    style={{
                      fontSize: 10,
                      background: C.bg,
                      border: `1px solid ${C.border}`,
                      borderRadius: 6,
                      padding: "3px 7px",
                      color: C.muted,
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    Cannot edit
                  </span>
                )}
              </div>
            </div>
          ))}
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: C.muted,
                fontFamily: "Outfit, sans-serif",
                marginBottom: 4,
              }}
            >
              NICKNAME
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {editing ? (
                <>
                  <input
                    value={nick}
                    aria-label="Nickname"
                    onChange={(e) => setNick(e.target.value)}
                    style={{
                      flex: 1,
                      padding: "8px 10px",
                      borderRadius: 8,
                      border: `1.5px solid ${C.primary}`,
                      fontSize: 14,
                      color: C.text,
                      marginRight: 10,
                      fontFamily: "Inter, sans-serif",
                      outline: "none",
                    }}
                  />
                  <button
                    disabled={!nick.trim()}
                    onClick={() => {
                      onSaveNickname(nick.trim());
                      setEditing(false);
                    }}
                    style={{
                      background: C.primary,
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 14px",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "Outfit, sans-serif",
                    }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span style={{ fontSize: 14, color: C.text }}>{nick}</span>
                  <button
                    onClick={() => setEditing(true)}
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
                </>
              )}
            </div>
          </div>
        </div>

        <div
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
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 14,
                  fontWeight: 800,
                  color: C.text,
                  margin: 0,
                }}
              >
                Billing & Linked Accounts
              </h3>
              <p style={{ fontSize: 12, color: C.muted, margin: "3px 0 0" }}>
                Saved payment sources for bill payments
              </p>
            </div>
            <button
              onClick={() => onNav("link-account")}
              style={{
                border: `1px solid ${C.primary}40`,
                background: C.primaryLight,
                color: C.primary,
                borderRadius: 10,
                padding: "8px 10px",
                fontFamily: "Outfit, sans-serif",
                fontSize: 12,
                fontWeight: 800,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Add
            </button>
          </div>

          {linkedAccounts.length === 0 ? (
            <div
              style={{
                background: C.bg,
                border: `1px dashed ${C.border}`,
                borderRadius: 14,
                padding: "16px",
                textAlign: "center",
              }}
            >
              <CreditCard size={26} color={C.muted} strokeWidth={1.6} />
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: 13,
                  fontWeight: 800,
                  color: C.text,
                  marginTop: 8,
                }}
              >
                No linked payment account yet
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>
                Link a bank account during payment to see it here.
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {linkedAccounts.map(({ source, bank }) => (
                <div
                  key={source.id}
                  style={{
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: "12px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      minWidth: 0,
                    }}
                  >
                    {bank ? (
                      <BrandLogo
                        src={bank.logoUrl}
                        alt={`${source.label} logo`}
                        fallback={bank.fallback}
                        fallbackBg={bank.bg}
                        fallbackColor={bank.text}
                        size={38}
                      />
                    ) : (
                      <CreditCard size={24} color={C.primary} />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          fontSize: 13,
                          fontWeight: 800,
                          color: C.text,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {source.label} •••• {source.last4}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: C.muted,
                          marginTop: 2,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {source.holder} · {source.source}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: C.paid,
                      background: C.paidBg,
                      borderRadius: 999,
                      padding: "5px 8px",
                      flexShrink: 0,
                    }}
                  >
                    Linked
                  </span>
                </div>
              ))}
            </div>
          )}
          <p
            style={{
              fontSize: 11,
              color: C.muted,
              lineHeight: 1.5,
              margin: "12px 0 0",
            }}
          >
            Full account numbers are not shown. HouseShare displays only the
            linked source and last four digits.
          </p>
        </div>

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
              fontSize: 14,
              fontWeight: 800,
              color: C.text,
              margin: 0,
            }}
          >
            Support & Community
          </h3>
          <p style={{ fontSize: 12, color: C.muted, margin: "3px 0 14px" }}>
            Contact us for bugs, future fixes, or household app help.
          </p>
          {[
            {
              Icon: Mail,
              label: "Email Support",
              sub: "houseshare.help@gmail.com",
            },
            {
              Icon: MessageCircle,
              label: "Discord Community",
              sub: "Open community chat for fixes and feedback",
            },
            {
              Icon: LifeBuoy,
              label: "In-App Help Desk",
              sub: "Send a bug report or feature request",
            },
          ].map((item, i) => (
            <button
              key={item.label}
              onClick={() => onNav("support-ticket")}
              style={{
                width: "100%",
                border: "none",
                background: "transparent",
                textDecoration: "none",
                color: "inherit",
                borderTop: i > 0 ? `1px solid ${C.border}` : "none",
                padding: i > 0 ? "12px 0 0" : "0",
                marginTop: i > 0 ? 12 : 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                    background: C.primaryLight,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <item.Icon size={17} color={C.primary} strokeWidth={1.9} />
                </span>
                <span style={{ minWidth: 0 }}>
                  <span
                    style={{
                      display: "block",
                      fontFamily: "Outfit, sans-serif",
                      fontSize: 13,
                      fontWeight: 800,
                      color: C.text,
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      display: "block",
                      fontSize: 11,
                      color: C.muted,
                      marginTop: 2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.sub}
                  </span>
                </span>
              </span>
              <ChevronRight size={15} color={C.muted} />
            </button>
          ))}
        </div>

        <button
          onClick={onToggleTheme}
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
              fontWeight: 700,
              color: C.text,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {theme === "dark" ? (
              <Sun size={16} color={C.muted} />
            ) : (
              <Moon size={16} color={C.muted} />
            )}
            {theme === "dark"
              ? "Switch to Light Theme"
              : "Switch to Dark Theme"}
          </span>
          <span style={{ color: C.muted }}>→</span>
        </button>

        {[
          { Icon: Shield, label: "Security", dest: "security" as Screen },
          {
            Icon: BellRing,
            label: "Notification Preferences",
            dest: "notif-prefs" as Screen,
          },
          { Icon: EyeOff, label: "Privacy", dest: "privacy" as Screen },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => onNav(item.dest)}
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
              }}
            >
              <item.Icon
                size={16}
                color={C.muted}
                strokeWidth={1.8}
                style={{ marginRight: 8 }}
              />{" "}
              {item.label}
            </span>
            <span style={{ color: C.muted }}>→</span>
          </button>
        ))}

        <button
          onClick={() => onNav("welcome")}
          style={{
            background: C.unpaidBg,
            color: C.unpaid,
            border: `1px solid ${C.unpaid}30`,
            borderRadius: 14,
            padding: "14px 16px",
            width: "100%",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "Outfit, sans-serif",
            marginBottom: 10,
          }}
        >
          Log Out
        </button>

        <button
          onClick={onReset}
          style={{
            background: C.bg,
            color: C.muted,
            border: `1px dashed ${C.border}`,
            borderRadius: 14,
            padding: "13px 16px",
            width: "100%",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "Outfit, sans-serif",
            marginBottom: 10,
          }}
        >
          Reset Demo Data
        </button>
      </div>
    </MobileShell>
  );
}
