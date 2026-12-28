import React from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  CalendarCheck,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  CreditCard,
  Database,
  Download,
  Eye,
  Gavel,
  Globe,
  Handshake,
  Image as ImageIcon,
  KeyRound,
  Landmark,
  Layers,
  LayoutGrid,
  Lock,
  MailCheck,
  MonitorSmartphone,
  MousePointerClick,
  Network,
  Palette,
  Send,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Table,
  Terminal,
  Type,
  Users,
  X,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  account_balance: Landmark,
  arrow_forward: ArrowRight,
  auto_awesome: Sparkles,
  calendar_month: CalendarDays,
  calendar_today: Calendar,
  check_circle: CheckCircle2,
  close: X,
  corporate_fare: Building2,
  credit_card: CreditCard,
  dashboard_customize: LayoutGrid,
  dataset: Database,
  devices_other: MonitorSmartphone,
  domain: Building2,
  download: Download,
  event_available: CalendarCheck,
  gavel: Gavel,
  groups: Users,
  handshake: Handshake,
  hub: Network,
  image: ImageIcon,
  insights: BarChart3,
  key: KeyRound,
  layers: Layers,
  lock: Lock,
  mark_email_read: MailCheck,
  monitoring: Activity,
  north_east: ArrowUpRight,
  palette: Palette,
  payments: Banknote,
  public: Globe,
  send: Send,
  shield: Shield,
  shopping_bag: ShoppingBag,
  smart_button: MousePointerClick,
  star: Star,
  table_chart: Table,
  task_alt: CheckCircle2,
  terminal: Terminal,
  text_fields: Type,
  verified: BadgeCheck,
  verified_user: ShieldCheck,
  view_timeline: CalendarRange,
  visibility: Eye,
  warning: AlertTriangle,
  work: Briefcase,
};

interface AppIconProps extends LucideProps {
  name: string;
}

export const AppIcon: React.FC<AppIconProps> = ({
  name,
  className = 'w-5 h-5',
  strokeWidth = 1.85,
  ...props
}) => {
  const IconComponent = ICON_MAP[name] ?? Database;
  return (
    <IconComponent
      className={`shrink-0 ${className}`}
      strokeWidth={strokeWidth}
      aria-hidden={props['aria-label'] ? undefined : true}
      {...props}
    />
  );
};
