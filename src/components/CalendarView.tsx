import { useMemo } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Dish, MealPlan } from '../types';
import { formatWeekRangeLabel, getWeekDays } from '../utils/dates';
import { PosterWordmark } from './PosterWordmark';

interface CalendarViewProps {
  weekOffset: number;
  selectedDateKey: string;
  mealPlan: MealPlan;
  dishesById: Record<string, Dish>;
  onChangeWeek: (delta: number) => void;
  onJumpToMenuForDay: (dateKey: string) => void;
  onRemoveEntry: (dateKey: string, entryId: string) => void;
  onClearWeek: (dateKeys: string[]) => void;
}

function toEditorialTitle(str: string): string {
  return str
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((w, i) => (i > 0 && ['a', 'al', 'con', 'de', 'del', 'en', 'la', 'las', 'lo', 'los', 'y'].includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

export function CalendarView({
  weekOffset,
  selectedDateKey,
  mealPlan,
  dishesById,
  onChangeWeek,
  onJumpToMenuForDay,
  onRemoveEntry,
  onClearWeek,
}: CalendarViewProps) {
  const weekDays = useMemo(() => getWeekDays(weekOffset), [weekOffset]);
  const weekRangeLabel = useMemo(() => formatWeekRangeLabel(weekOffset), [weekOffset]);

  const totalWeekDishes = useMemo(
    () => weekDays.reduce((acc, day) => acc + (mealPlan[day.dateKey]?.length ?? 0), 0),
    [weekDays, mealPlan]
  );

  return (
    <div className="animate-kartil-in pb-10">
      {/* FRANJA 1: Bold deformed poster slab band */}
      <section className="w-full grid grid-cols-12 items-stretch">
        <div className="col-span-8 bg-[#0000FF] flex items-center justify-center px-1.5 py-1 h-[70px] overflow-hidden">
          <PosterWordmark
            text="CAL."
            fill="#FFFF00"
            gap={5}
            strokeColor="#000000"
            strokeWidth={7}
            shadowOffset={5}
            widthScale={[1.12, 1.16, 0.94, 1.08]}
            rhythm={[1.0, 1.06, 0.94, 1.0]}
            ariaLabel="CAL."
          />
        </div>

        <div className="col-span-4 bg-[#FFFF00] flex flex-col items-center justify-center px-1.5 py-1 h-[70px] overflow-hidden">
          <div className="w-full h-[46px]">
            <PosterWordmark
              text={String(totalWeekDishes)}
              fill="#0000FF"
              gap={5}
              strokeColor="#000000"
              strokeWidth={6}
              shadowOffset={4}
              stretch={String(totalWeekDishes).length >= 2}
              ariaHidden
            />
          </div>
          <span className="font-fraunces font-black italic text-[13px] leading-none text-[#0000FF] chicha-stroke-sm pr-0.5 mt-0.5">
            en semana
          </span>
        </div>
      </section>

      {/* FRANJA 2: Slim lime week range strip */}
      <section className="w-full bg-[#74E300] text-[#FF007A] px-4 py-0.5 flex items-center justify-between">
        <span className="font-fraunces font-black italic text-[20px] leading-[1.08] tabular-nums chicha-stroke pr-1">
          {weekRangeLabel}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onChangeWeek(-1)}
            aria-label="Semana anterior"
            className="w-7 h-7 flex items-center justify-center text-black hover:opacity-65 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.8} />
          </button>
          <button
            type="button"
            onClick={() => onChangeWeek(1)}
            aria-label="Semana siguiente"
            className="w-7 h-7 flex items-center justify-center text-black hover:opacity-65 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.8} />
          </button>
        </div>
      </section>

      {totalWeekDishes > 0 && (
        <div className="px-4 pt-4 flex justify-end">
          <button
            type="button"
            onClick={() => onClearWeek(weekDays.map((d) => d.dateKey))}
            className="font-outfit text-[12px] font-semibold text-[#E02438] cursor-pointer"
          >
            Limpiar semana
          </button>
        </div>
      )}

      {/* Flat editorial day listing directly on pure black */}
      <section className="px-4 pt-5 space-y-7">
        {weekDays.map((day) => {
          const entries = mealPlan[day.dateKey] ?? [];
          const isSelected = day.dateKey === selectedDateKey;

          return (
            <div key={day.dateKey}>
              <div className="flex items-baseline justify-between mb-2">
                <h2
                  className={`font-fraunces font-black italic text-[22px] leading-none ${
                    isSelected
                      ? 'text-[#FF007A]'
                      : entries.length > 0
                        ? 'text-[#74E300]'
                        : 'text-[#F5F5F2]'
                  }`}
                >
                  {day.fullName} {day.dayNumber}
                </h2>

                <button
                  type="button"
                  onClick={() => onJumpToMenuForDay(day.dateKey)}
                  className="font-outfit font-bold text-[11px] uppercase tracking-[0.04em] text-[#D1D1D6] hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Añadir</span>
                  <ArrowRight className="w-3 h-3" strokeWidth={2.6} />
                </button>
              </div>

              {entries.length === 0 ? (
                <p className="font-outfit text-[12px] text-[#6E6E73]">
                  Sin platos
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {entries.map((entry) => {
                    const dish = dishesById[entry.dishId];
                    if (!dish) return null;
                    return (
                      <li key={entry.entryId} className="flex items-center justify-between gap-3">
                        <span className="font-outfit text-[15px] text-[#F5F5F2] truncate">
                          {toEditorialTitle(dish.name)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(day.dateKey, entry.entryId)}
                          aria-label={`Quitar ${dish.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#8E8E93] hover:text-[#E02438] cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" strokeWidth={2.2} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
