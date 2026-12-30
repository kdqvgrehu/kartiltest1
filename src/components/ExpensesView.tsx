import { useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ExpenseCategory, ExpenseItem } from '../types';
import { formatSelectedDayBanner } from '../utils/dates';
import { PosterWordmark } from './PosterWordmark';

interface ExpensesViewProps {
  expenses: ExpenseItem[];
  selectedDateKey: string;
  onAddExpense: (item: Omit<ExpenseItem, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
}

const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Mercado',
  'Comida hecha',
  'Abarrotes',
  'Otros',
];

export function ExpensesView({
  expenses,
  selectedDateKey,
  onAddExpense,
  onDeleteExpense,
}: ExpensesViewProps) {
  const [concept, setConcept] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Mercado');
  const [filterCat, setFilterCat] = useState<ExpenseCategory | 'TODO'>('TODO');

  const totalSpent = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );

  const byCategory = useMemo(() => {
    const map: Record<ExpenseCategory, number> = {
      Mercado: 0,
      'Comida hecha': 0,
      Abarrotes: 0,
      Otros: 0,
    };
    for (const item of expenses) {
      map[item.category] += item.amount;
    }
    return map;
  }, [expenses]);

  const filtered = useMemo(
    () =>
      filterCat === 'TODO'
        ? expenses
        : expenses.filter((e) => e.category === filterCat),
    [expenses, filterCat]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanConcept = concept.trim();
    const num = Number.parseFloat(amount.replace(',', '.'));
    if (!cleanConcept || Number.isNaN(num) || num <= 0) return;

    onAddExpense({
      concept: cleanConcept,
      amount: Math.round(num * 100) / 100,
      category,
      dateKey: selectedDateKey,
    });
    setConcept('');
    setAmount('');
  };

  return (
    <div className="animate-kartil-in pb-10">
      {/* FRANJA 1: Bold deformed poster slab band */}
      <section className="w-full grid grid-cols-12 items-stretch">
        <div className="col-span-7 bg-[#E02438] flex items-center justify-center px-2 py-1.5 h-[78px] overflow-hidden">
          <PosterWordmark
            text="GASTOS"
            fill="#FFFFFF"
            gap={4}
            strokeColor="#000000"
            strokeWidth={7}
            shadowOffset={5}
            widthScale={[1.04, 1.0, 0.9, 0.84, 0.98, 0.92]}
            rhythm={[1.02, 0.95, 1.04, 0.96, 1.0, 0.94]}
            ariaLabel="GASTOS"
          />
        </div>

        <div className="col-span-5 bg-[#F5DC00] flex flex-col items-center justify-between px-2 py-1.5 h-[78px] overflow-hidden">
          <div className="w-full h-[50px]">
            <PosterWordmark
              text={totalSpent.toFixed(0)}
              fill="#E02438"
              gap={5}
              strokeColor="#000000"
              strokeWidth={6}
              shadowOffset={4}
              stretch={totalSpent.toFixed(0).length >= 2}
              ariaHidden
            />
          </div>
          <span className="font-fraunces font-black italic text-[11px] leading-none text-[#E02438] tabular-nums chicha-stroke-sm pr-0.5 pb-0.5">
            .{totalSpent.toFixed(2).split('.')[1]} total
          </span>
        </div>
      </section>

      {/* FRANJA 2: Slim celeste subtitle strip */}
      <section className="w-full bg-[#38B6DB] text-[#F5DC00] px-4 py-1.5">
        <p className="font-fraunces font-black italic text-[16px] leading-tight chicha-stroke pr-1 pb-0.5">
          Control semanal
        </p>
      </section>

      {/* Open category summary */}
      <section className="px-4 pt-5 pb-4 grid grid-cols-4 gap-2">
        {EXPENSE_CATEGORIES.map((cat) => (
          <div key={cat}>
            <span className="font-outfit text-[11px] font-semibold block truncate text-[#8E8E93]">
              {cat === 'Comida hecha' ? 'Comida' : cat}
            </span>
            <div className="h-[24px] mt-1 flex items-center justify-start">
              <PosterWordmark
                text={byCategory[cat].toFixed(0)}
                fill="#FFFFFF"
                gap={4}
                stretch={false}
                className="h-full w-auto max-w-full block select-none"
                ariaLabel={byCategory[cat].toFixed(0)}
              />
            </div>
          </div>
        ))}
      </section>

      {/* Flush add form band */}
      <form
        onSubmit={handleSubmit}
        className="w-full bg-[#141416] px-4 py-3 space-y-2 font-outfit"
      >
        <input
          type="text"
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          placeholder="Concepto (ej: Pollo y verduras)"
          aria-label="Concepto del gasto"
          className="w-full h-9 bg-transparent font-medium text-white placeholder:text-[#8E8E93] focus:outline-none text-[14px]"
        />
        <div className="flex items-center gap-3">
          <input
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Monto"
            aria-label="Monto del gasto"
            className="w-24 h-9 bg-transparent text-[#F5DC00] placeholder:text-[#8E8E93] focus:outline-none text-[14px] font-bold tabular-nums"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
            aria-label="Categoría del gasto"
            className="flex-1 h-9 bg-transparent text-[#D1D1D6] focus:outline-none text-[13px]"
          >
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-black text-white">
                {cat}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="font-outfit font-bold text-[13px] text-[#F5DC00] hover:text-white flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
          >
            <span>Sumar</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.6} />
          </button>
        </div>
      </form>

      {/* Filter links — pure black, zero background fill: active turns bold + colored */}
      <div className="w-full bg-black flex items-stretch overflow-x-auto no-scrollbar h-8 mt-1.5">
        {(['TODO', ...EXPENSE_CATEGORIES] as const).map((cat) => {
          const activeColorMap: Record<ExpenseCategory | 'TODO', string> = {
            TODO: '#F5DC00',
            Mercado: '#74E300',
            'Comida hecha': '#E02438',
            Abarrotes: '#38B6DB',
            Otros: '#0000FF',
          };
          const isActive = filterCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              aria-pressed={isActive}
              style={isActive ? { color: activeColorMap[cat] } : undefined}
              className={`h-full px-3.5 font-outfit text-[12px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isActive
                  ? 'font-bold'
                  : 'text-[#78787C] font-normal hover:text-white'
              }`}
            >
              {cat === 'TODO' ? 'Todo' : cat}
            </button>
          );
        })}
      </div>

      {/* Pure editorial expense list */}
      <div className="px-4 pt-4">
        {filtered.length === 0 ? (
          <div className="py-12">
            <p className="font-fraunces font-black italic text-[32px] text-white">
              Sin gastos
            </p>
            <p className="font-outfit text-[14px] text-[#6E6E73] mt-2">
              Registra tus compras para llevar el control.
            </p>
          </div>
        ) : (
          <ul className="space-y-6">
            {filtered.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1 font-outfit">
                  <p className="text-[16px] text-white truncate">
                    {item.concept}
                  </p>
                  <p className="text-[12px] text-[#636366] mt-0.5">
                    {item.category}, {formatSelectedDayBanner(item.dateKey).toLowerCase()}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-[22px] flex items-center justify-end">
                    <PosterWordmark
                      text={item.amount.toFixed(2)}
                      fill="#F5F5F2"
                      gap={4}
                      stretch={false}
                      className="h-full w-auto block select-none"
                      ariaLabel={item.amount.toFixed(2)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteExpense(item.id)}
                    aria-label={`Eliminar gasto ${item.concept}`}
                    className="w-7 h-7 flex items-center justify-center text-[#636366] hover:text-[#E02438] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
