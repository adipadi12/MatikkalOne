import React from 'react';
import {
  TrendingUp,
  MapPin,
  Building,
  Target,
  Award,
  AlertTriangle,
  FileCheck,
  DollarSign,
  PieChart as PieIcon,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import MetricCard from '../components/common/MetricCard';
import { formatCurrency, formatCurrencyCompact } from '../utils/formatters';

interface RsmDashboardProps {
  onNavigate?: (page: string) => void;
}

const RsmDashboard: React.FC<RsmDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { stockists, inventory } = useApp();

  const regionalTarget = 15000000;
  const regionalAchieved = 13800000;
  const regionalAchievementPct = ((regionalAchieved / regionalTarget) * 100).toFixed(1);

  const territoryBreakdown = [
    { name: 'Kochi Central (HQ)', target: 4500000, achieved: 4120000, runRate: 91.5, asm: 'Suresh Menon' },
    { name: 'Calicut Malabar', target: 5200000, achieved: 4950000, runRate: 95.2, asm: 'Deepak Nambiar' },
    { name: 'Thrissur Town', target: 3800000, achieved: 3680000, runRate: 96.8, asm: 'Vineeth Thomas' },
    { name: 'Trivandrum South', target: 4200000, achieved: 3450000, runRate: 82.1, asm: 'Manoj Pillai' }
  ];

  return (
    <div className="space-y-6">
      {/* RSM Strategy Banner */}
      <div className="bg-gradient-to-br from-matikkal-primary via-emerald-950 to-slate-900 text-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-matikkal-gold/20 text-matikkal-gold rounded-full text-xs font-bold border border-matikkal-gold/30">
              REGIONAL SALES MANAGER (RSM)
            </span>
            <span className="text-xs text-emerald-200">Region: Kerala & South Hub</span>
          </div>
          <h2 className="text-2xl font-bold">Strategy Hub - {user?.name} 📈</h2>
          <p className="text-xs text-emerald-100 mt-0.5">
            Regional Territory Rollups, Stockist Credit Limits, Primary Supply Chain & Market Expansion
          </p>
        </div>

        <button
          onClick={() => onNavigate?.('sales-analytics')}
          className="px-4 py-2 bg-matikkal-gold hover:bg-amber-400 text-slate-900 text-xs font-bold rounded-lg shadow transition-all flex items-center gap-2"
        >
          <BarChart3 className="w-4 h-4" />
          <span>Deep Analytics</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Regional MTD Revenue"
          value={formatCurrencyCompact(regionalAchieved)}
          subtitle={`Target: ${formatCurrencyCompact(regionalTarget)}`}
          icon={TrendingUp}
          color="primary"
          trend={{ value: 14.8, direction: 'up', label: 'vs last year' }}
        />
        <MetricCard
          title="Regional Run-Rate"
          value={`${regionalAchievementPct}%`}
          subtitle="Projected: 98.4% month-end"
          icon={Target}
          color="success"
        />
        <MetricCard
          title="Active Stockist Depots"
          value={stockists.length}
          subtitle="Distributors across region"
          icon={Building}
          color="info"
        />
        <MetricCard
          title="Top Performing Area"
          value="Thrissur Town"
          subtitle="96.8% Achievement"
          icon={Award}
          color="warning"
        />
      </div>

      {/* Territory Rollup Heat Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Area Performance Rollup</h3>
            <p className="text-xs text-slate-500">Supervised ASMs and Regional Coverage</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Area / Territory</th>
                <th className="px-5 py-3">Supervising ASM</th>
                <th className="px-5 py-3 text-right">Target (₹)</th>
                <th className="px-5 py-3 text-right">Achieved (₹)</th>
                <th className="px-5 py-3 text-right">Run-Rate %</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {territoryBreakdown.map((t, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-bold text-slate-900">{t.name}</td>
                  <td className="px-5 py-4 text-slate-700">{t.asm}</td>
                  <td className="px-5 py-4 text-right">{formatCurrency(t.target)}</td>
                  <td className="px-5 py-4 text-right font-bold text-emerald-800">
                    {formatCurrency(t.achieved)}
                  </td>
                  <td className="px-5 py-4 text-right font-bold text-slate-900">{t.runRate}%</td>
                  <td className="px-5 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        t.runRate >= 95
                          ? 'bg-emerald-100 text-emerald-800'
                          : t.runRate >= 90
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {t.runRate >= 95 ? 'Excellent' : t.runRate >= 90 ? 'On Track' : 'Needs Focus'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RsmDashboard;
