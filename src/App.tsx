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
import bdoLogo from "./assets/icons/payment-logos/bdo.svg";
import bpiLogo from "./assets/icons/payment-logos/bpi.svg";
import gcashLogo from "./assets/icons/payment-logos/gcash.svg";
import gotymeLogo from "./assets/icons/payment-logos/gotyme.svg";
import landbankLogo from "./assets/icons/payment-logos/landbank.svg";
import mayaLogo from "./assets/icons/payment-logos/maya.svg";
import metrobankLogo from "./assets/icons/payment-logos/metrobank.svg";
import paypalLogo from "./assets/icons/payment-logos/paypal.svg";
import pnbLogo from "./assets/icons/payment-logos/pnb.svg";
import unionbankLogo from "./assets/icons/payment-logos/unionbank.svg";
import { getExpenseShare, Screen, C, LIGHT_COLORS, DARK_COLORS, HIGGSFIELD_HERO_IMAGE, peso, StatusKey, STATUS_MAP, MEMBERS, Member, DemoMember, AccountRecord, PendingReceipt, LinkedFundingSource, AppNotification, JoinRequest, AwayDayRequest, countAwayDaysInMonth, formatAwayDate, dateRangesOverlap, HouseholdRecord, memberEmail, isMainTenant, ACCEPTED_ID_TYPES, HOUSEHOLD_INVITE_CODE, HOUSEHOLD_INVITE_LINK, SUNRISE_HOUSEHOLD_ID, normalizeInvite, inviteMatches, normalizePHPhone, formatPHPhone, clampPHPhoneInput, makeInviteCode, makeInviteLink, memberHouseholdId, EXPENSES, ExpenseRecord, currentBillingPeriod, billingPeriodOrdinal, billingPeriodHasStarted, displayMonthExpense, DEFAULT_HOUSEHOLDS, ACTIVITIES, NOTIFICATIONS, PaymentProgressEntry, NAV_ITEMS, SIDEBAR_ITEMS, BANK_METHODS, MEMBER_EXPENSE_STATUSES, AppStatuses } from "./frontend/context/AppContext";
import { BrandLogo, CashLogo, PAYMENT_METHODS, StatusBadge, Avatar, Logo, AccountMenu, HiggsfieldScene, ScreenPrelude, BillingCycleChart, BottomNav, DesktopSidebar, MobileShell, Toggle } from "./frontend/components";
import { WelcomeScreen, LoginScreen, RegisterScreen, DashboardScreen, ExpensesScreen, ExpenseDetailScreen, AddExpenseScreen, PaymentsScreen, MakePaymentScreen, PaymentSubmittedScreen, VerifyPaymentsScreen, HouseholdScreen, MemberDetailScreen, NotificationsScreen, AwayDaysScreen, ReportsScreen, SecurityScreen, NotifPrefsScreen, PrivacyScreen, SupportTicketScreen, HouseholdSettingsScreen, ProfileScreen, DesktopDashboard } from "./frontend/pages/Screens";



