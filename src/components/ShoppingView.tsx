import { useMemo, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { Dish, ManualShoppingItem, MealPlan } from '../types';
import { formatWeekRangeLabel, getWeekDays } from '../utils/dates';
import { PosterWordmark } from './PosterWordmark';

interface ShoppingViewProps {
  weekOffset: number;
  mealPlan: MealPlan;
  dishesById: Record<string, Dish>;
  checkedAutoKeys: string[];
  manualItems: ManualShoppingItem[];
  onToggleAutoKey: (key: string) => void;
  onAddManualItem: (name: string) => void;
  onToggleManualItem: (id: string) => void;
  onRemoveManualItem: (id: string) => void;
  onClearCheckedManual: () => void;
}

interface AutoShopEntry {
  key: string;
  label: string;
  count: number;
  sourceDishes: string[];
  isBuyDish: boolean;
}

export function ShoppingView({
  weekOffset,
  mealPlan,
  dishesById,
  checkedAutoKeys,
  manualItems,
  onToggleAutoKey,
  onAddManualItem,
  onToggleManualItem,
  onRemoveManualItem,
  onClearCheckedManual,
}: ShoppingViewProps) {
  const [newItemText, setNewItemText] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'DONE'>('ALL');

  const weekDays = useMemo(() => getWeekDays(weekOffset), [weekOffset]);
  const weekRangeLabel = useMemo(() => formatWeekRangeLabel(weekOffset), [weekOffset]);

  const autoItems = useMemo<AutoShopEntry[]>(() => {
    const map = new Map<string, AutoShopEntry>();

    for (const day of weekDays) {
      const entries = mealPlan[day.dateKey] ?? [];
      for (const entry of entries) {
        const dish = dishesById[entry.dishId];
        if (!dish) continue;

        if (dish.ingredients.length > 0) {
          for (const ing of dish.ingredients) {
            const norm = ing.trim().toLowerCase();
            if (!norm) continue;
            const key = `ing:${norm}`;
            const existing = map.get(key);
            if (existing) {
              existing.count += 1;
              if (!existing.sourceDishes.includes(dish.name)) {
                existing.sourceDishes.push(dish.name);
              }
            } else {
              map.set(key, {
                key,
                label: ing.trim(),
                count: 1,
                sourceDishes: [dish.name],
                isBuyDish: !dish.modes.includes('HACER'),
              });
            }
          }
        } else if (dish.modes.includes('COMPRAR')) {
          const key = `dish:${dish.id}`;
          const existing = map.get(key);
          if (existing) {
            existing.count += 1;
          } else {
            map.set(key, {
              key,
              label: dish.name,
              count: 1,
              sourceDishes: ['Para comprar'],
              isBuyDish: true,
            });
          }
        }
      }
    }

    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label, 'es'));
  }, [weekDays, mealPlan, dishesById]);

  const checkedSet = useMemo(() => new Set(checkedAutoKeys), [checkedAutoKeys]);

  const visibleAuto = autoItems.filter((item) => {
    const checked = checkedSet.has(item.key);
    if (filter === 'PENDING') return !checked;
    if (filter === 'DONE') return checked;
    return true;
  });

  const visibleManual = manualItems.filter((item) => {
    if (filter === 'PENDING') return !item.checked;
    if (filter === 'DONE') return item.checked;
    return true;
  });

  const totalPending =
    autoItems.filter((i) => !checkedSet.has(i.key)).length +
    manualItems.filter((i) => !i.checked).length;

  const hasCheckedManual = manualItems.some((i) => i.checked);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newItemText.trim();
    if (!clean) return;
    onAddManualItem(clean);
    setNewItemText('');
  };

  return (
    <div className="animate-kartil-in pb-10">
      {/* FRANJA 1: Bold ultra-condensed poster slab band */}
      <section className="w-full grid grid-cols-12 items-stretch">
        <div className="col-span-8 bg-[#F01E72] flex items-center justify-center px-2 py-1.5 h-[78px] overflow-hidden">
          <PosterWordmark
            text="COMPRAS"
            fill="#F5DC00"
            gap={4}
            strokeColor="#000000"
            strokeWidth={7}
            shadowOffset={5}
            widthScale={[0.92, 0.84, 1.0, 0.9, 0.92, 0.96, 0.9]}
            rhythm={[1.0, 0.94, 1.02, 0.95, 1.0, 0.94, 1.0]}
            ariaLabel="COMPRAS"
          />
        </div>

        <div className="col-span-4 bg-[#38B6DB] flex flex-col items-center justify-between px-2 py-1.5 h-[78px] overflow-hidden">
          <div className="w-full h-[50px]">
            <PosterWordmark
              text={String(totalPending)}
              fill="#F5DC00"
              gap={5}
              strokeColor="#000000"
              strokeWidth={7}
              shadowOffset={4}
              stretch={String(totalPending).length >= 2}
              ariaHidden
            />
          </div>
          <span className="font-fraunces font-black italic text-[12px] leading-none text-[#F5DC00] chicha-stroke-sm pr-0.5 pb-0.5">
            faltan
          </span>
        </div>
      </section>

      {/* FRANJA 2: Slim lime week range strip */}
      <section className="w-full bg-[#74E300] text-[#B5004C] px-4 py-1.5">
        <p className="font-fraunces font-black italic text-[16px] leading-tight tabular-nums chicha-stroke pr-1 pb-0.5">
          {weekRangeLabel}
        </p>
      </section>

      {/* FRANJA 2: Flush add strip */}
      <form onSubmit={handleAdd} className="w-full flex items-center bg-[#141416] px-4 h-12 gap-3">
        <input
          type="text"
          value={newItemText}
          onChange={(e) => setNewItemText(e.target.value)}
          placeholder="Añadir artículo extra..."
          aria-label="Añadir artículo a la lista de compras"
          className="flex-1 h-full bg-transparent font-outfit font-medium text-white placeholder:text-[#8E8E93] focus:outline-none text-[14px]"
        />
        <button
          type="submit"
          className="font-outfit font-bold text-[13px] text-[#F5F5F2] hover:text-[#AEAEB2] flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
        >
          <span>Añadir</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.6} />
        </button>
      </form>

      {/* Filter links — pure black, zero background fill: active turns bold + colored */}
      <div className="w-full bg-black flex items-stretch justify-between h-8 mt-1.5">
        <div className="flex items-stretch">
          {([
            ['ALL', 'Todo', '#F5DC00'],
            ['PENDING', 'Faltan', '#E02438'],
            ['DONE', 'Listo', '#74E300'],
          ] as const).map(([key, label, activeColor]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
              style={filter === key ? { color: activeColor } : undefined}
              className={`h-full px-4 font-outfit text-[12px] cursor-pointer transition-colors ${
                filter === key
                  ? 'font-bold'
                  : 'text-[#78787C] font-normal hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {hasCheckedManual && (
          <button
            type="button"
            onClick={onClearCheckedManual}
            className="px-4 h-full font-outfit text-[11px] font-bold text-[#E02438] hover:text-white cursor-pointer shrink-0"
          >
            Limpiar listos
          </button>
        )}
      </div>

      {/* Editorial checklist with full-bleed slim bands on every section title */}
      <div className="pt-4 space-y-6">
        {visibleManual.length > 0 && (
          <section>
            <div className="w-full bg-[#0000FF] px-4 py-1.5 mb-4">
              <h2 className="font-fraunces font-black italic text-[18px] leading-tight text-[#F5DC00] chicha-stroke pr-1 pb-0.5">
                Extras
              </h2>
            </div>
            <ul className="px-4 space-y-4">
              {visibleManual.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleManualItem(item.id)}
                    className="flex items-center gap-3.5 flex-1 text-left cursor-pointer font-outfit"
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        item.checked ? 'bg-[#74E300] text-black' : 'bg-white/15'
                      }`}
                    >
                      {item.checked && <Check className="w-2.5 h-2.5" strokeWidth={3.5} />}
                    </span>
                    <span
                      className={`text-[16px] ${
                        item.checked ? 'line-through text-[#58585C]' : 'text-white'
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveManualItem(item.id)}
                    aria-label={`Eliminar ${item.name}`}
                    className="w-7 h-7 flex items-center justify-center text-[#8E8E93] hover:text-[#E02438] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <div className="w-full bg-[#74E300] px-4 py-1.5 mb-4">
            <h2 className="font-fraunces font-black italic text-[18px] leading-tight text-[#B5004C] chicha-stroke pr-1 pb-0.5">
              De tu menú semanal
            </h2>
          </div>

          <div className="px-4">
            {autoItems.length === 0 ? (
              <div className="py-8">
                <p className="font-fraunces font-black italic text-[26px] leading-tight text-white">
                  Sin ingredientes aún
                </p>
                <p className="font-outfit text-[13px] text-[#8E8E93] mt-1.5">
                  Añade platos en Menú y se armará tu lista automáticamente.
                </p>
              </div>
            ) : visibleAuto.length === 0 ? (
              <p className="font-outfit text-[14px] text-[#8E8E93] py-6">
                No hay artículos en este filtro.
              </p>
            ) : (
              <ul className="space-y-4">
                {visibleAuto.map((item) => {
                  const checked = checkedSet.has(item.key);
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        onClick={() => onToggleAutoKey(item.key)}
                        className="w-full flex items-center gap-3.5 text-left cursor-pointer font-outfit"
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            checked ? 'bg-[#74E300] text-black' : 'bg-white/15'
                          }`}
                        >
                          {checked && <Check className="w-2.5 h-2.5" strokeWidth={3.5} />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-[16px] truncate ${
                              checked ? 'line-through text-[#58585C]' : 'text-white'
                            }`}
                          >
                            {item.label}
                            {item.count > 1 && (
                              <span className="ml-2 text-[12px] font-semibold text-[#F5DC00] tabular-nums">
                                ×{item.count}
                              </span>
                            )}
                          </p>
                          <p className="text-[12px] text-[#8E8E93] truncate lowercase mt-0.5">
                            {item.sourceDishes.join(', ')}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
