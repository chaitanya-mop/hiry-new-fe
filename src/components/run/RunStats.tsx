import React from 'react';
import { Users, Send, Eye, Reply, AlertTriangle, CheckCircle, Clock, Ban } from 'lucide-react';
import { CampaignStats } from '@/types/smartPush';

interface RunStatsProps {
  stats: CampaignStats;
  isLive?: boolean;
}

const RunStats: React.FC<RunStatsProps> = ({ stats, isLive = false }) => {
  const deliveryRate = stats.sent > 0 ? (stats.delivered / stats.sent) * 100 : 0;
  const openRate = stats.delivered > 0 ? (stats.opened / stats.delivered) * 100 : 0;
  const replyRate = stats.opened > 0 ? (stats.replied / stats.opened) * 100 : 0;

  const statCards = [
    {
      title: 'Total Targets',
      value: stats.total.toLocaleString(),
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Queued',
      value: stats.queued.toLocaleString(),
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      title: 'Sent',
      value: stats.sent.toLocaleString(),
      icon: Send,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      title: 'Delivered',
      value: stats.delivered.toLocaleString(),
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      subtitle: `${deliveryRate.toFixed(1)}% rate`
    },
    {
      title: 'Opened',
      value: stats.opened.toLocaleString(),
      icon: Eye,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      subtitle: `${openRate.toFixed(1)}% rate`
    },
    {
      title: 'Replied',
      value: stats.replied.toLocaleString(),
      icon: Reply,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      subtitle: `${replyRate.toFixed(1)}% rate`
    },
    {
      title: 'Bounced',
      value: stats.bounced.toLocaleString(),
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      title: 'Suppressed',
      value: stats.suppressed.toLocaleString(),
      icon: Ban,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200'
    }
  ];

  return (
    <div className="bg-white border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Campaign Performance</h3>
        {isLive && (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 animate-pulse"></div>
            <span className="text-sm text-green-600 font-medium">Live</span>
          </div>
        )}
      </div>

      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className={`stat-card border ${stat.borderColor} ${stat.bgColor}`}
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
              {isLive && index < 3 && (
                <div className="w-1 h-1 bg-green-500 animate-ping"></div>
              )}
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.title}</div>
            {stat.subtitle && (
              <div className="text-xs text-gray-500 mt-1">{stat.subtitle}</div>
            )}
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Campaign Progress</span>
          <span className="font-medium text-gray-900">
            {stats.total > 0 ? Math.round((stats.sent / stats.total) * 100) : 0}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2">
          <div
            className="bg-primary-600 h-2 transition-all duration-1000"
            style={{ width: `${stats.total > 0 ? (stats.sent / stats.total) * 100 : 0}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default RunStats;