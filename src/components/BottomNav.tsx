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
        {/* Dark smoked iOS Liquid Glass pill matching reference */}
        <div
          className="pointer-events-auto relative grid grid-cols-5 items-center h-[58px] p-1 rounded-full border border-white/[0.22] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(255,255,255,0.12),0_12px_32px_rgba(0,0,0,0.72)]"
          style={{
            backgroundColor: 'rgba(26, 26, 28, 0.56)',
            backdropFilter: 'blur(14px) saturate(160%)',
            WebkitBackdropFilter: 'blur(14px) saturate(160%)',
          }}
        >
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
                className={`relative z-10 flex items-center justify-center h-full rounded-full cursor-pointer transition-all duration-150 ${
                  isActive
                    ? 'bg-[rgba(6,6,8,0.68)] text-white shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.10)]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                <span className="relative inline-flex items-center justify-center">
                  <Icon
                    className="w-[22px] h-[22px]"
                    strokeWidth={isActive ? 2.4 : 1.75}
                    fill={isActive && key === 'pend' ? 'rgba(255,255,255,0.18)' : 'none'}
                  />
                  {badge !== undefined && badge > 0 && (
                    <span className="absolute -top-2 -right-3 min-w-[18px] h-[16px] px-1.5 rounded-full flex items-center justify-center bg-[#74E300] text-black font-outfit text-[10px] font-bold leading-none tabular-nums shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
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
