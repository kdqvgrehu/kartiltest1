import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  CATEGORY_LABEL,
  CATEGORY_LIST,
  CategoryKey,
  Dish,
  MealPlan,
  PrepMode,
} from '../types';
import {
  formatSelectedDayBanner,
  formatWeekRangeLabel,
  getWeekDays,
} from '../utils/dates';
import { PosterWordmark } from './PosterWordmark';

interface MenuViewProps {
  dishes: Dish[];
  mealPlan: MealPlan;
  selectedDateKey: string;
  weekOffset: number;
  onSelectDate: (dateKey: string) => void;
  onChangeWeek: (delta: number) => void;
  onAddDishToDay: (dishId: string, dateKey: string) => void;
  onEditDish: (dish: Dish) => void;
  onOpenDayDetail: () => void;
}

const LOWERCASE_WORDS = new Set(['a', 'al', 'con', 'de', 'del', 'en', 'la', 'las', 'lo', 'los', 'y']);

function toEditorialTitle(str: string): string {
  return str
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((word, idx) => {
      if (idx > 0 && LOWERCASE_WORDS.has(word)) return word;
      if (word === 'bbq') return 'BBQ';
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export function MenuView({
  dishes,
  mealPlan,
  selectedDateKey,
  weekOffset,
  onSelectDate,
  onChangeWeek,
  onAddDishToDay,
  onEditDish,
  onOpenDayDetail,
}: MenuViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('TODO');
  const [activeMode, setActiveMode] = useState<PrepMode | null>('HACER');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const weekDays = useMemo(() => getWeekDays(weekOffset), [weekOffset]);
  const weekRangeLabel = useMemo(() => formatWeekRangeLabel(weekOffset), [weekOffset]);
  const selectedDayEntries = mealPlan[selectedDateKey] ?? [];
  const selectedDayLabel = useMemo(
    () => formatSelectedDayBanner(selectedDateKey),
    [selectedDateKey]
  );

  const dishCountsOnDay = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of selectedDayEntries) {
      counts[entry.dishId] = (counts[entry.dishId] || 0) + 1;
    }
    return counts;
  }, [selectedDayEntries]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (activeCategory !== 'TODO' && dish.category !== activeCategory) {
        return false;
      }
      if (activeMode && !dish.modes.includes(activeMode)) {
        return false;
      }
      if (q) {
        const inName = dish.name.toLowerCase().includes(q);
        const inCategory = CATEGORY_LABEL[dish.category].toLowerCase().includes(q);
        const inIngredients = dish.ingredients.some((ing) => ing.toLowerCase().includes(q));
        return inName || inCategory || inIngredients;
      }
      return true;
    });
  }, [dishes, activeCategory, activeMode, searchQuery]);

  const handleAdd = (dishId: string) => {
    onAddDishToDay(dishId, selectedDateKey);
    setJustAddedId(dishId);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === dishId ? null : curr));
    }, 650);
  };

  const toggleMode = (mode: PrepMode) => {
    setActiveMode((curr) => (curr === mode ? null : mode));
  };

  return (
    <div className="animate-kartil-in pb-10">
      {/* FRANJA 1: Bold compact poster slab — leaves generous room for dishes */}
      <section className="w-full grid grid-cols-12 items-stretch">
        <div className="col-span-8 bg-[#FFFF00] flex items-center justify-center px-1.5 py-1 h-[70px] overflow-hidden">
          <PosterWordmark
            text="MENÚ"
            fill="#FF007A"
            gap={4}
            strokeColor="#000000"
            strokeWidth={7}
            shadowOffset={5}
            widthScale={[1.12, 0.86, 0.98, 1.06]}
            rhythm={[1.0, 0.94, 0.98, 1.0]}
            ariaLabel="MENÚ"
          />
        </div>

        <div className="col-span-4 bg-[#FF007A] flex flex-col items-center justify-center px-1.5 py-1 h-[70px] overflow-hidden">
          <div className="w-full h-[46px]">
            <PosterWordmark
              text={String(dishes.length)}
              fill="#FFFF00"
              gap={5}
              strokeColor="#000000"
              strokeWidth={7}
              shadowOffset={4}
              rhythm={String(dishes.length).length === 2 ? [1.0, 0.92] : undefined}
              stretch={String(dishes.length).length >= 2}
              ariaHidden
            />
          </div>
          <span className="font-fraunces font-black italic text-[13px] leading-none text-[#FFFF00] chicha-stroke-sm pr-0.5 mt-0.5">
            platos
          </span>
        </div>
      </section>

      {/* FRANJA 2: Slim, punchy acid-lime day band */}
      <section className="w-full bg-[#74E300]">
        <button
          type="button"
          onClick={onOpenDayDetail}
          className="w-full px-4 py-0.5 text-left flex items-center justify-between gap-3 cursor-pointer group"
        >
          <h2 className="min-w-0 font-fraunces font-black italic text-[25px] leading-[1.08] tracking-[-0.02em] text-[#FF007A] chicha-stroke truncate pr-1">
            {toEditorialTitle(selectedDayLabel)}
          </h2>

          <div className="h-[28px] min-w-[24px] shrink-0">
            <PosterWordmark
              text={String(selectedDayEntries.length)}
              fill="#FF007A"
              gap={3}
              strokeColor="#000000"
              strokeWidth={6}
              shadowOffset={3}
              stretch={false}
              className="h-full w-auto block select-none"
              ariaHidden
            />
          </div>
        </button>
      </section>

      {/* FRANJA 3: Week selector with full-bleed slim blue band on "Semana" */}
      <section aria-label="Selector de semana" className="w-full bg-black">
        <div className="w-full bg-[#0000FF] text-[#FFFF00] px-4 py-0.5 flex items-center justify-between">
          <span className="font-fraunces font-black italic text-[17px] leading-[1.08] tabular-nums chicha-stroke-sm pr-1">
            {weekRangeLabel}
          </span>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => onChangeWeek(-1)}
              aria-label="Semana anterior"
              className="w-6 h-6 flex items-center justify-center text-[#FFFF00] hover:text-white cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2.8} />
            </button>
            <button
              type="button"
              onClick={() => onChangeWeek(1)}
              aria-label="Semana siguiente"
              className="w-6 h-6 flex items-center justify-center text-[#FFFF00] hover:text-white cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2.8} />
            </button>
          </div>
        </div>

        <div className="w-full grid grid-cols-7">
          {weekDays.map((day) => {
            const isSelected = day.dateKey === selectedDateKey;
            const dayCount = mealPlan[day.dateKey]?.length ?? 0;

            return (
              <button
                key={day.dateKey}
                type="button"
                onClick={() => onSelectDate(day.dateKey)}
                aria-label={`${day.fullName} ${day.dayNumber} ${day.monthShort}${dayCount > 0 ? `, ${dayCount} platos` : ''}`}
                aria-pressed={isSelected}
                className={`flex flex-col items-center justify-center h-[46px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#E02438] text-white'
                    : dayCount > 0
                      ? 'bg-black text-[#38B6DB] hover:text-white'
                      : 'bg-black text-[#D1D1D6] hover:text-white'
                }`}
              >
                <span
                  className={`font-outfit text-[9px] font-bold leading-none uppercase tracking-[0.04em] ${
                    isSelected
                      ? 'text-white'
                      : dayCount > 0
                        ? 'text-[#38B6DB]'
                        : 'text-[#8E8E93]'
                  }`}
                >
                  {day.letter}
                </span>
                <span className="h-[20px] mt-1 flex items-center justify-center">
                  <PosterWordmark
                    text={String(day.dayNumber)}
                    fill="currentColor"
                    gap={4}
                    stretch={false}
                    className="h-full w-auto block select-none"
                    ariaHidden
                  />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* FLAT MINIMALIST BRUTALIST SEARCH — Inter Tight neo-grotesk */}
      <section className="w-full bg-black border-y border-white/80 mt-2 font-grotesk">
        <div className="flex items-center h-9 px-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="BUSCAR PLATO..."
            aria-label="Buscar plato"
            className="w-full h-full bg-transparent font-medium text-white placeholder:text-white/40 text-[12px] tracking-[0.04em] uppercase caret-white focus:outline-none rounded-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="w-7 h-7 flex items-center justify-center text-white hover:bg-white hover:text-black cursor-pointer shrink-0 transition-colors"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2.4} />
            </button>
          )}
        </div>
      </section>

      {/* FLAT MINIMALIST BRUTALIST FILTERS — zero vertical lines, pure bold white active text */}
      <section aria-label="Filtros de menú" className="font-grotesk">
        {/* Row 1: Proteínas */}
        <div className="w-full bg-black border-b border-white/80 flex items-stretch overflow-x-auto no-scrollbar px-2 h-8">
          {CATEGORY_LIST.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={isActive}
                className={`h-full px-2.5 text-[11px] uppercase tracking-[0.04em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-white font-extrabold'
                    : 'text-white/40 font-normal hover:text-white/75'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Row 2: Live count + Modalidad (Hacer / Comprar) */}
        <div className="w-full bg-black border-b border-white/80 flex items-stretch justify-between h-8">
          <span className="px-4 flex items-center font-semibold text-[10px] uppercase tracking-[0.08em] text-white/55 tabular-nums">
            {String(filteredDishes.length).padStart(2, '0')} {filteredDishes.length === 1 ? 'PLATO' : 'PLATOS'}
          </span>

          <div className="flex items-stretch shrink-0 pr-2">
            <button
              type="button"
              onClick={() => toggleMode('HACER')}
              aria-pressed={activeMode === 'HACER'}
              className={`h-full px-2.5 text-[10px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                activeMode === 'HACER'
                  ? 'text-white font-extrabold'
                  : 'text-white/40 font-normal hover:text-white/75'
              }`}
            >
              Hacer
            </button>
            <button
              type="button"
              onClick={() => toggleMode('COMPRAR')}
              aria-pressed={activeMode === 'COMPRAR'}
              className={`h-full px-2.5 text-[10px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                activeMode === 'COMPRAR'
                  ? 'text-white font-extrabold'
                  : 'text-white/40 font-normal hover:text-white/75'
              }`}
            >
              Comprar
            </button>
          </div>
        </div>
      </section>

      {/* FLAT SWISS BRUTALIST INDEX LIST — 01/02/03 + bold uppercase title + stacked micro metadata */}
      <section aria-label="Lista de platos" className="font-grotesk">
        {filteredDishes.length === 0 ? (
          <div className="px-4 py-14 border-b border-white/80">
            <p className="font-extrabold text-[26px] leading-none tracking-[-0.03em] uppercase text-white">
              Sin resultados
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('TODO');
                setActiveMode(null);
              }}
              className="mt-4 px-3.5 py-2 bg-white text-black border border-white font-bold text-[10px] uppercase tracking-[0.06em] flex items-center gap-1.5 cursor-pointer hover:bg-black hover:text-white transition-colors"
            >
              <span>Mostrar todo</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
            </button>
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-white/80 border-b border-white/80">
            {filteredDishes.map((dish, idx) => {
              const addedCount = dishCountsOnDay[dish.id] || 0;
              const isJustAdded = justAddedId === dish.id;
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <li
                  key={dish.id}
                  className="px-4 py-3.5 bg-black flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onEditDish(dish)}
                    className="min-w-0 flex-1 flex items-center gap-3 text-left cursor-pointer group"
                    aria-label={`Editar ${dish.name}`}
                  >
                    <span className="text-[17px] leading-none font-normal text-white/85 tabular-nums w-6 shrink-0">
                      {indexLabel}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-extrabold text-[19px] leading-[1.02] tracking-[-0.03em] uppercase text-white group-hover:text-white/75 transition-colors">
                        {dish.name}
                      </h3>
                      {addedCount > 0 && (
                        <span className="inline-block mt-1 px-1 py-0 bg-white text-black text-[9px] font-bold uppercase tracking-[0.05em] leading-[1.35]">
                          {addedCount} hoy
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Right-aligned stacked micro metadata + direct action */}
                  <div className="flex flex-col items-end text-right shrink-0 gap-0.5">
                    <span className="text-[9px] font-bold leading-[1.2] tracking-[0.05em] uppercase text-white/55">
                      {CATEGORY_LABEL[dish.category]}
                    </span>
                    <span className="text-[9px] font-bold leading-[1.2] tracking-[0.05em] uppercase text-white/55">
                      {dish.modes.join(' / ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(dish.id)}
                      className={`mt-1 text-[9px] font-extrabold leading-none tracking-[0.06em] uppercase cursor-pointer transition-colors flex items-center gap-0.5 ${
                        isJustAdded
                          ? 'bg-white text-black px-1.5 py-0.5'
                          : 'text-white underline underline-offset-2 hover:text-white/70'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                          <span>Listo</span>
                        </>
                      ) : (
                        <span>Comprar</span>
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
