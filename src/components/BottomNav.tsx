import { TabKey } from '../types';
import { PosterWordmark } from './PosterWordmark';

interface BottomNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  counts?: {
    compras?: number;
    pend?: number;
  };
}

/**
 * Floating squarish monochrome tab bar (solid matte, no liquid glass):
 * - Detached opaque obsidian bar with crisp rounded-[12px] corners
 * - Active tab snaps to solid white with pure black deformed SVG wordmarks
 * - Inactive tabs render muted white SVG wordmarks
 */
const NAV_ITEMS: Array<{
  key: TabKey;
  label: string;
  growClass: string;
  heightClass: string;
  rhythm?: number[];
  widthScale?: number[];
}> = [
  {
    key: 'cal',
    label: 'CAL.',
    growClass: 'flex-[1]',
    heightClass: 'h-[13px]',
    rhythm: [1.0, 0.92, 1.0, 0.9],
    widthScale: [1.08, 0.95, 1.0, 1.05],
  },
  {
    key: 'menu',
    label: 'MENÚ',
    growClass: 'flex-[1.15]',
    heightClass: 'h-[16.5px] -mt-[3.5px]',
    rhythm: [1.0, 0.92, 1.0, 0.95],
    widthScale: [1.06, 0.94, 1.0, 1.04],
  },
  {
    key: 'compras',
    label: 'COMPRAS',
    growClass: 'flex-[2.1]',
    heightClass: 'h-[13px]',
    rhythm: [1.0, 0.9, 1.02, 0.94, 1.0, 0.92, 1.0],
    widthScale: [1.02, 0.94, 1.04, 0.96, 1.0, 0.94, 1.02],
  },
  {
    key: 'pend',
    label: 'PEND.',
    growClass: 'flex-[1.25]',
    heightClass: 'h-[13px]',
    rhythm: [1.0, 0.92, 1.0, 0.94, 0.9],
    widthScale: [1.04, 0.94, 1.02, 1.0, 1.05],
  },
  {
    key: 'gastos',
    label: 'GASTOS',
    growClass: 'flex-[1.6]',
    heightClass: 'h-[13px]',
    rhythm: [1.0, 0.92, 1.0, 0.9, 1.0, 0.94],
    widthScale: [1.04, 0.94, 1.0, 0.96, 1.02, 1.0],
  },
];

export function BottomNav({ activeTab, onSelectTab, counts }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="w-full max-w-[390px] px-3 pointer-events-none">
        <div className="pointer-events-auto flex items-stretch gap-1 h-[48px] p-1 rounded-[12px] bg-[#0E0E10] border border-white/18 shadow-[0_10px_28px_rgba(0,0,0,0.88)]">
          {NAV_ITEMS.map(({ key, label, growClass, heightClass, rhythm, widthScale }) => {
            const isActive = activeTab === key;
            const badge =
              key === 'compras' ? counts?.compras : key === 'pend' ? counts?.pend : undefined;
            const ink = isActive ? '#000000' : '#B8B8BE';

            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTab(key)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={label}
                className={`${growClass} min-w-0 flex items-center justify-center gap-[3px] h-full rounded-[8px] cursor-pointer transition-colors px-[5px] overflow-hidden ${
                  isActive
                    ? 'bg-white text-black'
                    : 'bg-transparent text-[#B8B8BE] hover:text-white'
                }`}
              >
                <span className={`block flex-1 min-w-0 ${heightClass}`}>
                  <PosterWordmark
                    text={label}
                    fill={ink}
                    gap={3}
                    rhythm={rhythm}
                    widthScale={widthScale}
                    stretch
                    ariaHidden
                  />
                </span>
                {badge !== undefined && badge > 0 && (
                  <span
                    className={`font-outfit text-[10px] leading-none font-bold tabular-nums shrink-0 ${
                      isActive ? 'text-black' : 'text-white/85'
                    }`}
                  >
                    {badge > 99 ? '99+' : badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
