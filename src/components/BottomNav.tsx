import {
  Calendar,
  CheckSquare,
  ShoppingBag,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';
import { TabKey } from '../types';

interface BottomNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  counts?: {
    compras?: number;
    pend?: number;
  };
}

const NAV_ITEMS: Array<{
  key: TabKey;
  label: string;
  Icon: typeof Calendar;
}> = [
  { key: 'cal', label: 'Calendario', Icon: Calendar },
  { key: 'menu', label: 'Menú', Icon: UtensilsCrossed },
  { key: 'compras', label: 'Compras', Icon: ShoppingBag },
  { key: 'pend', label: 'Pendientes', Icon: CheckSquare },
  { key: 'gastos', label: 'Gastos', Icon: Wallet },
];

export function BottomNav({ activeTab, onSelectTab, counts }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="w-full max-w-[390px] px-4 pointer-events-none">
        <div
          className="pointer-events-auto relative grid grid-cols-5 items-center h-[56px] p-1.5 rounded-full backdrop-blur-2xl backdrop-saturate-150 bg-white/[0.10] border border-white/25 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.42),inset_0_-1px_1px_rgba(0,0,0,0.28),0_14px_34px_rgba(0,0,0,0.72)] overflow-hidden"
        >
          {/* Subtle liquid-glass specular sheen along the upper half */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-0 h-[45%] rounded-b-full bg-gradient-to-b from-white/[0.20] to-transparent"
          />

          {NAV_ITEMS.map(({ key, label, Icon }) => {
            const isActive = activeTab === key;
            const badge =
              key === 'compras' ? counts?.compras : key === 'pend' ? counts?.pend : undefined;

            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTab(key)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={label}
                className={`relative z-10 flex items-center justify-center h-full rounded-full cursor-pointer transition-all duration-200 ${
                  isActive
                    ? 'bg-white/92 text-black shadow-[0_2px_10px_rgba(255,255,255,0.18),inset_0_1px_0_rgba(255,255,255,1)]'
                    : 'text-white/75 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="relative inline-flex items-center justify-center">
                  <Icon className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.3 : 1.9} />
                  {badge !== undefined && badge > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full flex items-center justify-center text-[9px] font-bold leading-none tabular-nums ${
                        isActive
                          ? 'bg-black text-white'
                          : 'bg-[#F01E72] text-white shadow-[0_0_0_1.5px_rgba(20,20,22,0.75)]'
                      }`}
                    >
                      {badge > 99 ? '99+' : badge}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
