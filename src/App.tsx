/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { MenuView } from './components/MenuView';
import { CalendarView } from './components/CalendarView';
import { ShoppingView } from './components/ShoppingView';
import { PendingView } from './components/PendingView';
import { ExpensesView } from './components/ExpensesView';
import { DishModal } from './components/DishModal';
import { DayDetailDrawer } from './components/DayDetailDrawer';
import { INITIAL_DISHES, INITIAL_EXPENSES, INITIAL_TASKS } from './data/initialDishes';
import {
  Dish,
  ExpenseItem,
  ManualShoppingItem,
  MealPlan,
  PendingTask,
  TabKey,
} from './types';
import { DEFAULT_SELECTED_DATE, getWeekDays } from './utils/dates';

const STORAGE_KEY = 'kartil_menu_state_v1';

interface PersistedState {
  dishes: Dish[];
  mealPlan: MealPlan;
  checkedAutoKeys: string[];
  manualShopping: ManualShoppingItem[];
  tasks: PendingTask[];
  expenses: ExpenseItem[];
}

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        dishes: INITIAL_DISHES,
        mealPlan: {},
        checkedAutoKeys: [],
        manualShopping: [],
        tasks: INITIAL_TASKS,
        expenses: INITIAL_EXPENSES,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      dishes: Array.isArray(parsed.dishes) && parsed.dishes.length > 0 ? parsed.dishes : INITIAL_DISHES,
      mealPlan: parsed.mealPlan && typeof parsed.mealPlan === 'object' ? parsed.mealPlan : {},
      checkedAutoKeys: Array.isArray(parsed.checkedAutoKeys) ? parsed.checkedAutoKeys : [],
      manualShopping: Array.isArray(parsed.manualShopping) ? parsed.manualShopping : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : INITIAL_TASKS,
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : INITIAL_EXPENSES,
    };
  } catch {
    return {
      dishes: INITIAL_DISHES,
      mealPlan: {},
      checkedAutoKeys: [],
      manualShopping: [],
      tasks: INITIAL_TASKS,
      expenses: INITIAL_EXPENSES,
    };
  }
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadState);
  const [activeTab, setActiveTab] = useState<TabKey>('menu');
  const [weekOffset, setWeekOffset] = useState<number>(0);
  const [selectedDateKey, setSelectedDateKey] = useState<string>(DEFAULT_SELECTED_DATE);

  const [isDishModalOpen, setIsDishModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [isDayDrawerOpen, setIsDayDrawerOpen] = useState(false);

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const dishesById = useMemo(() => {
    const map: Record<string, Dish> = {};
    for (const dish of state.dishes) {
      map[dish.id] = dish;
    }
    return map;
  }, [state.dishes]);

  const weekShoppingCount = useMemo(() => {
    const days = getWeekDays(weekOffset);
    const ingredientKeys = new Set<string>();
    for (const day of days) {
      const entries = state.mealPlan[day.dateKey] ?? [];
      for (const entry of entries) {
        const dish = dishesById[entry.dishId];
        if (!dish) continue;
        if (dish.ingredients.length > 0) {
          for (const ing of dish.ingredients) {
            const norm = ing.trim().toLowerCase();
            if (norm) ingredientKeys.add(`ing:${norm}`);
          }
        } else if (dish.modes.includes('COMPRAR')) {
          ingredientKeys.add(`dish:${dish.id}`);
        }
      }
    }
    const checkedSet = new Set(state.checkedAutoKeys);
    let pending = 0;
    for (const key of ingredientKeys) {
      if (!checkedSet.has(key)) pending += 1;
    }
    pending += state.manualShopping.filter((i) => !i.checked).length;
    return pending;
  }, [state.mealPlan, state.checkedAutoKeys, state.manualShopping, dishesById, weekOffset]);

  const pendingTasksCount = useMemo(
    () => state.tasks.filter((t) => !t.done).length,
    [state.tasks]
  );

  // Handlers
  const handleChangeWeek = (delta: number) => {
    setWeekOffset((prev) => {
      const next = prev + delta;
      const days = getWeekDays(next);
      // Keep selected day aligned to same weekday index
      const prevDays = getWeekDays(prev);
      const prevIndex = prevDays.findIndex((d) => d.dateKey === selectedDateKey);
      const safeIndex = prevIndex >= 0 ? prevIndex : 1;
      setSelectedDateKey(days[safeIndex].dateKey);
      return next;
    });
  };

  const handleAddDishToDay = (dishId: string, dateKey: string) => {
    setState((prev) => {
      const current = prev.mealPlan[dateKey] ?? [];
      return {
        ...prev,
        mealPlan: {
          ...prev.mealPlan,
          [dateKey]: [...current, { entryId: createId('plan'), dishId }],
        },
      };
    });
  };

  const handleRemoveEntry = (dateKey: string, entryId: string) => {
    setState((prev) => {
      const current = prev.mealPlan[dateKey] ?? [];
      return {
        ...prev,
        mealPlan: {
          ...prev.mealPlan,
          [dateKey]: current.filter((e) => e.entryId !== entryId),
        },
      };
    });
  };

  const handleClearDay = (dateKey: string) => {
    setState((prev) => ({
      ...prev,
      mealPlan: {
        ...prev.mealPlan,
        [dateKey]: [],
      },
    }));
  };

  const handleClearWeek = (dateKeys: string[]) => {
    setState((prev) => {
      const nextPlan = { ...prev.mealPlan };
      for (const dk of dateKeys) {
        delete nextPlan[dk];
      }
      return { ...prev, mealPlan: nextPlan };
    });
  };

  const handleSaveDish = (payload: Omit<Dish, 'id'> & { id?: string }) => {
    setState((prev) => {
      if (payload.id) {
        return {
          ...prev,
          dishes: prev.dishes.map((d) =>
            d.id === payload.id ? { ...d, ...payload, id: payload.id } : d
          ),
        };
      }
      const newDish: Dish = {
        ...payload,
        id: createId('dish'),
      };
      return {
        ...prev,
        dishes: [newDish, ...prev.dishes],
      };
    });
  };

  const handleDeleteDish = (dishId: string) => {
    setState((prev) => {
      const nextPlan: MealPlan = {};
      for (const [dateKey, entries] of Object.entries(prev.mealPlan)) {
        nextPlan[dateKey] = entries.filter((e) => e.dishId !== dishId);
      }
      return {
        ...prev,
        dishes: prev.dishes.filter((d) => d.id !== dishId),
        mealPlan: nextPlan,
      };
    });
  };

  const handleToggleAutoKey = (key: string) => {
    setState((prev) => {
      const exists = prev.checkedAutoKeys.includes(key);
      return {
        ...prev,
        checkedAutoKeys: exists
          ? prev.checkedAutoKeys.filter((k) => k !== key)
          : [...prev.checkedAutoKeys, key],
      };
    });
  };

  const handleAddManualShopping = (name: string) => {
    setState((prev) => ({
      ...prev,
      manualShopping: [
        {
          id: createId('shop'),
          name,
          category: 'Otros',
          checked: false,
        },
        ...prev.manualShopping,
      ],
    }));
  };

  const handleToggleManualShopping = (id: string) => {
    setState((prev) => ({
      ...prev,
      manualShopping: prev.manualShopping.map((i) =>
        i.id === id ? { ...i, checked: !i.checked } : i
      ),
    }));
  };

  const handleRemoveManualShopping = (id: string) => {
    setState((prev) => ({
      ...prev,
      manualShopping: prev.manualShopping.filter((i) => i.id !== id),
    }));
  };

  const handleClearCheckedManual = () => {
    setState((prev) => ({
      ...prev,
      manualShopping: prev.manualShopping.filter((i) => !i.checked),
    }));
  };

  const handleAddTask = (title: string, dateKey?: string) => {
    setState((prev) => ({
      ...prev,
      tasks: [{ id: createId('task'), title, done: false, dateKey }, ...prev.tasks],
    }));
  };

  const handleToggleTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  };

  const handleDeleteTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  const handleClearDoneTasks = () => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => !t.done),
    }));
  };

  const handleAddExpense = (item: Omit<ExpenseItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      expenses: [{ ...item, id: createId('exp') }, ...prev.expenses],
    }));
  };

  const handleDeleteExpense = (id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#F5F5F2] flex justify-center">
      <div className="w-full max-w-[390px] min-h-screen md:min-h-[844px] flex flex-col bg-black md:border-x md:border-white/10 pb-[84px] relative">
        <TopBar
          activeTab={activeTab}
          shoppingCount={weekShoppingCount}
          onGoHome={() => setActiveTab('menu')}
          onOpenShopping={() => setActiveTab('compras')}
          onNewDish={() => {
            setEditingDish(null);
            setIsDishModalOpen(true);
          }}
        />

        <main className="flex-1">
          {activeTab === 'menu' && (
            <MenuView
              dishes={state.dishes}
              mealPlan={state.mealPlan}
              selectedDateKey={selectedDateKey}
              weekOffset={weekOffset}
              onSelectDate={setSelectedDateKey}
              onChangeWeek={handleChangeWeek}
              onAddDishToDay={handleAddDishToDay}
              onEditDish={(dish) => {
                setEditingDish(dish);
                setIsDishModalOpen(true);
              }}
              onOpenDayDetail={() => setIsDayDrawerOpen(true)}
            />
          )}

          {activeTab === 'cal' && (
            <CalendarView
              weekOffset={weekOffset}
              selectedDateKey={selectedDateKey}
              mealPlan={state.mealPlan}
              dishesById={dishesById}
              onChangeWeek={handleChangeWeek}
              onJumpToMenuForDay={(dk) => {
                setSelectedDateKey(dk);
                setActiveTab('menu');
              }}
              onRemoveEntry={handleRemoveEntry}
              onClearWeek={handleClearWeek}
            />
          )}

          {activeTab === 'compras' && (
            <ShoppingView
              weekOffset={weekOffset}
              mealPlan={state.mealPlan}
              dishesById={dishesById}
              checkedAutoKeys={state.checkedAutoKeys}
              manualItems={state.manualShopping}
              onToggleAutoKey={handleToggleAutoKey}
              onAddManualItem={handleAddManualShopping}
              onToggleManualItem={handleToggleManualShopping}
              onRemoveManualItem={handleRemoveManualShopping}
              onClearCheckedManual={handleClearCheckedManual}
            />
          )}

          {activeTab === 'pend' && (
            <PendingView
              tasks={state.tasks}
              selectedDateKey={selectedDateKey}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onClearDone={handleClearDoneTasks}
            />
          )}

          {activeTab === 'gastos' && (
            <ExpensesView
              expenses={state.expenses}
              selectedDateKey={selectedDateKey}
              onAddExpense={handleAddExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}
        </main>

        <BottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          counts={{
            compras: weekShoppingCount,
            pend: pendingTasksCount,
          }}
        />
      </div>

      <DishModal
        isOpen={isDishModalOpen}
        dish={editingDish}
        onClose={() => setIsDishModalOpen(false)}
        onSave={handleSaveDish}
        onDelete={handleDeleteDish}
      />

      <DayDetailDrawer
        isOpen={isDayDrawerOpen}
        dateKey={selectedDateKey}
        entries={state.mealPlan[selectedDateKey] ?? []}
        dishesById={dishesById}
        onClose={() => setIsDayDrawerOpen(false)}
        onRemoveEntry={handleRemoveEntry}
        onClearDay={handleClearDay}
      />
    </div>
  );
}
