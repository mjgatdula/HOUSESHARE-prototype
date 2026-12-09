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
import { CashLogo } from "./CashLogo";

export const PAYMENT_METHODS = [
  {
    id: "GCash",
    label: "GCash",
    logoUrl: gcashLogo,
    fallback: "GC",
    fallbackBg: "#0A46E4",
    needsProof: true,
  },
  {
    id: "Maya",
    label: "Maya",
    logoUrl: mayaLogo,
    fallback: "maya",
    fallbackBg: "#00B14F",
    needsProof: true,
  },
  {
    id: "PayPal",
    label: "PayPal",
    logoUrl: paypalLogo,
    fallback: "PP",
    fallbackBg: "#003087",
    needsProof: true,
  },
  {
    id: "Cash",
    label: "Cash",
    Logo: () => <CashLogo size={36} />,
    needsProof: false,
  },
];
