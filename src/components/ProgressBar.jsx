/**
 * Evidence progress bar.
 * Props:
 *   current {number} — questions answered so far
 *   total {number} — total questions
 */
export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-xs font-sans font-semibold text-wine-light uppercase tracking-wider">
          Evidence Collected
        </span>
        <span className="text-xs font-sans font-bold text-rose-DEFAULT">
          {current} / {total}
        </span>
      </div>
      <div className="w-full h-3 rounded-full bg-rose-light overflow-hidden border border-rose-DEFAULT/30">
        <div
          className="h-full rounded-full bg-gradient-to-r from-rose-DEFAULT to-rose-dark transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-center text-xs font-sans text-wine-light italic">
        {pct < 40 && "The case is just beginning..."}
        {pct >= 40 && pct < 75 && "The evidence is mounting! ⚖️"}
        {pct >= 75 && pct < 100 && "Almost all evidence submitted! 💕"}
        {pct === 100 && "All evidence collected! Verdict incoming... 🔨"}
      </p>
    </div>
  );
}
