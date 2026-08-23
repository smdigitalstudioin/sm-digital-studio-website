import { useScrollProgress } from '../../hooks/useScrollProgress';

export function ScrollProgress() {
  const completion = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-transparent z-[100] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-blue-600 via-emerald-500 to-blue-500 transition-all duration-150 ease-out shadow-[0_0_10px_rgba(37,99,235,0.8)]"
        style={{ width: `${completion}%` }}
      />
    </div>
  );
}
