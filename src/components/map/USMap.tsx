import React from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { geoCentroid } from 'd3-geo';
import { StateCode } from '@/types/smartPush';

// US Atlas TopoJSON URL
const geoUrl = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// FIPS → USPS state code mapping
const FIPS_TO_USPS: Record<string, string> = {
  '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA', '08': 'CO', '09': 'CT', '10': 'DE',
  '11': 'DC', '12': 'FL', '13': 'GA', '15': 'HI', '16': 'ID', '17': 'IL', '18': 'IN', '19': 'IA',
  '20': 'KS', '21': 'KY', '22': 'LA', '23': 'ME', '24': 'MD', '25': 'MA', '26': 'MI', '27': 'MN',
  '28': 'MS', '29': 'MO', '30': 'MT', '31': 'NE', '32': 'NV', '33': 'NH', '34': 'NJ', '35': 'NM',
  '36': 'NY', '37': 'NC', '38': 'ND', '39': 'OH', '40': 'OK', '41': 'OR', '42': 'PA', '44': 'RI',
  '45': 'SC', '46': 'SD', '47': 'TN', '48': 'TX', '49': 'UT', '50': 'VT', '51': 'VA', '53': 'WA',
  '54': 'WV', '55': 'WI', '56': 'WY'
};

// State name mapping (used in tooltip)
const STATE_NAMES: Record<string, string> = {
  'AL': 'Alabama', 'AK': 'Alaska', 'AZ': 'Arizona', 'AR': 'Arkansas', 'CA': 'California',
  'CO': 'Colorado', 'CT': 'Connecticut', 'DE': 'Delaware', 'FL': 'Florida', 'GA': 'Georgia',
  'HI': 'Hawaii', 'ID': 'Idaho', 'IL': 'Illinois', 'IN': 'Indiana', 'IA': 'Iowa',
  'KS': 'Kansas', 'KY': 'Kentucky', 'LA': 'Louisiana', 'ME': 'Maine', 'MD': 'Maryland',
  'MA': 'Massachusetts', 'MI': 'Michigan', 'MN': 'Minnesota', 'MS': 'Mississippi', 'MO': 'Missouri',
  'MT': 'Montana', 'NE': 'Nebraska', 'NV': 'Nevada', 'NH': 'New Hampshire', 'NJ': 'New Jersey',
  'NM': 'New Mexico', 'NY': 'New York', 'NC': 'North Carolina', 'ND': 'North Dakota', 'OH': 'Ohio',
  'OK': 'Oklahoma', 'OR': 'Oregon', 'PA': 'Pennsylvania', 'RI': 'Rhode Island', 'SC': 'South Carolina',
  'SD': 'South Dakota', 'TN': 'Tennessee', 'TX': 'Texas', 'UT': 'Utah', 'VT': 'Vermont',
  'VA': 'Virginia', 'WA': 'Washington', 'WV': 'West Virginia', 'WI': 'Wisconsin', 'WY': 'Wyoming'
};

interface USMapProps {
  selectedStates: StateCode[];
  onStateClick: (stateCode: StateCode) => void;
  stateData: Record<StateCode, { count: number; cities: any[] }>;
  className?: string;
}