// ── Root App ───────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreenState] = useState<Screen>("welcome");
  const setScreen = (next: Screen) => {
    if (window.location.hash !== `#${next}`) {
      window.history.pushState(null, "", `#${next}`);
    }
    setScreenState(next);
  };
  const [isWide, setIsWide] = useState(window.innerWidth >= 900);
  const [selectedExpenseId, setSelectedExpenseId] = useState<number>(2);
  const [selectedMemberId, setSelectedMemberId] = useState<number>(2);
  const [currentMemberId, setCurrentMemberId] = useState<number>(1);
  const [members, setMembers] = useState<AccountRecord[]>(MEMBERS);
  const [households, setHouseholds] =
    useState<Record<string, HouseholdRecord>>(DEFAULT_HOUSEHOLDS);
  const [customExpenses, setCustomExpenses] = useState<
    Record<string, ExpenseRecord[]>
  >({});
  const [expenseShares, setExpenseShares] = useState<
    Record<number, Record<number, number>>
  >({});
  const [approvedMemberIds, setApprovedMemberIds] = useState<number[]>(
    MEMBERS.map((m) => m.id),
  );
  const [removedMemberIds, setRemovedMemberIds] = useState<number[]>([]);
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>([]);
  const [profilePhotos, setProfilePhotos] = useState<Record<number, string>>(
    {},
  );
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [billingPeriod, setBillingPeriod] = useState(currentBillingPeriod());
  Object.assign(C, theme === "dark" ? DARK_COLORS : LIGHT_COLORS);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    return () => {
      delete root.dataset.theme;
    };
  }, [theme]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const nextPeriod = currentBillingPeriod();
      if (nextPeriod === billingPeriod) return;
      const monthlyExpenseIds = [
        ...EXPENSES.map((expense) => expense.id),
        ...Object.values(customExpenses)
          .flat()
          .filter((expense) => expense.billingType === "Monthly")
          .map((expense) => expense.id),
      ];
      const resetStatuses = Object.fromEntries(
        monthlyExpenseIds.map((expenseId) => [
          expenseId,
          "Unpaid" as StatusKey,
        ]),
      );
      setBillingPeriod(nextPeriod);
      setStatuses((previous) => ({ ...previous, ...resetStatuses }));
      setMemberStatuses((previous) =>
        Object.fromEntries(
          Object.entries(previous).map(([memberId, memberRecord]) => [
            memberId,
            { ...memberRecord, ...resetStatuses },
          ]),
        ),
      );
      setPendingReceipts((previous) =>
        previous.filter(
          (receipt) => !monthlyExpenseIds.includes(receipt.expenseId),
        ),
      );
      setNotifications((previous) => [
        {
          id: Date.now(),
          text: `${nextPeriod} billing cycle started. Monthly expense statuses have been reset.`,
          time: "Just now",
          Icon: CalendarDays,
          today: true,
          memberId: "all",
        },
        ...previous,
      ]);
    }, 60_000);
    return () => window.clearInterval(interval);
  }, [billingPeriod, customExpenses]);

  // Live expense statuses — updated when payments are made/accepted/rejected
  const [statuses, setStatuses] = useState<AppStatuses>({
    1: "Unpaid", // Rent
    2: "Unpaid", // Electricity
    3: "Pending Verification", // Water (Alex already submitted)
    4: "Paid", // Internet
    5: "Overdue", // Supplies
  });

  const [memberStatuses, setMemberStatuses] = useState<
    Record<number, Record<number, StatusKey>>
  >({
    1: {
      1: "Unpaid",
      2: "Unpaid",
      3: "Pending Verification",
      4: "Paid",
      5: "Overdue",
    },
    2: { 1: "Paid", 2: "Unpaid", 3: "Unpaid", 4: "Paid", 5: "Unpaid" },
    3: { 1: "Paid", 2: "Paid", 3: "Paid", 4: "Paid", 5: "Paid" },
    4: { 1: "Unpaid", 2: "Unpaid", 3: "Unpaid", 4: "Paid", 5: "Unpaid" },
  });

  // Pending receipt records in the manager's verification queue.
  const [pendingReceipts, setPendingReceipts] = useState<PendingReceipt[]>([
    {
      expenseId: 3,
      memberId: 1,
      submittedAt: "Sept. 9, 2026",
      method: "GCash",
    },
  ]);
  const [notifications, setNotifications] =
    useState<AppNotification[]>(NOTIFICATIONS);
  const [awayDayRequests, setAwayDayRequests] = useState<AwayDayRequest[]>([]);
  const [linkedSources, setLinkedSources] = useState<LinkedFundingSource[]>([]);

  // Resize listener
  useEffect(() => {
    const handler = () => setIsWide(window.innerWidth >= 900);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  useEffect(() => {
    const validScreens: Screen[] = [
      "welcome",
      "login",
      "register",
      "dashboard",
      "expenses",
      "expense-detail",
      "add-expense",
      "payments",
      "make-payment",
      "link-account",
      "payment-submitted",
      "household",
      "household-settings",
      "member-detail",
      "notifications",
      "profile",
      "security",
      "notif-prefs",
      "privacy",
      "support-ticket",
      "reports",
      "away-days",
      "verify-payments",
    ];
    const syncFromHash = () => {
      const next = window.location.hash.replace("#", "") as Screen;
      if (validScreens.includes(next)) setScreenState(next);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // ── Derived data ─────────────────────────────────────────────────────────
  const currentMember =
    members.find((m) => m.id === currentMemberId) ?? members[0];
  const currentHouseholdId = memberHouseholdId(currentMember);
  const currentHousehold =
    households[currentHouseholdId] ?? DEFAULT_HOUSEHOLDS[SUNRISE_HOUSEHOLD_ID];
  const reviewerName =
    members.find((member) => member.id === currentHousehold.mainTenantId)
      ?.nick ?? "the main tenant";
  const manager = currentHousehold.mainTenantId === currentMember.id;
  const approvedMembers = members.filter(
    (member) =>
      memberHouseholdId(member) === currentHousehold.id &&
      approvedMemberIds.includes(member.id) &&
      !removedMemberIds.includes(member.id),
  );
  const formerMembers = members.filter(
    (member) =>
      memberHouseholdId(member) === currentHousehold.id &&
      removedMemberIds.includes(member.id),
  );
  const splitCount = Math.max(approvedMembers.length, 1);
  const currentStatuses = memberStatuses[currentMember.id] ?? statuses;
  const householdExpensesBase = [
    ...EXPENSES.filter((expense) =>
      currentHousehold.expenseIds.includes(expense.id),
    ).map((expense) => displayMonthExpense(expense)),
    ...(customExpenses[currentHousehold.id] ?? [])
      .filter((expense) => billingPeriodHasStarted(expense.period))
      .map((expense) =>
        expense.billingType === "Monthly"
          ? displayMonthExpense(expense)
          : expense,
      ),
  ];
  const expensesLive = householdExpensesBase.map((e) => ({
    ...e,
    myShare:
      expenseShares[e.id]?.[currentMember.id] ??
      Math.round((e.total / splitCount) * 100) / 100,
    status: currentStatuses[e.id] ?? statuses[e.id],
  }));
  const paymentProgress: PaymentProgressEntry[] = householdExpensesBase.flatMap(
    (expense) =>
      approvedMembers.map((member) => ({
        amount:
          expenseShares[expense.id]?.[member.id] ??
          Math.round((expense.total / splitCount) * 100) / 100,
        status:
          memberStatuses[member.id]?.[expense.id] ??
          expense.status ??
          statuses[expense.id] ??
          "Unpaid",
      })),
  );
  const selectedExpense =
    expensesLive.find((e) => e.id === selectedExpenseId) ??
    expensesLive[0] ??
    EXPENSES[0];
  const managerPendingExpenses = pendingReceipts
    .filter((receipt) => {
      const submitter = members.find(
        (member) => member.id === receipt.memberId,
      );
      return (
        Boolean(submitter) &&
        memberHouseholdId(submitter!) === currentHousehold.id &&
        receipt.memberId !== currentHousehold.mainTenantId
      );
    })
    .map((receipt) => {
      const expense = householdExpensesBase.find(
        (e) => e.id === receipt.expenseId,
      );
      return expense
        ? {
            ...expense,
            myShare:
              expenseShares[expense.id]?.[receipt.memberId] ??
              Math.round((expense.total / splitCount) * 100) / 100,
            status: "Pending Verification" as StatusKey,
            submittedBy: receipt.memberId,
            submittedAt: receipt.submittedAt,
            paymentMethod: receipt.method,
          }
        : null;
    })
    .filter(
      (
        expense,
      ): expense is ExpenseRecord & {
        submittedBy: number;
        submittedAt: string;
        paymentMethod: string;
      } => Boolean(expense),
    );
  const memberPendingExpenses = expensesLive.filter(
    (e) => e.status === "Pending Verification",
  );
  const pendingExpenses = manager
    ? managerPendingExpenses
    : memberPendingExpenses;
  const pendingQueue = pendingExpenses.map((e) => e.id);

  const myUnpaid = expensesLive
    .filter((e) => e.status === "Unpaid" || e.status === "Overdue")
    .reduce((s, e) => s + e.myShare, 0);

  const myPaid = expensesLive
    .filter((e) => e.status === "Paid")
    .reduce((s, e) => s + e.myShare, 0);

  const myPending = expensesLive
    .filter((e) => e.status === "Pending Verification")
    .reduce((s, e) => s + e.myShare, 0);

  const unpaidCount = expensesLive.filter(
    (e) => e.status === "Unpaid" || e.status === "Overdue",
  ).length;

  // ── Actions ───────────────────────────────────────────────────────────────
  const submitPayment = (expenseId: number, paymentMethod = "GCash") => {
    const expenseName =
      householdExpensesBase.find((e) => e.id === expenseId)?.name ??
      "an expense";
    const submittedByMainTenant =
      currentHousehold.mainTenantId === currentMember.id;
    if (submittedByMainTenant) {
      setMemberStatuses((prev) => ({
        ...prev,
        [currentMember.id]: {
          ...(prev[currentMember.id] ?? {}),
          [expenseId]: "Paid",
        },
      }));
      setPendingReceipts((prev) =>
        prev.filter(
          (receipt) =>
            !(
              receipt.expenseId === expenseId &&
              receipt.memberId === currentMember.id
            ),
        ),
      );
      setNotifications((prev) => [
        {
          id: Date.now(),
          text: `${currentMember.nick} recorded payment for ${expenseName}. Main tenant payments do not need review.`,
          time: "Just now",
          Icon: CheckCircle2,
          today: true,
          memberId: currentMember.id,
        },
        ...prev,
      ]);
      return;
    }

    setMemberStatuses((prev) => ({
      ...prev,
      [currentMember.id]: {
        ...(prev[currentMember.id] ?? {}),
        [expenseId]: "Pending Verification",
      },
    }));
    setPendingReceipts((prev) =>
      prev.some(
        (receipt) =>
          receipt.expenseId === expenseId &&
          receipt.memberId === currentMember.id,
      )
        ? prev
        : [
            ...prev,
            {
              expenseId,
              memberId: currentMember.id,
              submittedAt: "Sept. 29, 2026",
              method: paymentMethod,
            },
          ],
    );
    setNotifications((prev) => [
      {
        id: Date.now(),
        text: `${currentMember.nick} submitted proof for ${expenseName}.`,
        time: "Just now",
        Icon: Upload,
        today: true,
        memberId: currentHousehold.mainTenantId,
      },
      ...prev,
    ]);
  };

  const acceptPayment = (expenseId: number, memberId: number) => {
    if (
      !manager ||
      !managerPendingExpenses.some(
        (item) => item.id === expenseId && item.submittedBy === memberId,
      )
    )
      return;
    const receipt = pendingReceipts.find(
      (item) => item.expenseId === expenseId && item.memberId === memberId,
    );
    if (!receipt) return;
    setMemberStatuses((prev) => {
      const memberRecord = prev[receipt.memberId] ?? {};
      return {
        ...prev,
        [receipt.memberId]: { ...memberRecord, [expenseId]: "Paid" },
      };
    });
    setPendingReceipts((prev) =>
      prev.filter(
        (item) =>
          !(item.expenseId === expenseId && item.memberId === receipt.memberId),
      ),
    );
    const expenseName =
      householdExpensesBase.find((e) => e.id === expenseId)?.name ??
      "your payment";
    const approverName = currentMember.nick;
    setNotifications((prev) => [
      {
        id: Date.now(),
        text: `${approverName} accepted your receipt for ${expenseName}.`,
        time: "Just now",
        Icon: CheckCircle2,
        today: true,
        memberId: receipt.memberId,
      },
      ...prev,
    ]);
  };

  const rejectPayment = (
    expenseId: number,
    memberId: number,
    reason: string,
  ) => {
    if (
      !manager ||
      !managerPendingExpenses.some(
        (item) => item.id === expenseId && item.submittedBy === memberId,
      )
    )
      return;
    const receipt = pendingReceipts.find(
      (item) => item.expenseId === expenseId && item.memberId === memberId,
    );
    if (!receipt) return;
    setMemberStatuses((prev) => {
      const memberRecord = prev[receipt.memberId] ?? {};
      return {
        ...prev,
        [receipt.memberId]: { ...memberRecord, [expenseId]: "Rejected" },
      };
    });
    setPendingReceipts((prev) =>
      prev.filter(
        (item) =>
          !(item.expenseId === expenseId && item.memberId === receipt.memberId),
      ),
    );
    const expenseName =
      householdExpensesBase.find((e) => e.id === expenseId)?.name ??
      "your payment";
    const approverName = currentMember.nick;
    setNotifications((prev) => [
      {
        id: Date.now(),
        text: `${approverName} rejected your receipt for ${expenseName}. ${reason || "Please upload a clearer proof."}`,
        time: "Just now",
        Icon: BellRing,
        today: true,
        memberId: receipt.memberId,
      },
      ...prev,
    ]);
  };

  const submitAwayDayRequest = (startDate: string, endDate: string) => {
    if (manager) return;
    const request: AwayDayRequest = {
      id: Date.now(),
      memberId: currentMember.id,
      householdId: currentHousehold.id,
      startDate,
      endDate,
      status: "Pending",
      submittedAt: "Just now",
    };
    setAwayDayRequests((previous) => [...previous, request]);
    setNotifications((previous) => [
      {
        id: Date.now() + 1,
        text: `${currentMember.nick} requested away days from ${formatAwayDate(startDate)} to ${formatAwayDate(endDate)}.`,
        time: "Just now",
        Icon: CalendarDays,
        today: true,
        memberId: currentHousehold.mainTenantId,
      },
      ...previous,
    ]);
    if (
      typeof Notification !== "undefined" &&
      Notification.permission === "granted"
    ) {
      new Notification("Away-day request", {
        body: `${currentMember.nick} requested ${formatAwayDate(startDate)} to ${formatAwayDate(endDate)}.`,
      });
    }
  };

  const resolveAwayDayRequest = (
    requestId: number,
    decision: "Approved" | "Rejected",
  ) => {
    if (!manager) return;
    const request = awayDayRequests.find(
      (item) =>
        item.id === requestId &&
        item.householdId === currentHousehold.id &&
        item.status === "Pending" &&
        item.memberId !== currentMember.id,
    );
    if (!request) return;
    setAwayDayRequests((previous) =>
      previous.map((item) =>
        item.id === requestId && item.status === "Pending"
          ? { ...item, status: decision }
          : item,
      ),
    );
    const action = decision === "Approved" ? "approved" : "rejected";
    setNotifications((previous) => [
      {
        id: Date.now(),
        text: `${currentMember.nick} ${action} your away-day request from ${formatAwayDate(request.startDate)} to ${formatAwayDate(request.endDate)}.`,
        time: "Just now",
        Icon: decision === "Approved" ? CheckCircle2 : XCircle,
        today: true,
        memberId: request.memberId,
      },
      ...previous,
    ]);
  };

  const resetDemo = () => {
    setMembers(MEMBERS);
    setHouseholds(DEFAULT_HOUSEHOLDS);
    setCustomExpenses({});
    setExpenseShares({});
    setApprovedMemberIds(MEMBERS.map((m) => m.id));
    setRemovedMemberIds([]);
    setJoinRequests([]);
    setProfilePhotos({});
    setTheme("light");
    setStatuses({
      1: "Unpaid",
      2: "Unpaid",
      3: "Pending Verification",
      4: "Paid",
      5: "Overdue",
    });
    setMemberStatuses({
      1: {
        1: "Unpaid",
        2: "Unpaid",
        3: "Pending Verification",
        4: "Paid",
        5: "Overdue",
      },
      2: { 1: "Paid", 2: "Unpaid", 3: "Unpaid", 4: "Paid", 5: "Unpaid" },
      3: { 1: "Paid", 2: "Paid", 3: "Paid", 4: "Paid", 5: "Paid" },
      4: { 1: "Unpaid", 2: "Unpaid", 3: "Unpaid", 4: "Paid", 5: "Unpaid" },
    });
    setPendingReceipts([
      {
        expenseId: 3,
        memberId: 1,
        submittedAt: "Sept. 9, 2026",
        method: "GCash",
      },
    ]);
    setNotifications(NOTIFICATIONS);
    setAwayDayRequests([]);
    setLinkedSources([]);
    setSelectedExpenseId(2);
    setScreen("dashboard");
  };

  const navToExpense = (id: number, dest: Screen = "expense-detail") => {
    setSelectedExpenseId(id);
    setScreen(dest);
  };

  const navToPayment = (id: number) => {
    setSelectedExpenseId(id);
    setScreen("make-payment");
  };

  const addExpense = (draft: {
    name: string;
    category: string;
    total: number;
    due: string;
    period: string;
    method: string;
    billingType: "Monthly" | "One-time";
    Icon: typeof Home;
    shares: Record<number, number>;
  }) => {
    if (!manager || !Number.isFinite(draft.total) || draft.total <= 0) return;
    const nextExpense: ExpenseRecord = {
      id: Date.now(),
      name: draft.name,
      category: draft.category,
      total: draft.total,
      myShare:
        draft.shares[currentMember.id] ??
        Math.round((draft.total / Math.max(approvedMembers.length, 1)) * 100) /
          100,
      due: draft.due,
      status: "Unpaid",
      period: draft.period,
      method: draft.method,
      billingType: draft.billingType,
      Icon: draft.Icon,
    };
    setCustomExpenses((prev) => ({
      ...prev,
      [currentHousehold.id]: [
        ...(prev[currentHousehold.id] ?? []),
        nextExpense,
      ],
    }));
    setExpenseShares((prev) => ({ ...prev, [nextExpense.id]: draft.shares }));
    setMemberStatuses((prev) => {
      const next = { ...prev };
      approvedMembers.forEach((member) => {
        next[member.id] = {
          ...(next[member.id] ?? {}),
          [nextExpense.id]: "Unpaid",
        };
      });
      return next;
    });
    setSelectedExpenseId(nextExpense.id);
    setNotifications((prev) => [
      {
        id: Date.now(),
        text: `${currentMember.nick} added ${nextExpense.name}. Member shares were calculated for ${currentHousehold.name}.`,
        time: "Just now",
        Icon: FilePlus,
        today: true,
        memberId: "all",
      },
      ...prev,
    ]);
  };

  const logout = () => {
    setCurrentMemberId(1);
    setScreen("welcome");
    window.location.hash = "welcome";
  };

  const registerMember = (
    member: AccountRecord,
    householdValue: string,
    role: "main" | "tenant",
    faceVerified: boolean,
    idUploaded: boolean,
    idType: string,
  ) => {
    const matchedHousehold = Object.values(households).find((household) =>
      inviteMatches(householdValue, household.inviteCode),
    );
    if (role === "tenant" && !matchedHousehold) return;
    const createdHouseholdId = `household-${member.id}`;
    const newInviteCode = makeInviteCode(
      householdValue || member.nick,
      member.id,
    );
    const targetHousehold =
      role === "main"
        ? {
            id: createdHouseholdId,
            name: householdValue.trim() || `${member.nick}'s Household`,
            inviteCode: newInviteCode,
            inviteLink: makeInviteLink(newInviteCode),
            mainTenantId: member.id,
            expenseIds: [],
            fixedBills: [],
          }
        : matchedHousehold;
    const householdForMember =
      targetHousehold ?? DEFAULT_HOUSEHOLDS[SUNRISE_HOUSEHOLD_ID];
    const memberRecord = { ...member, householdId: householdForMember.id };

    if (role === "main") {
      setHouseholds((prev) => ({
        ...prev,
        [householdForMember.id]: householdForMember,
      }));
      setApprovedMemberIds((prev) =>
        prev.includes(member.id) ? prev : [...prev, member.id],
      );
    }

    setMembers((prev) => [...prev, memberRecord]);
    setMemberStatuses((prev) => ({
      ...prev,
      [member.id]: {
        1: "Unpaid",
        2: "Unpaid",
        3: "Unpaid",
        4: "Unpaid",
        5: "Unpaid",
      },
    }));
    setCurrentMemberId(member.id);

    if (role === "tenant" && matchedHousehold) {
      setJoinRequests((prev) => [
        ...prev,
        {
          id: Date.now(),
          memberId: member.id,
          householdId: matchedHousehold.id,
          inviteCode: matchedHousehold.inviteCode,
          status: "Pending",
          submittedAt: "Just now",
          faceVerified,
          idUploaded,
          idType,
          faceImageLabel: member.faceImageLabel,
          idImageLabel: member.idImageLabel,
        },
      ]);
    }

    setNotifications((prev) => [
      {
        id: Date.now(),
        text:
          role === "main"
            ? `${member.name} created ${householdForMember.name}. Add fixed bills or monthly expenses to start calculations.`
            : `${member.name} requested to join ${householdForMember.name} and needs identity approval.`,
        time: "Just now",
        Icon: BadgeCheck,
        today: true,
        memberId: householdForMember.mainTenantId,
      },
      ...prev,
    ]);
  };

  const acceptJoinRequest = (requestId: number) => {
    const request = joinRequests.find((item) => item.id === requestId);
    if (!request) return;
    const household = households[request.householdId] ?? currentHousehold;
    const householdMembersAfterApproval = members.filter(
      (member) =>
        memberHouseholdId(member) === request.householdId &&
        (approvedMemberIds.includes(member.id) ||
          member.id === request.memberId),
    );
    const householdMemberIds = householdMembersAfterApproval.map(
      (member) => member.id,
    );
    const householdExpensesForApproval = [
      ...EXPENSES.filter((expense) =>
        household.expenseIds.includes(expense.id),
      ),
      ...(customExpenses[household.id] ?? []),
    ];
    const recalculatedShares = householdExpensesForApproval.reduce<
      Record<number, Record<number, number>>
    >((acc, expense) => {
      const share =
        Math.round(
          (expense.total / Math.max(householdMemberIds.length, 1)) * 100,
        ) / 100;
      acc[expense.id] = householdMemberIds.reduce<Record<number, number>>(
        (memberAcc, memberId) => {
          memberAcc[memberId] = share;
          return memberAcc;
        },
        {},
      );
      return acc;
    }, {});

    setJoinRequests((prev) =>
      prev.map((item) =>
        item.id === requestId ? { ...item, status: "Accepted" } : item,
      ),
    );
    setApprovedMemberIds((prev) =>
      prev.includes(request.memberId) ? prev : [...prev, request.memberId],
    );
    setRemovedMemberIds((prev) =>
      prev.filter((memberId) => memberId !== request.memberId),
    );
    setExpenseShares((prev) => ({ ...prev, ...recalculatedShares }));
    setMemberStatuses((prev) => {
      const next = { ...prev };
      householdMemberIds.forEach((memberId) => {
        const current = next[memberId] ?? {};
        const nextMemberStatuses = { ...current };
        householdExpensesForApproval.forEach((expense) => {
          nextMemberStatuses[expense.id] = current[expense.id] ?? "Unpaid";
        });
        next[memberId] = nextMemberStatuses;
      });
      return next;
    });
    const newbie = members.find((member) => member.id === request.memberId);
    const approver = members.find(
      (member) => member.id === household.mainTenantId,
    );
    setNotifications((prev) => [
      {
        id: Date.now(),
        text: `${approver?.nick ?? "Main tenant"} accepted ${newbie?.name ?? "the new tenant"} into ${household.name}. Shares have been recalculated.`,
        time: "Just now",
        Icon: CheckCircle2,
        today: true,
        memberId: "all",
      },
      ...prev,
    ]);
  };

  const rejectJoinRequest = (requestId: number) => {
    const request = joinRequests.find((item) => item.id === requestId);
    setJoinRequests((prev) =>
      prev.map((item) =>
        item.id === requestId ? { ...item, status: "Rejected" } : item,
      ),
    );
    if (request) {
      setNotifications((prev) => [
        {
          id: Date.now(),
          text: `${currentMember.nick} rejected your household join request. Please contact the main tenant.`,
          time: "Just now",
          Icon: XCircle,
          today: true,
          memberId: request.memberId,
        },
        ...prev,
      ]);
    }
  };

  const removeTenant = (memberId: number) => {
    if (
      !manager ||
      memberId === currentHousehold.mainTenantId ||
      !approvedMembers.some((member) => member.id === memberId)
    )
      return;
    const removedMember = members.find((member) => member.id === memberId);
    if (!removedMember) return;
    setApprovedMemberIds((previous) =>
      previous.filter((id) => id !== memberId),
    );
    setRemovedMemberIds((previous) =>
      previous.includes(memberId) ? previous : [...previous, memberId],
    );
    setNotifications((previous) => [
      {
        id: Date.now(),
        text: `${removedMember.nick} was removed from ${currentHousehold.name}. Previous expense and payment records are retained.`,
        time: "Just now",
        Icon: Users,
        today: true,
        memberId: "all",
      },
      ...previous,
    ]);
  };

  // ── Shared props bundles ──────────────────────────────────────────────────
  const sharedNav = { onNav: setScreen };
  const sharedProfileState = {
    householdName: currentHousehold.name,
    onSaveNickname: (nickname: string) =>
      setMembers((previous) =>
        previous.map((member) =>
          member.id === currentMember.id
            ? { ...member, nick: nickname }
            : member,
        ),
      ),
  };

  if (removedMemberIds.includes(currentMember.id)) {
    return (
      <MobileShell
        activeNav="dashboard"
        onNav={setScreen}
        title="Household access removed"
      >
        <div style={{ padding: 24 }}>
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 22,
              textAlign: "center",
            }}
          >
            <Shield size={30} color={C.unpaid} />
            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: 20,
                color: C.text,
              }}
            >
              You are no longer in this household
            </h2>
            <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.5 }}>
              Your existing expense and payment records are retained. Switch
              accounts or contact the main tenant if you think this was a
              mistake.
            </p>
            <button
              onClick={() => setScreen("login")}
              style={{
                background: C.primary,
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "12px 18px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Switch account
            </button>
          </div>
        </div>
      </MobileShell>
    );
  }

  const DESKTOP_SCREENS: Screen[] = [
    "dashboard",
    "expenses",
    "payments",
    "household",
    "reports",
    "away-days",
    "notifications",
    "profile",
  ];

  if (isWide && DESKTOP_SCREENS.includes(screen)) {
    if (screen === "dashboard")
      return (
        <DesktopDashboard
          screen={screen}
          onNav={setScreen}
          expensesLive={expensesLive}
          paymentProgress={paymentProgress}
          myUnpaid={myUnpaid}
          unpaidCount={unpaidCount}
          pendingQueue={pendingQueue}
          onSelectExpense={navToExpense}
          currentMember={currentMember}
          household={currentHousehold}
          members={approvedMembers}
          expenseShares={expenseShares}
          memberStatuses={memberStatuses}
          onSelectMember={(id) => {
            setSelectedMemberId(id);
            setScreen("member-detail");
          }}
          onLogout={logout}
        />
      );
    return (
      <div style={{ display: "flex", minHeight: "100vh", background: C.bg }}>
        <DesktopSidebar
          active={screen}
          onNav={setScreen}
          currentMember={currentMember}
          onLogout={logout}
        />
        <div
          className="desktop-page-content"
          style={{ marginLeft: 220, flex: 1, maxWidth: 680 }}
        >
          {screen === "expenses" && (
            <ExpensesScreen
              {...sharedNav}
              expensesLive={expensesLive}
              onSelectExpense={navToExpense}
              currentMember={currentMember}
            />
          )}
          {screen === "payments" && (
            <PaymentsScreen
              {...sharedNav}
              pendingQueue={pendingQueue}
              pendingExpenses={pendingExpenses}
              expensesLive={expensesLive}
              myPaid={myPaid}
              myPending={myPending}
              myUnpaid={myUnpaid}
              onSelectExpense={navToExpense}
              onPay={navToPayment}
              currentMember={currentMember}
              reviewerName={reviewerName}
            />
          )}
          {screen === "household" && (
            <HouseholdScreen
              {...sharedNav}
              currentMember={currentMember}
              members={approvedMembers}
              formerMembers={formerMembers}
              accounts={members}
              household={currentHousehold}
              expensesLive={expensesLive}
              expenseShares={expenseShares}
              memberStatuses={memberStatuses}
              joinRequests={joinRequests}
              onAcceptJoin={acceptJoinRequest}
              onRejectJoin={rejectJoinRequest}
              onRemoveMember={removeTenant}
              onSelectMember={(id) => {
                setSelectedMemberId(id);
                setScreen("member-detail");
              }}
            />
          )}
          {screen === "away-days" && (
            <AwayDaysScreen
              {...sharedNav}
              currentMember={currentMember}
              household={currentHousehold}
              members={approvedMembers}
              requests={awayDayRequests}
              manager={manager}
              onSubmit={submitAwayDayRequest}
              onResolve={resolveAwayDayRequest}
            />
          )}
          {screen === "member-detail" && (
            <MemberDetailScreen
              {...sharedNav}
              memberId={selectedMemberId}
              members={approvedMembers}
              household={currentHousehold}
              expensesLive={expensesLive}
              memberStatuses={memberStatuses}
              expenseShares={expenseShares}
            />
          )}
          {screen === "reports" && (
            <ReportsScreen
              {...sharedNav}
              household={currentHousehold}
              expensesLive={expensesLive}
              members={approvedMembers}
              memberStatuses={memberStatuses}
              expenseShares={expenseShares}
            />
          )}
          {screen === "notifications" && (
            <NotificationsScreen
              {...sharedNav}
              notifications={notifications}
              currentMember={currentMember}
              household={currentHousehold}
              accounts={members}
              joinRequests={joinRequests}
              onAcceptJoin={acceptJoinRequest}
              onRejectJoin={rejectJoinRequest}
            />
          )}
          {screen === "profile" && (
            <ProfileScreen
              {...sharedNav}
              {...sharedProfileState}
              onReset={resetDemo}
              currentMember={currentMember}
              linkedSources={linkedSources}
              theme={theme}
              onToggleTheme={() =>
                setTheme((t) => (t === "dark" ? "light" : "dark"))
              }
              profilePhotos={profilePhotos}
              onSetProfilePhoto={(id, value) =>
                setProfilePhotos((prev) => ({ ...prev, [id]: value }))
              }
            />
          )}
          {screen === "security" && <SecurityScreen {...sharedNav} />}
          {screen === "notif-prefs" && <NotifPrefsScreen {...sharedNav} />}
          {screen === "privacy" && <PrivacyScreen {...sharedNav} />}
          {screen === "household-settings" && (
            <HouseholdSettingsScreen
              {...sharedNav}
              household={currentHousehold}
              currentMember={currentMember}
            />
          )}
        </div>
      </div>
    );
  }

  switch (screen) {
    case "welcome":
      return <WelcomeScreen onNav={setScreen} />;
    case "login":
      return (
        <LoginScreen
          onNav={setScreen}
          currentMember={currentMember}
          onLogin={setCurrentMemberId}
          members={members}
        />
      );
    case "register":
      return (
        <RegisterScreen
          onNav={setScreen}
          onRegister={registerMember}
          nextMemberId={Math.max(...members.map((m) => m.id)) + 1}
          inviteCodes={Object.values(households).map(
            (household) => household.inviteCode,
          )}
          accounts={members}
        />
      );
    case "dashboard":
      return (
        <DashboardScreen
          onNav={setScreen}
          expensesLive={expensesLive}
          paymentProgress={paymentProgress}
          myUnpaid={myUnpaid}
          unpaidCount={unpaidCount}
          pendingQueue={pendingQueue}
          onSelectExpense={navToExpense}
          currentMember={currentMember}
          household={currentHousehold}
          onLogout={logout}
        />
      );
    case "expenses":
      return (
        <ExpensesScreen
          onNav={setScreen}
          expensesLive={expensesLive}
          onSelectExpense={navToExpense}
          currentMember={currentMember}
        />
      );
    case "expense-detail":
      return (
        <ExpenseDetailScreen
          onNav={setScreen}
          expense={selectedExpense}
          onPay={() => navToPayment(selectedExpense.id)}
          currentMember={currentMember}
          members={approvedMembers}
          memberStatuses={memberStatuses}
          expenseShares={expenseShares}
        />
      );
    case "add-expense":
      return (
        <AddExpenseScreen
          onNav={setScreen}
          currentMember={currentMember}
          members={approvedMembers}
          household={currentHousehold}
          awayDayRequests={awayDayRequests}
          onAddExpense={addExpense}
        />
      );
    case "payments":
      return (
        <PaymentsScreen
          onNav={setScreen}
          pendingQueue={pendingQueue}
          pendingExpenses={pendingExpenses}
          expensesLive={expensesLive}
          myPaid={myPaid}
          myPending={myPending}
          myUnpaid={myUnpaid}
          onSelectExpense={navToExpense}
          onPay={navToPayment}
          currentMember={currentMember}
          reviewerName={reviewerName}
        />
      );
    case "make-payment":
      return (
        <MakePaymentScreen
          onNav={setScreen}
          expense={selectedExpense}
          linkedSources={linkedSources}
          onLinkSource={(source) =>
            setLinkedSources((prev) => [source, ...prev])
          }
          onSubmit={(paymentMethod) => {
            submitPayment(selectedExpense.id, paymentMethod);
            setScreen("payment-submitted");
          }}
          reviewerName={reviewerName}
        />
      );
    case "link-account":
      return (
        <MakePaymentScreen
          onNav={setScreen}
          expense={selectedExpense}
          linkedSources={linkedSources}
          onLinkSource={(source) =>
            setLinkedSources((prev) => [source, ...prev])
          }
          onSubmit={() => setScreen("profile")}
          mode="link-only"
          reviewerName={reviewerName}
        />
      );
    case "payment-submitted":
      return (
        <PaymentSubmittedScreen
          onNav={setScreen}
          expense={selectedExpense}
          currentMember={currentMember}
          reviewerName={reviewerName}
        />
      );
    case "verify-payments":
      return (
        <VerifyPaymentsScreen
          onNav={setScreen}
          pendingExpenses={pendingExpenses}
          onAccept={acceptPayment}
          onReject={rejectPayment}
          currentMember={currentMember}
          members={approvedMembers}
        />
      );
    case "household":
      return (
        <HouseholdScreen
          onNav={setScreen}
          currentMember={currentMember}
          members={approvedMembers}
          formerMembers={formerMembers}
          accounts={members}
          household={currentHousehold}
          expensesLive={expensesLive}
          expenseShares={expenseShares}
          memberStatuses={memberStatuses}
          joinRequests={joinRequests}
          onAcceptJoin={acceptJoinRequest}
          onRejectJoin={rejectJoinRequest}
          onRemoveMember={removeTenant}
          onSelectMember={(id) => {
            setSelectedMemberId(id);
            setScreen("member-detail");
          }}
        />
      );
    case "away-days":
      return (
        <AwayDaysScreen
          onNav={setScreen}
          currentMember={currentMember}
          household={currentHousehold}
          members={approvedMembers}
          requests={awayDayRequests}
          manager={manager}
          onSubmit={submitAwayDayRequest}
          onResolve={resolveAwayDayRequest}
        />
      );
    case "member-detail":
      return (
        <MemberDetailScreen
          onNav={setScreen}
          memberId={selectedMemberId}
          members={approvedMembers}
          household={currentHousehold}
          expensesLive={expensesLive}
          memberStatuses={memberStatuses}
          expenseShares={expenseShares}
        />
      );
    case "notifications":
      return (
        <NotificationsScreen
          onNav={setScreen}
          notifications={notifications}
          currentMember={currentMember}
          household={currentHousehold}
          accounts={members}
          joinRequests={joinRequests}
          onAcceptJoin={acceptJoinRequest}
          onRejectJoin={rejectJoinRequest}
        />
      );
    case "reports":
      return (
        <ReportsScreen
          onNav={setScreen}
          household={currentHousehold}
          expensesLive={expensesLive}
          members={approvedMembers}
          memberStatuses={memberStatuses}
          expenseShares={expenseShares}
        />
      );
    case "profile":
      return (
        <ProfileScreen
          {...sharedProfileState}
          onNav={setScreen}
          onReset={resetDemo}
          currentMember={currentMember}
          linkedSources={linkedSources}
          theme={theme}
          onToggleTheme={() =>
            setTheme((t) => (t === "dark" ? "light" : "dark"))
          }
          profilePhotos={profilePhotos}
          onSetProfilePhoto={(id, value) =>
            setProfilePhotos((prev) => ({ ...prev, [id]: value }))
          }
        />
      );
    case "security":
      return <SecurityScreen onNav={setScreen} />;
    case "notif-prefs":
      return <NotifPrefsScreen onNav={setScreen} />;
    case "privacy":
      return <PrivacyScreen onNav={setScreen} />;
    case "support-ticket":
      return <SupportTicketScreen onNav={setScreen} />;
    case "household-settings":
      return (
        <HouseholdSettingsScreen
          onNav={setScreen}
          household={currentHousehold}
          currentMember={currentMember}
        />
      );
    default:
      return (
        <DashboardScreen
          onNav={setScreen}
          expensesLive={expensesLive}
          paymentProgress={paymentProgress}
          myUnpaid={myUnpaid}
          unpaidCount={unpaidCount}
          pendingQueue={pendingQueue}
          onSelectExpense={navToExpense}
          currentMember={currentMember}
          household={currentHousehold}
          onLogout={logout}
        />
      );
  }
}
