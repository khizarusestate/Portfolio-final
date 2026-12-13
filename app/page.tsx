export default function Home() {
  return (
    <main className="site-shell" aria-label="Abstract crystal glass background">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="glass-scene" aria-hidden="true">
        <div className="glass-sheet glass-sheet-back" />
        <div className="glass-sheet glass-sheet-mid" />
        <div className="glass-sheet glass-sheet-front" />
        <div className="glass-shard glass-shard-left" />
        <div className="glass-shard glass-shard-right" />
      </div>
    </main>
  );
}
