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

const CATEGORY_ACTIVE_COLOR: Record<CategoryKey, string> = {
  TODO: '#F5DC00',
  POLLO: '#74E300',
  CERDO: '#F01E72',
  RES: '#E02438',
  PESCADO: '#38B6DB',
  HUEVO: '#F5DC00',
  EMBUTIDO: '#0000FF',
};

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
        <div className="col-span-8 bg-[#F5DC00] flex items-center justify-center px-2 py-1.5 h-[78px] overflow-hidden">
          <PosterWordmark
            text="MENÚ"
            fill="#F01E72"
            gap={4}
            strokeColor="#000000"
            strokeWidth={7}
            shadowOffset={5}
            widthScale={[1.12, 0.86, 0.98, 1.06]}
            rhythm={[1.0, 0.94, 0.98, 1.0]}
            ariaLabel="MENÚ"
          />
        </div>

        <div className="col-span-4 bg-[#F01E72] flex flex-col items-center justify-between px-2 py-1.5 h-[78px] overflow-hidden">
          <div className="w-full h-[50px]">
            <PosterWordmark
              text={String(dishes.length)}
              fill="#F5DC00"
              gap={5}
              strokeColor="#000000"
              strokeWidth={7}
              shadowOffset={4}
              rhythm={String(dishes.length).length === 2 ? [1.0, 0.92] : undefined}
              stretch={String(dishes.length).length >= 2}
              ariaHidden
            />
          </div>
          <span className="font-fraunces font-black italic text-[12px] leading-none text-[#F5DC00] chicha-stroke-sm pr-0.5 pb-0.5">
            platos
          </span>
        </div>
      </section>

      {/* FRANJA 2: Slim, punchy acid-lime day band */}
      <section className="w-full bg-[#74E300]">
        <button
          type="button"
          onClick={onOpenDayDetail}
          className="w-full px-4 py-1.5 text-left flex items-center justify-between gap-3 cursor-pointer group"
        >
          <div className="min-w-0 flex items-baseline gap-2.5">
            <h2 className="font-fraunces font-black italic text-[22px] leading-tight tracking-[-0.02em] text-[#B5004C] chicha-stroke truncate pr-1 pb-0.5">
              {toEditorialTitle(selectedDayLabel)}
            </h2>
            <span className="font-outfit font-bold text-[10px] uppercase tracking-[0.04em] text-[#9E0042] flex items-center gap-0.5 shrink-0 group-hover:translate-x-0.5 transition-transform">
              <span>{selectedDayEntries.length === 0 ? 'Vacío' : 'Ver'}</span>
              <ArrowRight className="w-3 h-3" strokeWidth={2.8} />
            </span>
          </div>

          <div className="h-[34px] min-w-[26px] shrink-0">
            <PosterWordmark
              text={String(selectedDayEntries.length)}
              fill="#B5004C"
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

      {/* FRANJA 3: Week selector with full-bleed slim yellow band on "Semana" */}
      <section aria-label="Selector de semana" className="w-full bg-black">
        <div className="w-full bg-[#0000FF] text-[#F5DC00] px-4 py-1 flex items-center justify-between">
          <span className="font-fraunces font-black italic text-[14px] leading-tight tabular-nums chicha-stroke-sm pr-0.5 pb-0.5">
            Semana, {weekRangeLabel}
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onChangeWeek(-1)}
              aria-label="Semana anterior"
              className="w-6 h-6 flex items-center justify-center text-[#F5DC00] hover:text-white cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2.8} />
            </button>
            <button
              type="button"
              onClick={() => onChangeWeek(1)}
              aria-label="Semana siguiente"
              className="w-6 h-6 flex items-center justify-center text-[#F5DC00] hover:text-white cursor-pointer transition-colors"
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

      {/* Compact flush search strip */}
      <section className="w-full bg-[#141416] mt-1.5">
        <div className="flex items-center h-9 px-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar plato o ingrediente..."
            aria-label="Buscar plato o ingrediente"
            className="w-full h-full bg-transparent font-outfit font-medium text-white placeholder:text-[#8E8E93] text-[13px] caret-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="w-6 h-6 flex items-center justify-center text-[#AEAEB2] hover:text-white cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2.4} />
            </button>
          )}
        </div>
      </section>

      {/* FILTERS — Pure black, zero background fill: active state simply turns bold + chromatic */}
      <section className="mt-1.5" aria-label="Filtros de menú">
        {/* Row 1: Proteínas */}
        <div className="w-full bg-black flex items-stretch overflow-x-auto no-scrollbar h-8">
          {CATEGORY_LIST.map((cat) => {
            const isActive = activeCategory === cat;
            const label = cat === 'TODO' ? 'Todo' : toEditorialTitle(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={isActive}
                style={isActive ? { color: CATEGORY_ACTIVE_COLOR[cat] } : undefined}
                className={`h-full px-3.5 font-outfit text-[12px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'font-bold'
                    : 'text-[#78787C] font-normal hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Row 2: Live count + Modalidad (Hacer / Comprar) */}
        <div className="w-full bg-black flex items-stretch justify-between h-7">
          <span className="px-4 flex items-center font-outfit font-medium text-[11px] text-[#78787C] tabular-nums">
            {filteredDishes.length} {filteredDishes.length === 1 ? 'resultado' : 'resultados'}
          </span>

          <div className="flex items-stretch shrink-0">
            <button
              type="button"
              onClick={() => toggleMode('HACER')}
              aria-pressed={activeMode === 'HACER'}
              className={`h-full px-4 font-outfit text-[12px] transition-colors cursor-pointer ${
                activeMode === 'HACER'
                  ? 'text-[#F01E72] font-bold'
                  : 'text-[#78787C] font-normal hover:text-white'
              }`}
            >
              Hacer
            </button>
            <button
              type="button"
              onClick={() => toggleMode('COMPRAR')}
              aria-pressed={activeMode === 'COMPRAR'}
              className={`h-full px-4 font-outfit text-[12px] transition-colors cursor-pointer ${
                activeMode === 'COMPRAR'
                  ? 'text-[#74E300] font-bold'
                  : 'text-[#78787C] font-normal hover:text-white'
              }`}
            >
              Comprar
            </button>
          </div>
        </div>
      </section>

      {/* HARMONIOUS MINIMALIST DISH LIST:
          - Zero containers, zero lines, pure breathing room
          - Comma-separated labels (Pollo, Hacer, Comprar)
          - Clean word actions: Editar / Comprar */}
      <section className="px-4 pt-3.5" aria-label="Lista de platos">
        {filteredDishes.length === 0 ? (
          <div className="py-14">
            <p className="font-fraunces font-black italic text-[26px] text-white">
              Sin resultados
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('TODO');
                setActiveMode(null);
              }}
              className="mt-3 font-outfit font-semibold text-[13px] text-[#F5DC00] flex items-center gap-1 cursor-pointer"
            >
              <span>Mostrar todo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {filteredDishes.map((dish) => {
              const addedCount = dishCountsOnDay[dish.id] || 0;
              const isJustAdded = justAddedId === dish.id;

              return (
                <li
                  key={dish.id}
                  className="flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onEditDish(dish)}
                    className="min-w-0 flex-1 text-left cursor-pointer group"
                  >
                    <h3 className="font-outfit font-normal text-[18px] leading-[1.2] tracking-[-0.01em] text-[#F5F5F2] group-hover:text-white transition-colors truncate">
                      {toEditorialTitle(dish.name)}
                    </h3>
                    <div className="flex items-center flex-wrap font-outfit text-[11px] text-[#8E8E93] mt-0.5 tabular-nums">
                      <span>
                        {[
                          CATEGORY_LABEL[dish.category],
                          ...dish.modes.map((m) => (m === 'HACER' ? 'Hacer' : 'Comprar')),
                        ].join(', ')}
                      </span>
                      {addedCount > 0 && (
                        <span className="text-[#F5F5F2] font-semibold">
                          , {addedCount} hoy
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onEditDish(dish)}
                      className="font-outfit text-[11px] font-medium text-[#8E8E93] hover:text-white transition-colors cursor-pointer py-1"
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdd(dish.id)}
                      className={`font-outfit text-[11px] font-bold transition-colors cursor-pointer py-1 flex items-center gap-1 ${
                        isJustAdded
                          ? 'text-white'
                          : 'text-[#F5F5F2] hover:text-[#AEAEB2]'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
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
