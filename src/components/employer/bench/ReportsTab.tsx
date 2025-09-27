import React, { useState, useEffect } from 'react';
import { Download, Calendar, TrendingUp, Users, Award, BarChart3, FileText, User } from 'lucide-react';
import { getReports } from '../../../lib/bench';
import { BenchReports } from '../../../types/bench';
import { LineChart, MetricCard } from '../../charts/ChartComponents';
import Swal from 'sweetalert2';

const ReportsTab: React.FC = () => {
  const [reports, setReports] = useState<BenchReports | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    from: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    to: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    loadReports();
  }, [dateRange]);

  const loadReports = async () => {
    setIsLoading(true);
    try {
      const data = await getReports({
        dateFrom: dateRange.from,
        dateTo: dateRange.to,
        granularity: 'day'
      });
      setReports(data);
    } catch (error) {
      console.error('Failed to load reports:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (!reports) return;

    // Fire custom event
    window.dispatchEvent(new CustomEvent('bench_report_export', { 
      detail: { dateRange, format: 'csv' } 
    }));

    Swal.fire({
      title: '📊 Exporting Report...',
      html: `
        <div class="text-center">
          <p>Generating CSV report for ${dateRange.from} to ${dateRange.to}</p>
          <div class="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p class="text-sm text-blue-800">Report will include candidate performance, submission stats, and timeline data</p>
          </div>
        </div>
      `,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Download CSV',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ed0055'
    }).then((result) => {
      if (result.isConfirmed) {
        // Simulate CSV download
        setTimeout(() => {
          Swal.fire({
            title: '✅ Report Downloaded!',
            text: 'Your bench performance report has been downloaded successfully.',
            icon: 'success',
            confirmButtonColor: '#ed0055',
            timer: 3000,
            timerProgressBar: true
          });
        }, 1500);
      }
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (!reports) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <BarChart3 className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="empty-state-title">No report data available</h3>
        <p className="empty-state-description">
          Unable to load report data. Please try again later.
        </p>
        <button onClick={loadReports} className="btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Date Range Selector */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="heading-md">Bench Performance Reports</h2>
            <p className="text-body">Track your recruitment metrics and candidate performance</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">From:</label>
              <input
                type="date"
                value={dateRange.from}
                onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
                className="form-input w-auto"
                aria-label="Report start date"
              />
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">To:</label>
              <input
                type="date"
                value={dateRange.to}
                onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
                className="form-input w-auto"
                aria-label="Report end date"
              />
            </div>
            <button
              onClick={handleExportCSV}
              className="btn-primary flex items-center"
              aria-label="Export report as CSV"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Today</h3>
          <div className="space-y-3">
            <MetricCard
              title="Submissions"
              value={reports.today.submissions}
              icon={<FileText className="w-6 h-6" />}
              color="blue"
            />
            <MetricCard
              title="Interviews"
              value={reports.today.interviews}
              icon={<Calendar className="w-6 h-6" />}
              color="purple"
            />
            <MetricCard
              title="Offers"
              value={reports.today.offers}
              icon={<Award className="w-6 h-6" />}
              color="green"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">This Week</h3>
          <div className="space-y-3">
            <MetricCard
              title="Submissions"
              value={reports.week.submissions}
              icon={<FileText className="w-6 h-6" />}
              color="blue"
            />
            <MetricCard
              title="Interviews"
              value={reports.week.interviews}
              icon={<Calendar className="w-6 h-6" />}
              color="purple"
            />
            <MetricCard
              title="Offers"
              value={reports.week.offers}
              icon={<Award className="w-6 h-6" />}
              color="green"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">This Month</h3>
          <div className="space-y-3">
            <MetricCard
              title="Submissions"
              value={reports.month.submissions}
              icon={<FileText className="w-6 h-6" />}
              color="blue"
            />
            <MetricCard
              title="Interviews"
              value={reports.month.interviews}
              icon={<Calendar className="w-6 h-6" />}
              color="purple"
            />
            <MetricCard
              title="Offers"
              value={reports.month.offers}
              icon={<Award className="w-6 h-6" />}
              color="green"
            />
          </div>
        </div>
      </div>

      {/* Submissions Timeline Chart */}
      <div className="card-elevated p-6">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h3 className="heading-sm">Submissions Timeline (30 days)</h3>
        </div>
        <LineChart 
          data={reports.submissionsTimeline.map(item => ({
            label: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            value: item.count
          }))}
          color="#3b82f6"
          height={250}
        />
      </div>

      {/* Candidate Performance Table */}
      <div className="card-elevated">
        <div className="p-6 border-b border-gray-100">
          <h3 className="heading-sm">Candidate Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Candidate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submissions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Interviews
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Offers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Success Rate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reports.candidatePerformance.map((performance) => (
                <tr key={performance.candidateId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-900">{performance.candidateName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900 tabular-nums">{performance.submissions}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-purple-600 tabular-nums">{performance.interviews}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-green-600 tabular-nums">{performance.offers}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-medium tabular-nums ${
                      performance.successRate >= 50 ? 'text-green-600' :
                      performance.successRate >= 30 ? 'text-orange-600' :
                      'text-red-600'
                    }`}>
                      {performance.successRate.toFixed(1)}%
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

export default ReportsTab;