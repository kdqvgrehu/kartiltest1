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
  iconColor: string;
  Icon: typeof Calendar;
}> = [
  { key: 'cal', label: 'Calendario', bgColor: '#38B6DB', iconColor: '#FFFF00', Icon: Calendar },
  { key: 'menu', label: 'Menú', bgColor: '#FFFF00', iconColor: '#FF007A', Icon: UtensilsCrossed },
  { key: 'compras', label: 'Compras', bgColor: '#FF007A', iconColor: '#FFFF00', Icon: ShoppingBag },
  { key: 'pend', label: 'Pendientes', bgColor: '#74E300', iconColor: '#FF007A', Icon: CheckSquare },
  { key: 'gastos', label: 'Gastos', bgColor: '#E02438', iconColor: '#FFFF00', Icon: Wallet },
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
          {NAV_ITEMS.map(({ key, label, bgColor, iconColor, Icon }) => {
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
                <span
                  aria-hidden="true"
                  className="relative inline-flex items-center justify-center w-[24px] h-[24px] -translate-x-[1px] -translate-y-[1px]"
                >
                  {/* Solid stepped 3D black extrusion behind the icon */}
                  <Icon
                    className="absolute inset-0 w-full h-full text-black"
                    strokeWidth={isActive ? 4.4 : 3.8}
                    style={{ transform: 'translate(3px, 3px)' }}
                  />
                  <Icon
                    className="absolute inset-0 w-full h-full text-black"
                    strokeWidth={isActive ? 4.4 : 3.8}
                    style={{ transform: 'translate(2px, 2px)' }}
                  />
                  <Icon
                    className="absolute inset-0 w-full h-full text-black"
                    strokeWidth={isActive ? 4.4 : 3.8}
                    style={{ transform: 'translate(1px, 1px)' }}
                  />
                  {/* Crisp closed black contour */}
                  <Icon
                    className="absolute inset-0 w-full h-full text-black"
                    strokeWidth={isActive ? 4.4 : 3.8}
                  />
                  {/* Razor-sharp chicha front face */}
                  <Icon
                    className="relative w-full h-full"
                    style={{ color: iconColor }}
                    strokeWidth={isActive ? 2.1 : 1.75}
                  />
                </span>
              </button>
            );
          })}
          </div>
        </div>
      </div>
    </nav>
  );
}
