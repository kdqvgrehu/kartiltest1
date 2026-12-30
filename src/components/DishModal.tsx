import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import {
  CATEGORY_LABEL,
  DISH_CATEGORIES,
  Dish,
  DishCategory,
  PrepMode,
} from '../types';

interface DishModalProps {
  isOpen: boolean;
  dish: Dish | null;
  onClose: () => void;
  onSave: (dish: Omit<Dish, 'id'> & { id?: string }) => void;
  onDelete?: (dishId: string) => void;
}

export function DishModal({ isOpen, dish, onClose, onSave, onDelete }: DishModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<DishCategory>('POLLO');
  const [modes, setModes] = useState<PrepMode[]>(['HACER']);
  const [ingredientsText, setIngredientsText] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (dish) {
        setName(dish.name);
        setCategory(dish.category);
        setModes(dish.modes.length > 0 ? dish.modes : ['HACER']);
        setIngredientsText(dish.ingredients.join(', '));
        setNotes(dish.notes || '');
      } else {
        setName('');
        setCategory('POLLO');
        setModes(['HACER']);
        setIngredientsText('');
        setNotes('');
      }
      setError('');
      setConfirmDelete(false);
    }
  }, [isOpen, dish]);

  if (!isOpen) return null;

  const toggleMode = (mode: PrepMode) => {
    setModes((prev) => {
      if (prev.includes(mode)) {
        return prev.length === 1 ? prev : prev.filter((m) => m !== mode);
      }
      return [...prev, mode];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim().toUpperCase();
    if (!cleanName) {
      setError('Escribe el nombre del plato.');
      return;
    }

    const ingredients = ingredientsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      id: dish?.id,
      name: cleanName,
      category,
      modes,
      accent: dish?.accent || 'pink',
      ingredients,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[390px] bg-[#0B0B0C] max-h-[90vh] overflow-y-auto animate-kartil-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <h2
            id="dish-modal-title"
            className="font-fraunces font-black italic text-[28px] leading-tight text-[#F5F5F2]"
          >
            {dish ? 'Editar plato' : 'Nuevo plato'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-9 h-9 flex items-center justify-center text-[#AEAEB2] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-4 pb-6 space-y-5 font-outfit">
          <div>
            <label
              htmlFor="dish-name"
              className="block text-[11px] font-medium text-[#6E6E73] mb-1.5"
            >
              Nombre del plato
            </label>
            <input
              id="dish-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="Ej: Cau cau de mondongo"
              className="w-full h-11 px-3.5 bg-white/[0.05] text-[#F5F5F2] placeholder:text-[#58585C] focus:outline-none focus:bg-white/[0.08] text-[15px]"
            />
            {error && <p className="text-xs font-semibold text-[#E02438] mt-1.5">{error}</p>}
          </div>

          <div>
            <span className="block text-[11px] font-medium text-[#8E8E93] mb-2.5">
              Categoría
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {DISH_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative pb-1 text-[13px] cursor-pointer transition-colors ${
                      active
                        ? 'font-bold text-[#F5DC00]'
                        : 'font-medium text-[#8E8E93] hover:text-white'
                    }`}
                  >
                    {CATEGORY_LABEL[cat]}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F5DC00]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-[11px] font-medium text-[#8E8E93] mb-2.5">
              Tipo (puedes marcar ambos)
            </span>
            <div className="flex items-center gap-6">
              {(['HACER', 'COMPRAR'] as PrepMode[]).map((mode) => {
                const active = modes.includes(mode);
                const activeColor = mode === 'HACER' ? 'text-[#F01E72]' : 'text-[#74E300]';
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => toggleMode(mode)}
                    className={`text-[14px] cursor-pointer transition-colors ${
                      active ? `font-bold ${activeColor}` : 'font-medium text-[#8E8E93]'
                    }`}
                  >
                    {active ? '• ' : ''}
                    {mode === 'HACER' ? 'Hacer' : 'Comprar'}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="dish-ingredients"
              className="block text-[11px] font-medium text-[#8E8E93] mb-1.5"
            >
              Ingredientes (separados por coma)
            </label>
            <textarea
              id="dish-ingredients"
              rows={2}
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
              placeholder="Pollo, cebolla roja, tomate, sillao..."
              className="w-full px-3.5 py-2.5 bg-white/[0.06] text-[#F5F5F2] placeholder:text-[#78787C] focus:outline-none focus:bg-white/[0.1] text-[14px]"
            />
          </div>

          <div>
            <label
              htmlFor="dish-notes"
              className="block text-[11px] font-medium text-[#8E8E93] mb-1.5"
            >
              Notas (opcional)
            </label>
            <input
              id="dish-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Consejo o lugar donde comprar"
              className="w-full h-11 px-3.5 bg-white/[0.06] text-[#F5F5F2] placeholder:text-[#78787C] focus:outline-none focus:bg-white/[0.1] text-[14px]"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-2">
            {dish && onDelete ? (
              confirmDelete ? (
                <button
                  type="button"
                  onClick={() => {
                    onDelete(dish.id);
                    onClose();
                  }}
                  className="text-[#E02438] font-bold text-xs underline underline-offset-4 cursor-pointer"
                >
                  Confirmar eliminación
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="text-[#8E8E93] hover:text-[#E02438] text-xs font-medium cursor-pointer transition-colors"
                >
                  Eliminar
                </button>
              )
            ) : (
              <div />
            )}

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onClose}
                className="text-[#8E8E93] hover:text-white text-xs font-medium cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="h-10 px-6 bg-[#F5DC00] text-black hover:bg-[#ffe933] text-xs font-bold uppercase tracking-[0.04em] cursor-pointer transition-colors"
              >
                Guardar
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