const USMap: React.FC<USMapProps> = ({
  selectedStates,
  onStateClick,
  stateData,
  className = ''
}) => {
  const [hoveredState, setHoveredState] = React.useState<string | null>(null);
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  const handleStateClick = (geo: any) => {
    const fipsCode = String(geo.id).padStart(2, '0');
    const stateCode = FIPS_TO_USPS[fipsCode];
    if (stateCode) onStateClick(stateCode as StateCode);
  };

  const handleMouseEnter = (geo: any, event: React.MouseEvent) => {
    const fipsCode = String(geo.id).padStart(2, '0');
    const stateCode = FIPS_TO_USPS[fipsCode];
    if (stateCode) setHoveredState(stateCode);
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  const handleMouseLeave = () => setHoveredState(null);

  const getStateFill = (geo: any) => {
    const fipsCode = String(geo.id).padStart(2, '0');
    const stateCode = FIPS_TO_USPS[fipsCode];
    if (stateCode && selectedStates.includes(stateCode as StateCode)) return '#ed0055';
    if (hoveredState === stateCode) return '#f87171';
    return '#e5e7eb';
  };

  const getTooltipContent = (stateCode: string) => {
    const stateName = STATE_NAMES[stateCode] || stateCode;
    const recruiterCount = stateData[stateCode as StateCode]?.count || 0;
    return { name: stateName, code: stateCode, count: recruiterCount };
  };

  const tooltipStyles: React.CSSProperties = {
    position: 'fixed',
    left: mousePosition.x + 15,
    top: mousePosition.y - 10,
    transform: 'translateY(-100%)',
    backgroundColor: '#1f2937',
    color: 'white',
    padding: '12px 16px',
    borderRadius: '12px',
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
    border: '1px solid #374151',
    maxWidth: '240px',
    zIndex: 1000,
    pointerEvents: 'none',
    fontSize: '14px',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  };

  return (
    <div className={`map-container ${className} relative`}>
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Select Target States</h2>
        <p className="text-gray-600">Click on states to select your target locations</p>
      </div>

      <div
        className="relative bg-white border border-gray-200 rounded-lg p-4"
        style={{ overflow: 'visible', zIndex: 0 }}
        onMouseMove={handleMouseMove}
      >
        <ComposableMap
          projection="geoAlbersUsa"
          width={800}
          height={500}
          projectionConfig={{ scale: 1000 }}
        >
          {/* 1) Draw the states */}
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const fipsCode = String(geo.id).padStart(2, '0');
                const stateCode = FIPS_TO_USPS[fipsCode];
                const isSelected = !!stateCode && selectedStates.includes(stateCode as StateCode);

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => handleStateClick(geo)}
                    onMouseEnter={(event) => handleMouseEnter(geo, event)}
                    onMouseLeave={handleMouseLeave}
                    fill={getStateFill(geo)}
                    stroke="#ffffff"
                    strokeWidth={isSelected ? 2 : 1}
                    style={{
                      default: { outline: 'none', cursor: 'pointer' },
                      hover: { outline: 'none', cursor: 'pointer' },
                      pressed: { outline: 'none' }
                    }}
                  />
                );
              })
            }
          </Geographies>

          {/* 2) Labels from centroids (always visible) */}
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const fipsCode = String(geo.id).padStart(2, '0');
                const code = FIPS_TO_USPS[fipsCode];
                if (!code) return null;

                const [x, y] = geoCentroid(geo as any);
                const isSelected = selectedStates.includes(code as StateCode);
                const isHovered = hoveredState === code;

                return (
                  <text
                    key={`label-${code}`}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={700}
                    fill={isSelected ? '#ffffff' : '#374151'}
                    style={{
                      pointerEvents: 'none',
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      filter: isHovered ? 'brightness(1.2)' : 'none',
                      paintOrder: 'stroke',
                      stroke: isSelected ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.9)',
                      strokeWidth: 2
                    }}
                  >
                    {code}
                  </text>
                );
              })
            }
          </Geographies>
        </ComposableMap>

        {/* Tooltip */}
        {hoveredState && (
          <div style={tooltipStyles}>
            <div style={{ fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>
              {(() => {
                const t = getTooltipContent(hoveredState);
                return `${t.name} (${t.code})`;
              })()}
            </div>
            <div style={{ color: '#93c5fd', fontWeight: 500, marginBottom: '8px' }}>
              {(() => {
                const t = getTooltipContent(hoveredState);
                return `${t.count.toLocaleString()} recruiters available`;
              })()}
            </div>
            <div
              style={{
                color: '#fde047',
                fontWeight: 500,
                borderTop: '1px solid #4b5563',
                paddingTop: '8px',
                fontSize: '12px'
              }}
            >
              💡 Click to select this state
            </div>
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: '24px',
                width: 0,
                height: 0,
                borderLeft: '6px solid transparent',
                borderRight: '6px solid transparent',
                borderTop: '6px solid #1f2937'
              }}
            />
          </div>
        )}

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center space-x-8 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ background: '#ed0055' }} />
            <span className="text-gray-700 font-medium">Selected States</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ background: '#f87171' }} />
            <span className="text-gray-700 font-medium">Hover State</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded" style={{ background: '#e5e7eb' }} />
            <span className="text-gray-700 font-medium">Available States</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default USMap;
