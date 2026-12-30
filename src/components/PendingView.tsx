import { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { PendingTask } from '../types';
import { formatSelectedDayBanner } from '../utils/dates';
import { PosterWordmark } from './PosterWordmark';

interface PendingViewProps {
  tasks: PendingTask[];
  selectedDateKey: string;
  onAddTask: (title: string, dateKey?: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onClearDone: () => void;
}

export function PendingView({
  tasks,
  selectedDateKey,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onClearDone,
}: PendingViewProps) {
  const [text, setText] = useState('');
  const pendingCount = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.length - pendingCount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    onAddTask(clean, selectedDateKey);
    setText('');
  };

  return (
    <div className="animate-kartil-in pb-10">
      {/* FRANJA 1: Bold deformed poster slab band */}
      <section className="w-full grid grid-cols-12 items-stretch">
        <div className="col-span-8 bg-[#74E300] flex items-center justify-center px-2 py-1.5 h-[78px] overflow-hidden">
          <PosterWordmark
            text="PEND."
            fill="#F01E72"
            gap={4}
            strokeColor="#000000"
            strokeWidth={7}
            shadowOffset={5}
            widthScale={[1.08, 0.86, 1.06, 1.04, 1.08]}
            rhythm={[1.04, 0.94, 1.02, 0.96, 1.0]}
            ariaLabel="PEND."
          />
        </div>

        <div className="col-span-4 bg-[#E02438] flex flex-col items-center justify-between px-2 py-1.5 h-[78px] overflow-hidden">
          <div className="w-full h-[50px]">
            <PosterWordmark
              text={String(pendingCount)}
              fill="#FFFFFF"
              gap={5}
              strokeColor="#000000"
              strokeWidth={7}
              shadowOffset={4}
              stretch={String(pendingCount).length >= 2}
              ariaHidden
            />
          </div>
          <span className="font-fraunces font-black italic text-[12px] leading-none text-white chicha-stroke-sm pr-0.5 pb-0.5">
            activas
          </span>
        </div>
      </section>

      {/* FRANJA 2: Slim yellow subtitle strip */}
      <section className="w-full bg-[#F5DC00] text-[#E02438] px-4 py-1.5">
        <p className="font-fraunces font-black italic text-[16px] leading-tight chicha-stroke pr-1 pb-0.5">
          Preparación y tareas de cocina
        </p>
      </section>

      {/* FRANJA 2: Flush add strip */}
      <form onSubmit={handleSubmit} className="w-full flex items-center bg-[#141416] px-4 h-12 gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nueva tarea o pendiente..."
          aria-label="Nueva tarea pendiente"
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

      <div className="px-4 pt-5">
        {doneCount > 0 && (
          <div className="flex justify-end mb-5">
            <button
              type="button"
              onClick={onClearDone}
              className="font-outfit font-medium text-[12px] text-[#E02438] cursor-pointer"
            >
              Limpiar completadas ({doneCount})
            </button>
          </div>
        )}

        {tasks.length === 0 ? (
          <div className="py-12">
            <p className="font-fraunces font-black italic text-[32px] text-white">
              Todo al día
            </p>
            <p className="font-outfit text-[14px] text-[#6E6E73] mt-2">
              No tienes pendientes en tu cocina.
            </p>
          </div>
        ) : (
          <ul className="space-y-6">
            {tasks.map((task) => (
              <li key={task.id} className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  className="flex items-center gap-3.5 flex-1 text-left cursor-pointer font-outfit"
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      task.done ? 'bg-[#74E300] text-black' : 'bg-white/15'
                    }`}
                  >
                    {task.done && <Check className="w-2.5 h-2.5" strokeWidth={3.5} />}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-[16px] leading-snug ${
                        task.done ? 'line-through text-[#58585C]' : 'text-white'
                      }`}
                    >
                      {task.title}
                    </p>
                    {task.dateKey && (
                      <p className="text-[12px] text-[#636366] mt-0.5">
                        {formatSelectedDayBanner(task.dateKey).toLowerCase()}
                      </p>
                    )}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTask(task.id)}
                  aria-label={`Eliminar ${task.title}`}
                  className="w-7 h-7 flex items-center justify-center text-[#636366] hover:text-[#E02438] cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
