import React, { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'neutral';
    label?: string;
  };
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
  onClick?: () => void;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = 'primary',
  className = '',
  onClick
}) => {
  const colorClasses = {
    primary: 'from-matikkal-primary/10 to-matikkal-accent/10 border-matikkal-primary/20',
    success: 'from-green-50 to-emerald-50 border-green-200',
    warning: 'from-amber-50 to-yellow-50 border-amber-200',
    danger: 'from-red-50 to-rose-50 border-red-200',
    info: 'from-blue-50 to-cyan-50 border-blue-200'
  };

  const iconColorClasses = {
    primary: 'text-matikkal-primary bg-matikkal-primary/10',
    success: 'text-green-600 bg-green-100',
    warning: 'text-amber-600 bg-amber-100',
    danger: 'text-red-600 bg-red-100',
    info: 'text-blue-600 bg-blue-100'
  };

  const TrendIcon = trend?.direction === 'up' ? TrendingUp : trend?.direction === 'down' ? TrendingDown : Minus;
  const trendColorClass =
    trend?.direction === 'up' ? 'text-green-600' : trend?.direction === 'down' ? 'text-red-600' : 'text-slate-500';

  return (
    <div
      onClick={onClick}
      className={`bg-gradient-to-br ${colorClasses[color]} border rounded-xl p-5 shadow-sm hover:shadow-md transition-all ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>

        {Icon && (
          <div className={`p-3 rounded-lg ${iconColorClasses[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {trend && (
        <div className="flex items-center gap-1.5 pt-3 border-t border-slate-200/50">
          <TrendIcon className={`w-4 h-4 ${trendColorClass}`} />
          <span className={`text-sm font-semibold ${trendColorClass}`}>
            {trend.value > 0 ? '+' : ''}
            {trend.value}%
          </span>
          {trend.label && <span className="text-xs text-slate-500">{trend.label}</span>}
        </div>
      )}
    </div>
  );
};

export default MetricCard;
