"use client";
import { useEffect, useState } from "react";
import { REGIONS, ALL, AIRPORTS } from "@/lib/destinations";

const wa = (t: string) => `https://wa.me/18296482121?text=${encodeURIComponent(t)}`;
const wrap = "mx-auto max-w-6xl px-4";
const h2 = "text-3xl font-extrabold uppercase md:text-4xl";
const btn = "inline-block border-2 border-ink px-5 py-3 text-center font-bold shadow-flat";
const board = [["PUJ","PUNTA CANA","BAV"],["SDQ","SANTO DOMINGO","ZC"],["AZS","SAMANÁ","LT"],["POP","PUERTO PLATA","PD"]];

export default function Home() {
  const [f, setF] = useState({ name: "", air: "PUJ", dest: "BAV", when: "", pax: 2 });
  const [region, setRegion] = useState("Este");
  const [time, setTime] = useState("--:--");
  const set = (p: Partial<typeof f>) => setF(v => ({ ...v, ...p }));
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("es-DO", { timeZone: "America/Santo_Domingo", hour: "2-digit", minute: "2-digit", hour12: false }));
    tick(); const t = setInterval(tick, 10000); return () => clearInterval(t);
  }, []);
  const destName = ALL.find(d => d[0] === f.dest)?.[1] ?? "";
  const message = `Hola Rutas del Caribe, quiero cotizar un traslado.\nNombre: ${f.name || "por confirmar"}\nRuta: ${f.air} a ${destName}\nPasajeros: ${f.pax || "por confirmar"}\nFecha y hora: ${f.when ? f.when.replace("T", " ") : "por confirmar"}`;
  const go = (dest: string, air: string) => { set({ dest, air }); document.getElementById("cartel")?.scrollIntoView({ behavior: "smooth" }); };

  return <>
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-white">
      <nav className={`${wrap} flex h-16 items-center justify-between gap-4 whitespace-nowrap text-sm`}>
        <a href="#" className="font-extrabold">RUTAS DEL CARIBE</a>
        <div className="hidden gap-6 md:flex"><a href="#cartel">Arma tu traslado</a><a href="#destinos">Destinos</a><a href="#contacto">Contacto</a></div>
        <a href="#cartel" className="bg-red px-4 py-2 font-bold text-white">COTIZAR</a>
      </nav>
    </header>
    <main>
      <section className={`${wrap} grid items-center gap-10 py-14 lg:grid-cols-2`}>
        <div>
          <h1 className="text-4xl font-extrabold uppercase leading-tight md:text-6xl">Te esperamos en llegadas con tu nombre.</h1>
          <p className="my-6 text-lg">Traslados privados en República Dominicana.</p>
          <div className="flex flex-wrap gap-4"><a href="#cartel" className={`${btn} bg-red text-white`}>ARMA TU TRASLADO</a><a href={wa("Hola, quiero cotizar un traslado.")} className={btn}>Escribir por WhatsApp</a></div>
        </div>
        <div className="bg-ink p-5 font-mono text-white shadow-[8px_8px_0_#C8102E]">
          <div className="flex justify-between border-b border-white/40 pb-3"><span>LLEGADAS · ARRIVALS</span><time>{time}</time></div>
          {board.map(([code, city, dest]) => <button key={code} onClick={() => go(dest, code === "AZS" ? "AZS" : code)} className="flex w-full gap-5 border-b border-white/15 py-4 text-left text-lg hover:bg-white/10"><span className="text-red-bright">{code}</span>{city}</button>)}
        </div>
      </section>

      <section id="cartel" className="bg-mist py-16">
        <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            <h2 className={`${h2} sm:col-span-2`}>El cartel con tu nombre</h2>
            <input aria-label="Nombre para el cartel" placeholder="Nombre para el cartel" maxLength={40} className="field sm:col-span-2" value={f.name} onChange={e => set({ name: e.target.value })} />
            <select aria-label="Aeropuerto" className="field" value={f.air} onChange={e => set({ air: e.target.value })}>{AIRPORTS.map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}</select>
            <select aria-label="Destino" className="field" value={f.dest} onChange={e => set({ dest: e.target.value, air: ALL.find(d => d[0] === e.target.value)![2] })}>{ALL.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select>
            <input aria-label="Fecha y hora" type="datetime-local" className="field" value={f.when} onChange={e => set({ when: e.target.value })} />
            <input aria-label="Pasajeros" type="number" min={1} max={28} className="field" value={f.pax || ""} onChange={e => set({ pax: Math.min(28, Number(e.target.value)) })} />
          </div>
          <div className="self-start border-2 border-ink bg-white p-8 text-center shadow-flat">
            <p className="font-mono">{f.air} → {destName}</p>
            <p className="my-8 break-words text-5xl font-extrabold uppercase">{f.name || "Tu nombre"}</p>
            <a href={wa(message)} className={`${btn} w-full bg-red text-white`}>Pedir precio por WhatsApp</a>
          </div>
        </div>
      </section>

      <section id="destinos" className="bg-ink py-16 text-white">
        <div className={wrap}>
          <h2 className={h2}>Destinos</h2>
          <div className="my-6 flex gap-3 overflow-x-auto pb-2">{Object.keys(REGIONS).map(r => <button key={r} aria-pressed={r === region} onClick={() => setRegion(r)} className={`whitespace-nowrap border-2 px-4 py-2 font-bold ${r === region ? "border-red bg-red" : "border-white"}`}>{r}</button>)}</div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REGIONS[region].map(([code, name, air, desc]) => <button key={code} onClick={() => go(code, air)} className="relative flex h-64 flex-col justify-end overflow-hidden border-2 border-white p-5 text-left">
              <span aria-hidden className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(/destinos/${code}.jpg)` }} /><span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
              <span className="relative font-mono text-red-bright">{air}</span><span className="relative text-xl font-extrabold uppercase">{name}</span><span className="relative text-sm">{desc}</span></button>)}
          </div>
        </div>
      </section>
    </main>
    <footer id="contacto" className={`${wrap} py-16`}>
      <h2 className={h2}>Contacto 24/7</h2>
      <p className="my-4 font-mono text-xl">+1 (829) 648-2121</p>
      <a href={wa("Hola, quiero reservar un traslado.")} className={`${btn} bg-red text-white`}>Escribir por WhatsApp</a>
    </footer>
  </>;
}
