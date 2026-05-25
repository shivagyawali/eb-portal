import { 
  LayoutDashboard, 
  ShieldCheck, 
  Users, 
  FileText, 
  CreditCard, 
  FolderOpen, 
  HelpCircle, 
  Settings,
  History,
  ShieldAlert,
  BarChart3
} from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Policies', icon: ShieldCheck, path: '/policies' },
  { label: 'Employees', icon: Users, path: '/employees' },
  { label: 'Endorsements', icon: History, path: '/endorsements' },
  { label: 'Billing', icon: CreditCard, path: '/billing' },
  { label: 'Documents', icon: FolderOpen, path: '/documents' },
  { label: 'Claims', icon: FileText, path: '/claims' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Security', icon: ShieldAlert, path: '/security' },
];

export const SECONDARY_NAV_ITEMS = [
  { label: 'Support', icon: HelpCircle, path: '/support' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];
