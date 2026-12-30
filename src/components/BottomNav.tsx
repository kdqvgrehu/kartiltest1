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
}

const NAV_ITEMS: Array<{
  key: TabKey;
  label: string;
  activeColor: string;
  Icon: typeof Calendar;
}> = [
  { key: 'cal', label: 'Calendario', activeColor: '#38B6DB', Icon: Calendar },
  { key: 'menu', label: 'Menú', activeColor: '#FFFF00', Icon: UtensilsCrossed },
  { key: 'compras', label: 'Compras', activeColor: '#FF007A', Icon: ShoppingBag },
  { key: 'pend', label: 'Pendientes', activeColor: '#74E300', Icon: CheckSquare },
  { key: 'gastos', label: 'Gastos', activeColor: '#E02438', Icon: Wallet },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
    >
      <div
        className="pointer-events-auto w-full max-w-[390px] bg-black border-t border-white/80"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-5 items-center h-[54px]">
          {NAV_ITEMS.map(({ key, label, activeColor, Icon }) => {
            const isActive = activeTab === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTab(key)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={label}
                className="flex items-center justify-center h-full cursor-pointer transition-colors duration-150 text-white/40 hover:text-white/80"
                style={isActive ? { color: activeColor } : undefined}
              >
                <Icon
                  className="w-[22px] h-[22px]"
                  strokeWidth={isActive ? 2.5 : 1.75}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
