export type TabKey = 'cal' | 'menu' | 'compras' | 'pend' | 'gastos';

export type CategoryKey =
  | 'TODO'
  | 'POLLO'
  | 'CERDO'
  | 'RES'
  | 'PESCADO'
  | 'HUEVO'
  | 'EMBUTIDO';

export type DishCategory = Exclude<CategoryKey, 'TODO'>;

export type PrepMode = 'HACER' | 'COMPRAR';

export type AccentColor = 'pink' | 'lime' | 'blue' | 'yellow' | 'orange';

export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  modes: PrepMode[];
  accent: AccentColor;
  ingredients: string[];
  notes?: string;
}

export interface PlannedEntry {
  entryId: string;
  dishId: string;
  note?: string;
}

/** Map of ISO date string (YYYY-MM-DD) -> planned dish entries */
export type MealPlan = Record<string, PlannedEntry[]>;

export interface ManualShoppingItem {
  id: string;
  name: string;
  quantity?: string;
  category: 'Ingredientes' | 'Compras' | 'Otros';
  checked: boolean;
}

export interface PendingTask {
  id: string;
  title: string;
  done: boolean;
  dateKey?: string;
}

export type ExpenseCategory = 'Mercado' | 'Comida hecha' | 'Abarrotes' | 'Otros';

export interface ExpenseItem {
  id: string;
  concept: string;
  amount: number;
  category: ExpenseCategory;
  dateKey: string;
}

export const CATEGORY_LIST: CategoryKey[] = [
  'TODO',
  'POLLO',
  'CERDO',
  'RES',
  'PESCADO',
  'HUEVO',
  'EMBUTIDO',
];

export const DISH_CATEGORIES: DishCategory[] = [
  'POLLO',
  'CERDO',
  'RES',
  'PESCADO',
  'HUEVO',
  'EMBUTIDO',
];

export const ACCENT_HEX: Record<AccentColor, string> = {
  pink: '#FF007A',
  lime: '#76E800',
  blue: '#2563EB',
  yellow: '#FFE600',
  orange: '#FF6B00',
};

export const CATEGORY_LABEL: Record<DishCategory, string> = {
  POLLO: 'Pollo',
  CERDO: 'Cerdo',
  RES: 'Res',
  PESCADO: 'Pescado',
  HUEVO: 'Huevo',
  EMBUTIDO: 'Embutido',
};
