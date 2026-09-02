import React from 'react';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Building2,
  Package,
  FileText,
  MapPin,
  Target,
  Receipt,
  BarChart3,
  UserSquare2,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentPage, onNavigate }) => {
  const { user } = useAuth();

  const menuByRole = {
    admin: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Management Dashboard', badge: null },
      { id: 'sales-analytics', icon: BarChart3, label: 'Sales Analytics & BI', badge: null },
      { id: 'doctors', icon: Stethoscope, label: 'Doctor CRM', badge: null },
      { id: 'chemists', icon: Building2, label: 'Chemist Management', badge: null },
      { id: 'stockists', icon: Package, label: 'Stockist Management', badge: 'alert' },
      { id: 'dpr', icon: FileText, label: 'DPR Management', badge: '3' },
      { id: 'attendance', icon: MapPin, label: 'Attendance & Field Tracking', badge: null },
      { id: 'targets', icon: Target, label: 'Target & Incentives', badge: null },
      { id: 'expenses', icon: Receipt, label: 'Expense Management', badge: '5' },
      { id: 'hr', icon: UserSquare2, label: 'HR & Employees', badge: '1' }
    ],
    mr: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'My Dashboard', badge: null },
      { id: 'attendance', icon: MapPin, label: 'Attendance & Check-in', badge: null },
      { id: 'dpr', icon: FileText, label: 'Daily Performance Report', badge: null },
      { id: 'doctors', icon: Stethoscope, label: 'My Doctors', badge: null },
      { id: 'chemists', icon: Building2, label: 'My Chemists', badge: null },
      { id: 'targets', icon: Target, label: 'My Targets & Incentives', badge: null },
      { id: 'expenses', icon: Receipt, label: 'My Expense Claims', badge: null }
    ],
    asm: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Territory Dashboard', badge: null },
      { id: 'dpr', icon: FileText, label: 'DPR Approvals', badge: '3' },
      { id: 'attendance', icon: MapPin, label: 'Team Attendance', badge: null },
      { id: 'doctors', icon: Stethoscope, label: 'Doctor CRM', badge: null },
      { id: 'chemists', icon: Building2, label: 'Chemist Management', badge: null },
      { id: 'targets', icon: Target, label: 'Team Targets', badge: null },
      { id: 'expenses', icon: Receipt, label: 'Expense Approvals', badge: '2' },
      { id: 'sales-analytics', icon: BarChart3, label: 'Territory Analytics', badge: null }
    ],
    rsm: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Regional Dashboard', badge: null },
      { id: 'sales-analytics', icon: BarChart3, label: 'Regional Analytics', badge: null },
      { id: 'stockists', icon: Package, label: 'Stockist Management', badge: 'alert' },
      { id: 'dpr', icon: FileText, label: 'DPR Review', badge: null },
      { id: 'targets', icon: Target, label: 'Regional Targets', badge: null },
      { id: 'expenses', icon: Receipt, label: 'Expense Review', badge: null }
    ],
    stockist: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'My Portal', badge: null },
      { id: 'stockists', icon: Package, label: 'Inventory & Stock', badge: 'alert' },
      { id: 'sales-analytics', icon: BarChart3, label: 'My Sales Report', badge: null }
    ],
    hr: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'HR Dashboard', badge: null },
      { id: 'hr', icon: UserSquare2, label: 'Employee Management', badge: '1' },
      { id: 'attendance', icon: MapPin, label: 'Attendance Records', badge: null },
      { id: 'expenses', icon: Receipt, label: 'Expense Approvals', badge: '5' },
      { id: 'targets', icon: Target, label: 'Target & Incentives', badge: null }
    ]
  };

  const menuItems = user?.role ? menuByRole[user.role] : [];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block fixed left-0 top-[61px] h-[calc(100vh-61px)] w-64 bg-white border-r border-slate-200 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full overflow-y-auto py-4">
          <nav className="px-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-matikkal-primary to-matikkal-accent text-white shadow-md'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                        item.badge === 'alert'
                          ? 'bg-red-100 text-red-700'
                          : isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-matikkal-gold/20 text-matikkal-gold'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-4 h-4" />}
                </button>
              );
            })}
          </nav>

          {/* Branding Footer */}
          <div className="absolute bottom-4 left-0 right-0 px-6">
            <div className="p-4 bg-gradient-to-br from-matikkal-primary/5 to-matikkal-accent/5 rounded-lg border border-matikkal-primary/10">
              <p className="text-xs text-matikkal-primary font-semibold">Matikkal Ayurveda</p>
              <p className="text-xs text-slate-500 mt-0.5">Excellence in Ayurvedic Healthcare</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40 top-[61px]"
            onClick={() => onNavigate(currentPage)} // Close on overlay click
          />
          <aside className="lg:hidden fixed left-0 top-[61px] h-[calc(100vh-61px)] w-64 bg-white border-r border-slate-200 z-50 overflow-y-auto">
            <div className="py-4">
              <nav className="px-3 space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-matikkal-primary to-matikkal-accent text-white shadow-md'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                        <span className="font-medium text-sm">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                            item.badge === 'alert'
                              ? 'bg-red-100 text-red-700'
                              : isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-matikkal-gold/20 text-matikkal-gold'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>
        </>
      )}
    </>
  );
};

export default Sidebar;
