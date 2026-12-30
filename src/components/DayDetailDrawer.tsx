import { X } from 'lucide-react';
import { CATEGORY_LABEL, Dish, PlannedEntry } from '../types';
import { formatSelectedDayBanner } from '../utils/dates';

interface DayDetailDrawerProps {
  isOpen: boolean;
  dateKey: string;
  entries: PlannedEntry[];
  dishesById: Record<string, Dish>;
  onClose: () => void;
  onRemoveEntry: (dateKey: string, entryId: string) => void;
  onClearDay: (dateKey: string) => void;
}

function toEditorialTitle(str: string): string {
  return str
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((w, i) => (i > 0 && ['a', 'al', 'con', 'de', 'del', 'en', 'la', 'las', 'lo', 'los', 'y'].includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

export function DayDetailDrawer({
  isOpen,
  dateKey,
  entries,
  dishesById,
  onClose,
  onRemoveEntry,
  onClearDay,
}: DayDetailDrawerProps) {
  if (!isOpen) return null;

  const dayLabel = formatSelectedDayBanner(dateKey);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="day-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[390px] bg-[#0B0B0C] max-h-[82vh] flex flex-col animate-kartil-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <div>
            <h2
              id="day-drawer-title"
              className="font-fraunces font-black italic text-[28px] leading-tight text-[#74E300]"
            >
              {toEditorialTitle(dayLabel)}
            </h2>
            <p className="font-outfit text-xs text-[#8E8E93] mt-0.5 tabular-nums">
              {entries.length} {entries.length === 1 ? 'plato añadido' : 'platos añadidos'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-9 h-9 flex items-center justify-center text-[#8E8E93] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.8} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-4 py-2">
          {entries.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-fraunces font-black italic text-2xl text-[#F5F5F2]">
                Día vacío
              </p>
              <p className="font-outfit text-sm text-[#8E8E93] mt-1.5">
                Usa <strong className="text-[#F5DC00]">+</strong> en el menú para programar comidas.
              </p>
            </div>
          ) : (
            <ul className="space-y-5">
              {entries.map((entry) => {
                const dish = dishesById[entry.dishId];
                if (!dish) return null;
                return (
                  <li key={entry.entryId} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-outfit font-semibold text-[17px] leading-snug text-[#F5F5F2] truncate">
                        {toEditorialTitle(dish.name)}
                      </p>
                      <p className="font-outfit text-xs text-[#8E8E93] mt-0.5">
                        {CATEGORY_LABEL[dish.category]}, {dish.modes.map((m) => (m === 'HACER' ? 'Hacer' : 'Comprar')).join(', ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveEntry(dateKey, entry.entryId)}
                      aria-label={`Quitar ${dish.name}`}
                      className="w-8 h-8 flex items-center justify-center text-[#8E8E93] hover:text-[#E02438] cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 py-4 flex items-center justify-between gap-3">
          {entries.length > 0 ? (
            <button
              type="button"
              onClick={() => onClearDay(dateKey)}
              className="font-outfit font-semibold text-xs text-[#E02438] cursor-pointer"
            >
              Vaciar día
            </button>
          ) : (
            <div />
          )}
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-6 bg-[#F5F5F2] text-black font-outfit font-bold text-xs uppercase tracking-[0.04em] cursor-pointer"
          >
            Listo
          </button>
        </div>
      </div>
    </div>
  );
}
