import React from 'react';
import { Save } from 'lucide-react';

type Props = {
  remainingSec: number;
  totalSec: number;
  passed?: number;
  total?: number;
  onSave?: () => void;
};

export default function TimerStrip({ remainingSec, totalSec, passed = 0, total = 0, onSave }: Props) {
  const mm = Math.floor(remainingSec / 60).toString().padStart(2, '0');
  const ss = (remainingSec % 60).toString().padStart(2, '0');
  const pct = total ? Math.round((passed / total) * 100) : 0;
  const isTimeUp = remainingSec <= 0;
  
  return (
    <div className="fixed z-40 right-4 top-4 md:right-6 md:top-6
                    md:rounded-lg md:border md:bg-white md:shadow-sm
                    md:px-3 md:py-2
                    w-auto
                    max-md:left-0 max-md:right-0 max-md:bottom-0 max-md:top-auto max-md:rounded-none max-md:border-t
                    max-md:bg-white/95 max-md:backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex items-center gap-3 text-sm">
        <span className={`font-semibold tabular-nums ${isTimeUp ? 'text-red-600' : 'text-gray-900'}`}>
          {mm}:{ss}
        </span>
        <div className="h-2 w-28 bg-gray-200 rounded">
          <div 
            className={`h-2 rounded transition-colors ${isTimeUp ? 'bg-red-600' : 'bg-primary-600'}`} 
            style={{ width: `${pct}%` }} 
          />
        </div>
        <span className="text-gray-600">{passed}/{total}</span>
        {onSave && (
          <button 
            onClick={onSave} 
            className="ml-2 px-2 py-1 text-xs rounded bg-gray-900 text-white hover:bg-black flex items-center"
          >
            <Save className="w-3 h-3 mr-1" />
            Save
          </button>
        )}
      </div>
    </div>
  );
}