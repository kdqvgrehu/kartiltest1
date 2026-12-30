import { ArrowRight, Plus } from 'lucide-react';
import { TabKey } from '../types';
import { PosterWordmark } from './PosterWordmark';

interface TopBarProps {
  activeTab: TabKey;
  onOpenShopping: () => void;
  onNewDish: () => void;
  onGoHome: () => void;
  shoppingCount: number;
}

export function TopBar({
  activeTab,
  onOpenShopping,
  onNewDish,
  onGoHome,
  shoppingCount,
}: TopBarProps) {
  return (
    <header className="w-full bg-black px-4 pt-2 pb-1.5">
      {/* Bold wall-to-wall custom SVG poster slab wordmark */}
      <button
        type="button"
        onClick={onGoHome}
        className="w-full h-[46px] block cursor-pointer text-left"
        aria-label="Ir a inicio Kartil"
      >
        <PosterWordmark
          text="KARTIL"
          fill="#F5F5F2"
          gap={4}
          widthScale={[1.08, 0.96, 1.06, 0.92, 1.25, 0.96]}
          rhythm={[1.0, 0.92, 1.0, 0.95, 1.02, 0.94]}
          ariaLabel="KARTIL"
        />
      </button>

      {/* Clean left / right typographic actions */}
      <div className="flex items-center justify-between mt-1.5">
        <button
          type="button"
          onClick={onNewDish}
          className="font-outfit font-medium text-[12px] text-[#AEAEB2] hover:text-[#F5DC00] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span>Nuevo plato</span>
        </button>

        <button
          type="button"
          onClick={onOpenShopping}
          className={`font-outfit font-semibold text-[12px] flex items-center gap-1 transition-colors cursor-pointer tabular-nums ${
            activeTab === 'compras'
              ? 'text-[#F5DC00]'
              : 'text-[#74E300] hover:text-[#F5DC00]'
          }`}
        >
          <span>Compras{shoppingCount > 0 ? ` (${shoppingCount})` : ''}</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
        </button>
      </div>
    </header>
  );
}
