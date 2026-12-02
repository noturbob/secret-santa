const MESSAGES = ["Shh, it’s a secret", "One draw, no take-backs", "Budget ₹1,000", "Wrap it well", "Merry everything"];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {[0, 1].flatMap((r) =>
        MESSAGES.map((m) => (
          <span key={`${r}-${m}`} className="flex items-center">
            <span className="px-6">{m}</span>
            <span className="text-gold">★</span>
          </span>
        )),
      )}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="overflow-hidden bg-black py-2.5 text-xs font-bold tracking-[0.032em] text-white uppercase">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}