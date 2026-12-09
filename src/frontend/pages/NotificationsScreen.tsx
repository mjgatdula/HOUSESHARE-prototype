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

export function NotificationsScreen({
  onNav,
  notifications,
  currentMember,
  household,
  accounts,
  joinRequests,
  onAcceptJoin,
  onRejectJoin,
}: {
  onNav: (s: Screen) => void;
  notifications: AppNotification[];
  currentMember: DemoMember;
  household: HouseholdRecord;
  accounts: AccountRecord[];
  joinRequests: JoinRequest[];
  onAcceptJoin: (requestId: number) => void;
  onRejectJoin: (requestId: number) => void;
}) {
  const [expandedRequestId, setExpandedRequestId] = useState<number | null>(
    null,
  );
  const visibleNotifications = notifications.filter(
    (n) =>
      n.memberId === undefined ||
      n.memberId === "all" ||
      n.memberId === currentMember.id,
  );
  const today = visibleNotifications.filter((n) => n.today);
  const earlier = visibleNotifications.filter((n) => !n.today);
  const pendingJoinRequests =
    household.mainTenantId === currentMember.id
      ? joinRequests.filter(
          (request) =>
            request.householdId === household.id &&
            request.status === "Pending",
        )
      : [];

  const renderNotification = (n: AppNotification) => (
    <div
      key={n.id}
      style={{
        padding: "14px 16px",
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: C.primaryLight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <n.Icon size={15} color={C.primary} strokeWidth={2} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>
          {n.text}
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>
          {n.time}
        </div>
      </div>
    </div>
  );

  return (
    <MobileShell activeNav="notifications" onNav={onNav} title="Notifications">
      <div style={{ padding: "4px 0 0" }}>
        {pendingJoinRequests.length > 0 && (
          <>
            <div style={{ padding: "12px 20px 4px" }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: C.pending,
                  fontFamily: "Outfit, sans-serif",
                  letterSpacing: 0.5,
                }}
              >
                ACTION REQUIRED
              </div>
            </div>
            <div
              style={{
                padding: "0 20px 12px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {pendingJoinRequests.map((request) => {
                const newbie = accounts.find(
                  (member) => member.id === request.memberId,
                );
                if (!newbie) return null;
                return (
                  <div
                    key={request.id}
                    style={{
                      background: C.pendingBg,
                      border: `1px solid ${C.pending}40`,
                      borderRadius: 16,
                      padding: 14,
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
                          {newbie.email ?? memberEmail(newbie)} ·{" "}
                          {formatPHPhone(newbie.phone ?? "")}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}
                    >
                      Wants to join {household.name}. Face check:{" "}
                      {request.faceVerified ? "captured" : "missing"} · ID:{" "}
                      {request.idUploaded ? "uploaded" : "missing"}.
                    </div>
                    <button
                      onClick={() =>
                        setExpandedRequestId((id) =>
                          id === request.id ? null : request.id,
                        )
                      }
                      style={{
                        width: "100%",
                        border: `1px solid ${C.border}`,
                        background: C.card,
                        color: C.primary,
                        borderRadius: 12,
                        padding: "10px 12px",
                        fontSize: 12,
                        fontWeight: 900,
                        cursor: "pointer",
                        marginBottom: 10,
                        fontFamily: "Outfit, sans-serif",
                      }}
                    >
                      {expandedRequestId === request.id
                        ? "Hide Identity Details"
                        : "Review Face & ID Details"}
                    </button>
                    {expandedRequestId === request.id && (
                      <div
                        style={{
                          background: C.card,
                          border: `1px solid ${C.border}`,
                          borderRadius: 14,
                          padding: 12,
                          marginBottom: 10,
                        }}
                      >
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "82px 1fr",
                            gap: 12,
                            alignItems: "center",
                            marginBottom: 12,
                          }}
                        >
                          <div
                            style={{
                              width: 82,
                              height: 82,
                              borderRadius: 18,
                              background: `linear-gradient(135deg, ${newbie.color}, ${C.accent})`,
                              display: "grid",
                              placeItems: "center",
                              color: "#fff",
                              fontFamily: "Outfit, sans-serif",
                              fontSize: 24,
                              fontWeight: 900,
                              boxShadow: C.shadow,
                            }}
                          >
                            {newbie.avatar}
                          </div>
                          <div>
                            <div
                              style={{
                                fontSize: 11,
                                fontWeight: 900,
                                color: C.primary,
                                fontFamily: "Outfit, sans-serif",
                                letterSpacing: 0.35,
                              }}
                            >
                              FACE CAPTURE PREVIEW
                            </div>
                            <div
                              style={{
                                fontSize: 13,
                                fontWeight: 800,
                                color: C.text,
                                marginTop: 3,
                              }}
                            >
                              {request.faceImageLabel ??
                                newbie.faceImageLabel ??
                                "No face image captured"}
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                color: C.muted,
                                marginTop: 3,
                              }}
                            >
                              {request.faceVerified
                                ? "Prototype face verification captured."
                                : "Face verification is missing."}
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            border: `1px dashed ${request.idUploaded ? C.primary : C.unpaid}`,
                            borderRadius: 12,
                            padding: 12,
                            background: request.idUploaded
                              ? C.primaryLight
                              : C.unpaidBg,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              marginBottom: 8,
                            }}
                          >
                            <IdCard
                              size={17}
                              color={request.idUploaded ? C.primary : C.unpaid}
                            />
                            <div
                              style={{
                                fontFamily: "Outfit, sans-serif",
                                fontSize: 13,
                                fontWeight: 900,
                                color: C.text,
                              }}
                            >
                              {request.idType ??
                                newbie.idType ??
                                "Valid ID not selected"}
                            </div>
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: C.muted,
                              lineHeight: 1.45,
                            }}
                          >
                            Uploaded file:{" "}
                            {request.idImageLabel ??
                              newbie.idImageLabel ??
                              "No ID file uploaded"}
                            <br />
                            Registered name: {newbie.name}
                            <br />
                            Birthday on record:{" "}
                            {newbie.birthdate || "Not provided"}
                          </div>
                        </div>
                      </div>
                    )}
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
          </>
        )}
        <div style={{ padding: "8px 20px 4px" }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: C.muted,
              fontFamily: "Outfit, sans-serif",
              letterSpacing: 0.5,
            }}
          >
            TODAY
          </div>
        </div>
        <div
          style={{
            background: C.card,
            borderTop: `1px solid ${C.border}`,
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          {today.length > 0 ? (
            today.map(renderNotification)
          ) : (
            <div style={{ padding: "18px 20px", fontSize: 13, color: C.muted }}>
              No notifications today.
            </div>
          )}
        </div>

        <div style={{ padding: "16px 20px 4px" }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: C.muted,
              fontFamily: "Outfit, sans-serif",
              letterSpacing: 0.5,
            }}
          >
            EARLIER
          </div>
        </div>
        <div
          style={{
            background: C.card,
            borderTop: `1px solid ${C.border}`,
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          {earlier.length > 0 ? (
            earlier.map(renderNotification)
          ) : (
            <div style={{ padding: "18px 20px", fontSize: 13, color: C.muted }}>
              No earlier notifications.
            </div>
          )}
        </div>

        <div style={{ padding: "20px 20px 0" }}>
          <button
            onClick={() => onNav("profile")}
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
              <Users size={16} color={C.muted} strokeWidth={1.8} /> Profile &
              Settings
            </span>
            <span style={{ color: C.muted }}>→</span>
          </button>
          <button
            onClick={() => onNav("reports")}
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
              <BarChart2 size={16} color={C.muted} strokeWidth={1.8} />{" "}
              Household Reports
            </span>
            <span style={{ color: C.muted }}>→</span>
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
