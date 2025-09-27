import React from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

// Beautiful Line Chart with gradient and animations
export const LineChart: React.FC<{
  data: { label: string; value: number }[];
  color?: string;
  height?: number;
}> = ({ data, color = '#ed0055', height = 200 }) => {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>No data available</p>
      </div>
    );
  }
  
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 300;
    const y = 150 - ((item.value - minValue) / range) * 120;
    return { x, y, value: item.value, label: item.label };
  });

  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  const areaData = `M 0 150 L ${points.map(p => `${p.x} ${p.y}`).join(' L ')} L 300 150 Z`;

  return (
    <div className="w-full" style={{ height }}>
      <svg width="100%" height="100%" viewBox="0 0 320 180" className="overflow-visible">
        <defs>
          <linearGradient id={`gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.05" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={i}
            x1="0"
            y1={30 + i * 30}
            x2="300"
            y2={30 + i * 30}
            stroke="#f1f5f9"
            strokeWidth="1"
            strokeDasharray="2,2"
          />
        ))}
        
        {/* Area fill */}
        <path
          d={areaData}
          fill={`url(#gradient-${color.replace('#', '')})`}
          className="animate-pulse"
          style={{ animationDuration: '3s' }}
        />
        
        {/* Main line */}
        <path
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
          className="transition-all duration-500"
        />
        
        {/* Data points */}
        {points.map((point, index) => (
          <g key={index}>
            <circle
              cx={point.x}
              cy={point.y}
              r="6"
              fill="white"
              stroke={color}
              strokeWidth="3"
              className="transition-all duration-300 hover:r-8 cursor-pointer drop-shadow-lg"
            />
            <circle
              cx={point.x}
              cy={point.y}
              r="3"
              fill={color}
              className="transition-all duration-300"
            />
            
            {/* Tooltip on hover */}
            <g className="opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <rect
                x={point.x - 25}
                y={point.y - 35}
                width="50"
                height="25"
                fill="rgba(0,0,0,0.8)"
                rx="6"
              />
              <text
                x={point.x}
                y={point.y - 25}
                textAnchor="middle"
                fill="white"
                fontSize="10"
                fontWeight="600"
              >
                {point.value}
              </text>
              <text
                x={point.x}
                y={point.y - 15}
                textAnchor="middle"
                fill="#fbbf24"
                fontSize="8"
              >
                {point.label}
              </text>
            </g>
          </g>
        ))}
        
        {/* Labels */}
        {points.map((point, index) => (
          <text
            key={index}
            x={point.x}
            y="170"
            textAnchor="middle"
            fill="#64748b"
            fontSize="11"
            fontWeight="500"
          >
            {point.label}
          </text>
        ))}
      </svg>
    </div>
  );
};

// Beautiful Donut Chart with animations
export const DonutChart: React.FC<{
  data: { label: string; value: number; color: string }[];
  size?: number;
}> = ({ data, size = 160 }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  if (total === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>No data available</p>
      </div>
    );
  }
  
  let cumulativePercentage = 0;
  const radius = 60;
  const strokeWidth = 20;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  return (
    <div className="flex items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <defs>
            {data.map((item, index) => (
              <linearGradient key={index} id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={item.color} stopOpacity="1" />
                <stop offset="100%" stopColor={item.color} stopOpacity="0.7" />
              </linearGradient>
            ))}
            <filter id="shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.2"/>
            </filter>
          </defs>
          
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={normalizedRadius}
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
            const strokeDashoffset = -((cumulativePercentage / 100) * circumference);
            cumulativePercentage += percentage;

            return (
              <circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={normalizedRadius}
                stroke={`url(#gradient-${index})`}
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                filter="url(#shadow)"
                className="transition-all duration-1000 hover:stroke-width-24"
                style={{
                  animation: `drawCircle 1.5s ease-out ${index * 0.2}s both`
                }}
              />
            );
          })}
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">{total}</div>
            <div className="text-sm text-gray-500 font-medium">Total</div>
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="ml-8 space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-3 group cursor-pointer">
            <div
              className="w-4 h-4 rounded-full shadow-sm group-hover:scale-110 transition-transform duration-200"
              style={{ backgroundColor: item.color }}
            />
            <div className="min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate group-hover:text-gray-700">
                {item.label}
              </div>
              <div className="text-xs text-gray-500">
                {item.value} ({((item.value / total) * 100).toFixed(1)}%)
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes drawCircle {
          from {
            stroke-dasharray: 0 ${circumference};
          }
          to {
            stroke-dasharray: ${circumference} ${circumference};
          }
        }
      `}</style>
    </div>
  );
};

// Beautiful Bar Chart with gradients and animations
export const BarChart: React.FC<{
  data: { label: string; value: number; color?: string }[];
  height?: number;
}> = ({ data, height = 200 }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  if (maxValue === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>No data available</p>
      </div>
    );
  }

  return (
    <div className="w-full p-4">
      <div className="flex items-end justify-center space-x-4" style={{ height: height - 40 }}>
        {data.map((item, index) => {
          const barHeight = Math.max(8, (item.value / maxValue) * (height - 80));
          const barColor = item.color || '#ed0055';
          
          return (
            <div key={index} className="flex flex-col items-center group" style={{ width: `${Math.min(80, 300 / data.length)}px` }}>
              <div className="relative w-full">
                {/* Bar with gradient */}
                <div
                  className="w-full rounded-t-xl transition-all duration-700 hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl relative overflow-hidden"
                  style={{
                    height: barHeight,
                    background: `linear-gradient(180deg, ${barColor} 0%, ${barColor}CC 100%)`,
                    minHeight: '8px',
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {/* Shine effect */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    style={{ transform: 'skewX(-20deg)' }}
                  />
                  
                  {/* Value label on hover */}
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-xl z-20">
                    <div className="text-center">
                      <div className="font-bold text-yellow-300">{item.value}%</div>
                      <div className="text-gray-300">{item.label}</div>
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </div>
              
              {/* Label */}
              <div className="text-xs text-gray-600 mt-3 text-center font-medium truncate w-full group-hover:text-gray-900 transition-colors">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
      
      <style>{`
        @keyframes slideUp {
          from {
            height: 0;
            opacity: 0;
          }
          to {
            height: var(--final-height);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

// Beautiful Progress Ring with gradient
export const ProgressRing: React.FC<{
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}> = ({ percentage, size = 120, strokeWidth = 8, color = '#ed0055', label }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={`ring-gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={`${color}80`} />
          </linearGradient>
          <filter id="ring-shadow">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.3"/>
          </filter>
        </defs>
        
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#ring-gradient-${color.replace('#', '')})`}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          filter="url(#ring-shadow)"
          className="transition-all duration-1000"
          style={{
            animation: 'drawRing 1.5s ease-out forwards'
          }}
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-gray-900 mb-1">{percentage}%</span>
        {label && <span className="text-xs text-gray-500 text-center font-medium">{label}</span>}
      </div>
      
      <style>{`
        @keyframes drawRing {
          from {
            stroke-dashoffset: ${circumference};
          }
          to {
            stroke-dashoffset: ${strokeDashoffset};
          }
        }
      `}</style>
    </div>
  );
};

// Beautiful Metric Card with animations
export const MetricCard: React.FC<{
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  color?: string;
}> = ({ title, value, change, trend, icon, color = 'blue' }) => {
  const trendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Activity;
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';
  const TrendIcon = trendIcon;

  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
    red: 'bg-red-50 text-red-600 border-red-100'
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-2 group-hover:text-gray-700 transition-colors">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors">{value}</p>
          {change && (
            <div className={`flex items-center ${trendColor} group-hover:scale-105 transition-transform`}>
              <TrendIcon className="w-4 h-4 mr-1" />
              <span className="text-sm font-semibold">{change}</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={`p-4 rounded-xl border-2 ${colorClasses[color as keyof typeof colorClasses]} group-hover:scale-110 transition-all duration-300 shadow-sm`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

// Beautiful Heatmap with smooth transitions
export const Heatmap: React.FC<{
  data: { day: string; value: number }[];
  maxValue?: number;
}> = ({ data, maxValue }) => {
  const max = maxValue || Math.max(...data.map(d => d.value));
  
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-2">
        {data.map((item, index) => {
          const intensity = max > 0 ? item.value / max : 0;
          const opacity = Math.max(0.1, intensity);
          
          return (
            <div
              key={index}
              className="aspect-square rounded-lg cursor-pointer hover:scale-125 transition-all duration-300 group relative shadow-sm hover:shadow-md"
              style={{
                background: `linear-gradient(135deg, rgba(237, 0, 85, ${opacity}) 0%, rgba(237, 0, 85, ${opacity * 0.7}) 100%)`,
                animationDelay: `${index * 20}ms`
              }}
            >
              {/* Tooltip */}
              <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap z-20 shadow-xl">
                <div className="text-center">
                  <div className="font-bold text-yellow-300">{item.day}</div>
                  <div className="text-gray-300">{item.value} activities</div>
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
              </div>
              
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-300 rounded-lg" />
            </div>
          );
        })}
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 font-medium">Less</span>
        <div className="flex space-x-1">
          {[0.2, 0.4, 0.6, 0.8, 1.0].map((opacity, index) => (
            <div
              key={index}
              className="w-3 h-3 rounded-sm shadow-sm"
              style={{ 
                background: `linear-gradient(135deg, rgba(237, 0, 85, ${opacity}) 0%, rgba(237, 0, 85, ${opacity * 0.7}) 100%)`
              }}
            />
          ))}
        </div>
        <span className="text-xs text-gray-500 font-medium">More</span>
      </div>
      
      <style>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .aspect-square {
          animation: fadeInScale 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// Beautiful Area Chart
export const AreaChart: React.FC<{
  data: { label: string; value: number }[];
  color?: string;
  height?: number;
}> = ({ data, color = '#ed0055', height = 200 }) => {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>No data available</p>
      </div>
    );
  }
  
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 300;
    const y = 20 + (1 - (item.value - minValue) / range) * 120;
    return { x, y, value: item.value, label: item.label };
  });

  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  const areaData = `M 0 140 L ${points.map(p => `${p.x} ${p.y}`).join(' L ')} L 300 140 Z`;

  return (
    <div className="w-full" style={{ height }}>
      <svg width="100%" height="100%" viewBox="0 0 320 160" className="overflow-visible">
        <defs>
          <linearGradient id={`area-gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.4" />
            <stop offset="50%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0.05" />
          </linearGradient>
          <filter id="area-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Grid */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={i}
            x1="0"
            y1={20 + i * 30}
            x2="300"
            y2={20 + i * 30}
            stroke="#f8fafc"
            strokeWidth="1"
            strokeDasharray="3,3"
          />
        ))}
        
        {/* Area fill */}
        <path
          d={areaData}
          fill={`url(#area-gradient-${color.replace('#', '')})`}
          className="transition-all duration-1000"
        />
        
        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#area-glow)"
          className="transition-all duration-1000"
        />
        
        {/* Data points */}
        {points.map((point, index) => (
          <g key={index}>
            <circle
              cx={point.x}
              cy={point.y}
              r="8"
              fill="white"
              stroke={color}
              strokeWidth="3"
              className="transition-all duration-300 hover:r-10 cursor-pointer drop-shadow-lg"
              filter="url(#area-glow)"
            />
            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              fill={color}
              className="transition-all duration-300 pointer-events-none"
            />
          </g>
        ))}
        
        {/* X-axis labels */}
        {points.map((point, index) => (
          <text
            key={index}
            x={point.x}
            y="155"
            textAnchor="middle"
            fill="#64748b"
            fontSize="11"
            fontWeight="600"
          >
            {point.label}
          </text>
        ))}
      </svg>
    </div>
  );
};

// Beautiful Radial Progress
export const RadialProgress: React.FC<{
  percentage: number;
  size?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}> = ({ percentage, size = 140, color = '#ed0055', label, sublabel }) => {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center group" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={`radial-gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="50%" stopColor={`${color}DD`} />
            <stop offset="100%" stopColor={`${color}BB`} />
          </linearGradient>
          <filter id="radial-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        
        {/* Progress track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#radial-gradient-${color.replace('#', '')})`}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          filter="url(#radial-glow)"
          className="transition-all duration-1000 group-hover:stroke-width-14"
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-900 group-hover:scale-110 transition-transform duration-300">
          {percentage}%
        </span>
        {label && (
          <span className="text-sm text-gray-600 text-center font-medium mt-1 group-hover:text-gray-700 transition-colors">
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-xs text-gray-500 text-center mt-1">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};

// Beautiful Gauge Chart
export const GaugeChart: React.FC<{
  percentage: number;
  size?: number;
  color?: string;
  label?: string;
}> = ({ percentage, size = 160, color = '#ed0055', label }) => {
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * Math.PI; // Half circle
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size / 2 + 40 }}>
      <svg width={size} height={size / 2 + 40} className="overflow-visible">
        <defs>
          <linearGradient id={`gauge-gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <filter id="gauge-shadow">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.2"/>
          </filter>
        </defs>
        
        {/* Background arc */}
        <path
          d={`M ${strokeWidth/2} ${size/2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth/2} ${size/2}`}
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
        />
        
        {/* Progress arc */}
        <path
          d={`M ${strokeWidth/2} ${size/2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth/2} ${size/2}`}
          stroke={`url(#gauge-gradient-${color.replace('#', '')})`}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          filter="url(#gauge-shadow)"
          className="transition-all duration-300"
        />
        
        {/* Center indicator */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r="6"
          fill={color}
          className="drop-shadow-lg"
        />
      </svg>
      
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-2xl font-bold text-gray-900 mb-1">{percentage}%</div>
        {label && <div className="text-sm text-gray-600 font-medium">{label}</div>}
      </div>
    </div>
  );
};