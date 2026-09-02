import React, { useState } from 'react';
import { Target, Award, Crown, Medal, TrendingUp, IndianRupee, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { leaderboardData } from '../data';
import MetricCard from '../components/common/MetricCard';
import ExportButtons from '../components/common/ExportButtons';
import { exportToPdf } from '../utils/exportPdf';
import { exportToExcel } from '../utils/exportExcel';
import { formatCurrency, formatPercentage } from '../utils/formatters';

const TargetIncentivePage: React.FC = () => {
  const { targets } = useApp();

  const handleExportPdf = () => {
    exportToPdf({
      title: 'Target Allocation & Incentive Calculations',
      subtitle: 'September 2026 Monthly Performance Ledger',
      filename: 'Matikkal-Target-Incentives.pdf',
      headers: ['Rank', 'Employee Name', 'Target (₹)', 'Achieved (₹)', 'Ach %', 'Incentive (₹)'],
      data: leaderboardData.map(l => [
        `#${l.rank}`,
        l.employeeName,
        l.target,
        l.achievement,
        `${l.achievementPercentage}%`,
        l.totalIncentive
      ])
    });
  };

  const handleExportExcel = () => {
    exportToExcel({
      filename: 'Matikkal-Target-Incentives.xlsx',
      sheetName: 'Incentives',
      data: leaderboardData.map(l => ({
        Rank: l.rank,
        'Employee Name': l.employeeName,
        'Target (₹)': l.target,
        'Achieved (₹)': l.achievement,
        'Achievement (%)': l.achievementPercentage,
        'Base Incentive (₹)': l.baseIncentive,
        'Focus Product Bonus (₹)': l.focusProductBonus,
        'Star Bonus (₹)': l.starBonus,
        'Total Payout (₹)': l.totalIncentive,
        Badge: l.badge
      }))
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Target & Incentive Management</h2>
          <p className="text-sm text-slate-500 mt-1">
            Monthly Target Allocations, Achievement Slabs, Tiered Incentives & Star Leaderboard
          </p>
        </div>

        <ExportButtons onExportPdf={handleExportPdf} onExportExcel={handleExportExcel} />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Pool Allocated"
          value={formatCurrency(1250000)}
          subtitle="Monthly target: ₹1.25 Cr"
          icon={Target}
          color="primary"
        />
        <MetricCard
          title="Total Incentive Accrued"
          value={formatCurrency(leaderboardData.reduce((sum, l) => sum + l.totalIncentive, 0))}
          subtitle="To be disbursed in payroll"
          icon={IndianRupee}
          color="success"
        />
        <MetricCard
          title="Top Achiever"
          value="Priya Krishnan"
          subtitle="82.1% run-rate (Rank #1)"
          icon={Crown}
          color="warning"
        />
        <MetricCard
          title="Focus Product Bonus"
          value={formatCurrency(8500)}
          subtitle="Extra incentives earned"
          icon={Sparkles}
          color="info"
        />
      </div>

      {/* Leaderboard Showcase */}
      <div className="bg-gradient-to-br from-matikkal-primary to-matikkal-secondary text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-matikkal-gold/20 text-matikkal-gold rounded-xl">
              <TrophyIcon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Matikkal Star Performers Leaderboard</h3>
              <p className="text-xs text-emerald-200">September 2026 Live Standings</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-semibold">
            Updated Hourly
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {leaderboardData.map((emp) => (
            <div
              key={emp.employeeId}
              className={`p-5 rounded-xl border backdrop-blur-md transition-all ${
                emp.rank === 1
                  ? 'bg-gradient-to-b from-amber-500/20 to-amber-900/40 border-amber-400/50 shadow-xl'
                  : 'bg-white/10 border-white/20'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {emp.rank === 1 && <Crown className="w-6 h-6 text-amber-400" />}
                  {emp.rank === 2 && <Medal className="w-5 h-5 text-slate-300" />}
                  {emp.rank === 3 && <Medal className="w-5 h-5 text-amber-600" />}
                  <span className="text-lg font-bold">Rank #{emp.rank}</span>
                </div>
                <span className="px-2 py-0.5 bg-white/20 rounded text-xs font-mono font-bold">
                  {emp.achievementPercentage}%
                </span>
              </div>

              <h4 className="text-base font-bold mb-1">{emp.employeeName}</h4>
              <p className="text-xs text-emerald-200 mb-3">Target: {formatCurrency(emp.target)}</p>

              <div className="space-y-1.5 text-xs border-t border-white/20 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-300">Achieved:</span>
                  <span className="font-bold">{formatCurrency(emp.achievement)}</span>
                </div>
                <div className="flex justify-between text-amber-300">
                  <span>Earned Incentive:</span>
                  <span className="font-bold">{formatCurrency(emp.totalIncentive)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Allocation & Incentive Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Incentive Calculation Matrix</h3>
          <span className="text-xs text-slate-500">Tiered Formula: 90%+ (2%), 100%+ (4%), Focus Bonus</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase">
              <tr>
                <th className="px-5 py-3">Employee</th>
                <th className="px-5 py-3 text-right">Target (₹)</th>
                <th className="px-5 py-3 text-right">Achieved (₹)</th>
                <th className="px-5 py-3 text-right">Ach %</th>
                <th className="px-5 py-3 text-right">Base Incentive</th>
                <th className="px-5 py-3 text-right">Focus Bonus</th>
                <th className="px-5 py-3 text-right font-bold text-slate-900">Total Payout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {leaderboardData.map((row) => (
                <tr key={row.employeeId} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-bold text-slate-900">
                    <div>
                      <p>{row.employeeName}</p>
                      <p className="text-xs text-slate-400">{row.employeeId}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">{formatCurrency(row.target)}</td>
                  <td className="px-5 py-4 text-right font-bold text-slate-900">{formatCurrency(row.achievement)}</td>
                  <td className="px-5 py-4 text-right font-bold">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-xs">
                      {row.achievementPercentage}%
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right text-slate-700">{formatCurrency(row.baseIncentive)}</td>
                  <td className="px-5 py-4 text-right text-amber-600 font-semibold">{formatCurrency(row.focusProductBonus)}</td>
                  <td className="px-5 py-4 text-right font-bold text-emerald-700 text-base">
                    {formatCurrency(row.totalIncentive)}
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

function TrophyIcon(props: any) {
  return <Award {...props} />;
}

export default TargetIncentivePage;
