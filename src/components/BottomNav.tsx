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
  bgColor: string;
  Icon: typeof Calendar;
}> = [
  { key: 'cal', label: 'Calendario', bgColor: '#38B6DB', Icon: Calendar },
  { key: 'menu', label: 'Menú', bgColor: '#FFFF00', Icon: UtensilsCrossed },
  { key: 'compras', label: 'Compras', bgColor: '#FF007A', Icon: ShoppingBag },
  { key: 'pend', label: 'Pendientes', bgColor: '#74E300', Icon: CheckSquare },
  { key: 'gastos', label: 'Gastos', bgColor: '#E02438', Icon: Wallet },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
    >
      {/* Keep safe-area bottom strictly black; white 3px frame tightly hugs only the 5 mini-afiches */}
      <div
        className="pointer-events-auto w-full max-w-[390px] bg-black"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="w-full bg-white p-[3px]">
          <div className="grid grid-cols-5 gap-[3px] h-[52px]">
          {NAV_ITEMS.map(({ key, label, bgColor, Icon }) => {
            const isActive = activeTab === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTab(key)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={label}
                style={{ backgroundColor: bgColor }}
                className={`flex items-center justify-center h-full rounded-none text-black cursor-pointer transition-shadow duration-150 ${
                  isActive
                    ? 'shadow-[inset_0_0_0_2.5px_#000000]'
                    : ''
                }`}
              >
                <Icon
                  className="w-[23px] h-[23px]"
                  strokeWidth={isActive ? 2.75 : 2}
                />
              </button>
            );
          })}
          </div>
        </div>
      </div>
    </nav>
  );
}
