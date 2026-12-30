import { PosterWordmark } from './PosterWordmark';

interface TopBarProps {
  onGoHome: () => void;
}

export function TopBar({ onGoHome }: TopBarProps) {
  return (
    <header className="w-full bg-black px-4 pt-2 pb-2">
      {/* Bold wall-to-wall custom SVG poster slab wordmark */}
      <button
        type="button"
        onClick={onGoHome}
        className="w-full h-[46px] block cursor-pointer text-left"
        aria-label="Ir a inicio Kartil"
      >
        <PosterWordmark
          text="KARTIL"
          fill="#F5F5F2"
          gap={4}
          widthScale={[1.08, 0.96, 1.06, 0.92, 1.25, 0.96]}
          rhythm={[1.0, 0.92, 1.0, 0.95, 1.02, 0.94]}
          ariaLabel="KARTIL"
        />
      </button>
    </header>
  );
}
