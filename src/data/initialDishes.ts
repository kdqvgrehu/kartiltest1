import { Dish, ExpenseItem, PendingTask } from '../types';

export const INITIAL_DISHES: Dish[] = [
  // POLLO
  {
    id: 'dish-01',
    name: 'POLLO SALTADO',
    category: 'POLLO',
    modes: ['HACER', 'COMPRAR'],
    accent: 'pink',
    ingredients: ['Pechuga de pollo', 'Cebolla roja', 'Tomate', 'Ají amarillo', 'Sillao', 'Papa amarilla', 'Arroz'],
    notes: 'Saltear a fuego alto para que quede jugoso.',
  },
  {
    id: 'dish-02',
    name: 'ARROZ CON POLLO VERDE',
    category: 'POLLO',
    modes: ['HACER'],
    accent: 'lime',
    ingredients: ['Presas de pollo', 'Culantro', 'Espinaca', 'Arroz', 'Arvejas', 'Zanahoria'],
  },
  // CERDO
  {
    id: 'dish-03',
    name: 'CHICHARRÓN DE CERDO',
    category: 'CERDO',
    modes: ['HACER', 'COMPRAR'],
    accent: 'pink',
    ingredients: ['Panceta de cerdo', 'Camote', 'Cebolla roja', 'Limón', 'Pan francés'],
  },
  {
    id: 'dish-04',
    name: 'ADOBO DE CERDO',
    category: 'CERDO',
    modes: ['HACER'],
    accent: 'blue',
    ingredients: ['Pierna de cerdo', 'Ají panca', 'Chicha de jora', 'Cebolla', 'Pan'],
  },
  // RES
  {
    id: 'dish-05',
    name: 'LOMO SALTADO',
    category: 'RES',
    modes: ['HACER', 'COMPRAR'],
    accent: 'pink',
    ingredients: ['Lomo fino', 'Cebolla roja', 'Tomate', 'Ají amarillo', 'Sillao', 'Papa', 'Arroz'],
  },
  {
    id: 'dish-06',
    name: 'SECO DE RES',
    category: 'RES',
    modes: ['HACER'],
    accent: 'lime',
    ingredients: ['Asado de tira', 'Culantro', 'Ají amarillo', 'Frejoles', 'Arroz'],
  },
  // PESCADO
  {
    id: 'dish-07',
    name: 'CEVICHE CLÁSICO',
    category: 'PESCADO',
    modes: ['HACER', 'COMPRAR'],
    accent: 'blue',
    ingredients: ['Pescado blanco', 'Limón', 'Cebolla roja', 'Ají limo', 'Camote', 'Choclo'],
  },
  {
    id: 'dish-08',
    name: 'ARROZ CON MARISCOS',
    category: 'PESCADO',
    modes: ['COMPRAR'],
    accent: 'yellow',
    ingredients: ['Mixtura de mariscos', 'Arroz', 'Ají amarillo', 'Pimiento', 'Arvejas'],
  },
  // HUEVO
  {
    id: 'dish-09',
    name: 'TORTILLA DE VERDURAS',
    category: 'HUEVO',
    modes: ['HACER'],
    accent: 'yellow',
    ingredients: ['Huevos', 'Espinaca', 'Cebolla', 'Queso fresco', 'Arroz'],
  },
  {
    id: 'dish-10',
    name: 'REVUELTO DE ATÚN',
    category: 'HUEVO',
    modes: ['HACER'],
    accent: 'lime',
    ingredients: ['Huevos', 'Atún en lata', 'Tomate', 'Cebolla roja', 'Pan'],
  },
  // EMBUTIDO
  {
    id: 'dish-11',
    name: 'SALCHIPAPA',
    category: 'EMBUTIDO',
    modes: ['HACER', 'COMPRAR'],
    accent: 'yellow',
    ingredients: ['Salchicha', 'Papa blanca', 'Mayonesa', 'Ketchup', 'Ají'],
  },
  {
    id: 'dish-12',
    name: 'PAN CON CHORIZO',
    category: 'EMBUTIDO',
    modes: ['COMPRAR', 'HACER'],
    accent: 'blue',
    ingredients: ['Chorizo', 'Pan francés', 'Chimichurri', 'Cebolla roja'],
  },
];

export const INITIAL_TASKS: PendingTask[] = [
  { id: 'task-1', title: 'Descongelar pechuga de pollo', done: false, dateKey: '2026-12-29' },
  { id: 'task-2', title: 'Comprar limones y ají amarillo', done: false, dateKey: '2026-12-29' },
];

export const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: 'exp-1',
    concept: 'Pollo y carnes de la semana',
    amount: 68.5,
    category: 'Mercado',
    dateKey: '2026-12-28',
  },
  {
    id: 'exp-2',
    concept: 'Arroz, fideos y aceite',
    amount: 35.0,
    category: 'Abarrotes',
    dateKey: '2026-12-29',
  },
];
