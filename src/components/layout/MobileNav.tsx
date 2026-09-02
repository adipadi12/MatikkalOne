import React from 'react';
import {
  LayoutDashboard,
  FileText,
  MapPin,
  Target,
  Receipt
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface MobileNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

interface MobileNavItem {
  id: string;
  icon: any;
  label: string;
  badge?: string | null;
}

const MobileNav: React.FC<MobileNavProps> = ({ currentPage, onNavigate }) => {
  const { user } = useAuth();

  // Quick access items for mobile bottom navigation (role-aware)
  const mobileNavByRole: Record<string, MobileNavItem[]> = {
    admin: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'sales-analytics', icon: Target, label: 'Analytics' },
      { id: 'dpr', icon: FileText, label: 'DPR', badge: '3' },
      { id: 'expenses', icon: Receipt, label: 'Expenses', badge: '5' }
    ],
    mr: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
      { id: 'attendance', icon: MapPin, label: 'Check-in' },
      { id: 'dpr', icon: FileText, label: 'DPR' },
      { id: 'targets', icon: Target, label: 'Targets' }
    ],
    asm: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'dpr', icon: FileText, label: 'DPR', badge: '3' },
      { id: 'attendance', icon: MapPin, label: 'Team' },
      { id: 'expenses', icon: Receipt, label: 'Expenses', badge: '2' }
    ],
    rsm: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'sales-analytics', icon: Target, label: 'Analytics' },
      { id: 'dpr', icon: FileText, label: 'DPR' },
      { id: 'expenses', icon: Receipt, label: 'Expenses' }
    ],
    stockist: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Portal' },
      { id: 'stockists', icon: Receipt, label: 'Inventory', badge: 'alert' },
      { id: 'sales-analytics', icon: Target, label: 'Sales' }
    ],
    hr: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'hr', icon: MapPin, label: 'Employees', badge: '1' },
      { id: 'attendance', icon: FileText, label: 'Attendance' },
      { id: 'expenses', icon: Receipt, label: 'Expenses', badge: '5' }
    ]
  };

  const navItems = user?.role ? mobileNavByRole[user.role] : mobileNavByRole.mr;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 safe-area-inset-bottom">
      <nav className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all flex-1 ${
                isActive ? 'text-matikkal-primary' : 'text-slate-500'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-6 h-6 ${isActive ? 'text-matikkal-primary' : 'text-slate-400'}`}
                />
                {item.badge && (
                  <span
                    className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] font-bold rounded-full ${
                      item.badge === 'alert'
                        ? 'bg-red-500 text-white px-1'
                        : 'bg-matikkal-gold text-white px-1'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] font-medium ${
                  isActive ? 'text-matikkal-primary' : 'text-slate-500'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-matikkal-primary rounded-t-full" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default MobileNav;
