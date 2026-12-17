"use client";
const picks = [["I have a leak", "Repair"], ["Hail or wind hit my roof", "Storm Damage"], ["My roof is getting old", "Replacement"], ["I just want it checked", "Inspection"]];
export function HeroPick() {
  return (
    <div className="mt-10 max-w-lg">
      <p className="mb-2 font-bold">What is going on with your roof?</p>
      {picks.map(([label, service]) => (
        <a key={service} href="#contact" onClick={() => { const el = document.querySelector<HTMLSelectElement>("select[name=service]"); if (el) el.value = service; }}
          className="group flex items-center justify-between border-b border-ink/20 py-4 text-xl transition-all hover:border-accent hover:pl-3 hover:text-accent">
          {label}<span aria-hidden className="h-2.5 w-2.5 rotate-45 border-r-2 border-t-2 border-current" />
        </a>
      ))}
    </div>
  );
}
