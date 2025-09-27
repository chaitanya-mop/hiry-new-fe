import React, { useState } from 'react';
import { Clock, User, CheckCircle, Send, Eye, Reply, AlertTriangle, Ban } from 'lucide-react';
import { Activity } from '@/types/smartPush';

interface RunActivityTableProps {
  activities: Activity[];
  isLoading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

const RunActivityTable: React.FC<RunActivityTableProps> = ({
  activities,
  isLoading = false,
  onLoadMore,
  hasMore = false
}) => {
  const [filter, setFilter] = useState<string>('all');

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'queued':
        return <Clock className="w-4 h-4 text-orange-600" />;
      case 'sent':
        return <Send className="w-4 h-4 text-blue-600" />;
      case 'delivered':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'opened':
        return <Eye className="w-4 h-4 text-indigo-600" />;
      case 'replied':
        return <Reply className="w-4 h-4 text-emerald-600" />;
      case 'bounced':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'suppressed':
        return <Ban className="w-4 h-4 text-gray-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'queued':
        return 'text-orange-600 bg-orange-50';
      case 'sent':
        return 'text-blue-600 bg-blue-50';
      case 'delivered':
        return 'text-green-600 bg-green-50';
      case 'opened':
        return 'text-indigo-600 bg-indigo-50';
      case 'replied':
        return 'text-emerald-600 bg-emerald-50';
      case 'bounced':
        return 'text-red-600 bg-red-50';
      case 'suppressed':
        return 'text-gray-600 bg-gray-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(activity => activity.action === filter);

  const actionCounts = activities.reduce((acc, activity) => {
    acc[activity.action] = (acc[activity.action] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="bg-white border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Activity Feed</h3>
          <div className="flex space-x-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-1 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Activities ({activities.length})</option>
              <option value="sent">Sent ({actionCounts.sent || 0})</option>
              <option value="delivered">Delivered ({actionCounts.delivered || 0})</option>
              <option value="opened">Opened ({actionCounts.opened || 0})</option>
              <option value="replied">Replied ({actionCounts.replied || 0})</option>
              <option value="bounced">Bounced ({actionCounts.bounced || 0})</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {isLoading ? (
          <div className="space-y-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="activity-row animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-gray-200"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 w-1/2"></div>
                  </div>
                  <div className="h-4 bg-gray-200 w-20"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="activity-row">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3">
                    {getActionIcon(activity.action)}
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">
                        {activity.recruiterId}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium ${getActionColor(activity.action)}`}>
                        {activity.action.charAt(0).toUpperCase() + activity.action.slice(1)}
                      </span>
                      {activity.detail && (
                        <span className="text-sm text-gray-600">{activity.detail}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    {new Date(activity.time).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}

            {filteredActivities.length === 0 && (
              <div className="p-12 text-center">
                <Clock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">No activities yet</p>
              </div>
            )}

            {hasMore && (
              <div className="p-4 border-t border-gray-200 text-center">
                <button
                  onClick={onLoadMore}
                  className="px-4 py-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Load More Activities
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default RunActivityTable;