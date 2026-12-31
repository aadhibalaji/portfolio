// Pure visual: halftone offset layer, clipped face, sheen. Never any text inside.
export function Shard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className="shard-zone">
      <div className="offset" />
      <div className={`shard ${className}`}>{children}</div>
    </div>
  );
}
