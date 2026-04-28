import { Link } from "react-router-dom";
import { formatPrice } from "@/context/CartContext";
import { Laptop as LaptopType } from "@/data/laptops";
import { Cpu, HardDrive, MemoryStick } from "lucide-react";

export default function ProductCard({ laptop }: { laptop: LaptopType }) {
  return (
    <Link
      to={`/product/${laptop.slug}`}
      className="group block rounded-2xl bg-card border border-border/60 overflow-hidden hover:shadow-floating transition-smooth"
    >
      <div className="aspect-[4/3] bg-product flex items-center justify-center p-8 relative overflow-hidden">
        <LaptopVisual color={laptop.company} />
        <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider text-muted-foreground bg-background/70 backdrop-blur px-2 py-1 rounded-full">
          {laptop.type}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{laptop.company}</p>
            <h3 className="font-medium truncate">{laptop.product}</h3>
          </div>
          <p className="font-display font-semibold whitespace-nowrap">{formatPrice(laptop.price)}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Cpu className="h-3 w-3" />{laptop.cpuType}</span>
          <span className="inline-flex items-center gap-1"><MemoryStick className="h-3 w-3" />{laptop.ram}GB</span>
          <span className="inline-flex items-center gap-1"><HardDrive className="h-3 w-3" />{laptop.memory.split(" ")[0]}</span>
        </div>
      </div>
    </Link>
  );
}

// Stylised SVG laptop visual — different hue per brand keeps the catalog visually rich
function LaptopVisual({ color }: { color: string }) {
  const palette: Record<string, string> = {
    Apple: "210 17% 80%",
    Dell: "217 50% 45%",
    HP: "215 25% 35%",
    Lenovo: "0 70% 45%",
    Asus: "260 45% 50%",
    Acer: "150 45% 40%",
    MSI: "0 0% 15%",
    Toshiba: "30 70% 50%",
    Razer: "140 80% 45%",
    Samsung: "220 40% 40%",
    Microsoft: "200 60% 45%",
    Huawei: "350 60% 45%",
  };
  const c = palette[color] ?? "215 20% 50%";
  return (
    <svg viewBox="0 0 200 140" className="w-full h-full max-w-[220px] drop-shadow-[0_18px_18px_rgba(0,0,0,0.08)] group-hover:scale-105 transition-smooth duration-700">
      <defs>
        <linearGradient id={`g-${c}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`hsl(${c})`} stopOpacity="0.95" />
          <stop offset="100%" stopColor={`hsl(${c})`} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect x="30" y="20" width="140" height="85" rx="6" fill={`url(#g-${c})`} />
      <rect x="36" y="26" width="128" height="73" rx="3" fill="hsl(222 30% 9%)" />
      <rect x="44" y="34" width="60" height="4" rx="2" fill="hsl(0 0% 100% / 0.18)" />
      <rect x="44" y="42" width="40" height="3" rx="1.5" fill="hsl(0 0% 100% / 0.12)" />
      <path d="M20 110 L180 110 L190 122 L10 122 Z" fill={`hsl(${c})`} opacity="0.85" />
      <rect x="85" y="110" width="30" height="3" rx="1.5" fill="hsl(0 0% 0% / 0.25)" />
    </svg>
  );
}
