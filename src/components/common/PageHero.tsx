import React from 'react';

interface KPI {
  label: string;
  value: string | number;
  color?: 'blue' | 'green' | 'orange' | 'purple' | 'gray';
  hideBelow?: 'sm' | 'md' | 'lg';
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  kpis?: KPI[];
  actions?: React.ReactNode[];
}

const PageHero: React.FC<PageHeroProps> = ({ title, subtitle, kpis, actions }) => {
  const getColorClass = (color: string) => {
    switch (color) {
      case 'blue':
        return 'text-blue-600';
      case 'green':
        return 'text-green-600';
      case 'orange':
        return 'text-orange-600';
      case 'purple':
        return 'text-purple-600';
      default:
        return 'text-gray-900';
    }
  };

  const getHideClass = (hideBelow?: string) => {
    switch (hideBelow) {
      case 'sm':
        return 'hidden sm:block';
      case 'md':
        return 'hidden md:block';
      case 'lg':
        return 'hidden lg:block';
      default:
        return '';
    }
  };

  return (
    <section className="bg-transparent">
      <div className="max-w-7xl mx-auto px-4">
        <div className="rounded-xl border border-gray-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          {/* Gradient top hairline */}
          <div className="h-[2px] rounded-t-xl bg-gradient-to-r from-pink-500 via-teal-400 to-fuchsia-600" />

          {/* Main row: title + actions + KPIs */}
          <div className="px-4 py-3 md:px-5 md:py-4 flex items-center justify-between gap-4 md:gap-6 flex-wrap">
            {/* LEFT: title/subtitle */}
            <div className="min-w-0">
              <h1 className="text-[22px] md:text-2xl font-bold text-gray-900 tracking-tight truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-gray-600 -mt-0.5 truncate">
                  {subtitle}
                </p>
              )}
            </div>

            {/* CENTER: actions */}
            {actions && actions.length > 0 && (
              <div className="order-last md:order-none flex items-center gap-2 ml-auto">
                {actions}
              </div>
            )}

            {/* RIGHT: KPI chips */}
            {kpis && kpis.length > 0 && (
              <ul className="flex items-center gap-3 md:gap-4 ml-auto min-w-0">
                {kpis.map((kpi, index) => (
                  <li
                    key={index}
                    className={`${getHideClass(kpi.hideBelow)} min-w-[110px]`}
                  >
                    <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
                      <span className="text-[11px] text-gray-500">{kpi.label}</span>
                      <span className={`ml-auto text-sm font-semibold tabular-nums truncate ${getColorClass(kpi.color || 'gray')}`}>
                        {kpi.value}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;