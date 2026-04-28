import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { laptops } from "@/data/laptops";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const PRICE_MIN = 0;
const PRICE_MAX = 6500;

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const initialType = params.get("type") ?? "";

  const [query, setQuery] = useState("");
  const [brands, setBrands] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>(initialType ? [initialType] : []);
  const [rams, setRams] = useState<number[]>([]);
  const [price, setPrice] = useState<[number, number]>([PRICE_MIN, PRICE_MAX]);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    const t = params.get("type");
    if (t) setTypes([t]);
  }, [params]);

  const allBrands = useMemo(() => Array.from(new Set(laptops.map((l) => l.company))).sort(), []);
  const allTypes = useMemo(() => Array.from(new Set(laptops.map((l) => l.type))).sort(), []);
  const allRams = useMemo(() => Array.from(new Set(laptops.map((l) => l.ram))).sort((a, b) => a - b), []);

  const filtered = useMemo(() => {
    let r = laptops.filter((l) => {
      if (query && !`${l.company} ${l.product} ${l.cpuType}`.toLowerCase().includes(query.toLowerCase())) return false;
      if (brands.length && !brands.includes(l.company)) return false;
      if (types.length && !types.includes(l.type)) return false;
      if (rams.length && !rams.includes(l.ram)) return false;
      if (l.price < price[0] || l.price > price[1]) return false;
      return true;
    });
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    else if (sort === "ram") r = [...r].sort((a, b) => b.ram - a.ram);
    return r;
  }, [query, brands, types, rams, price, sort]);

  const toggle = <T,>(arr: T[], v: T, set: (v: T[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const Filters = (
    <div className="space-y-7">
      <FilterGroup title="Brand">
        <div className="grid grid-cols-2 gap-y-2">
          {allBrands.map((b) => (
            <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox checked={brands.includes(b)} onCheckedChange={() => toggle(brands, b, setBrands)} />
              {b}
            </label>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup title="Type">
        <div className="space-y-2">
          {allTypes.map((t) => (
            <label key={t} className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox checked={types.includes(t)} onCheckedChange={() => toggle(types, t, setTypes)} />
              {t}
            </label>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup title="Memory (RAM)">
        <div className="flex flex-wrap gap-2">
          {allRams.map((r) => (
            <button
              key={r}
              onClick={() => toggle(rams, r, setRams)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-smooth ${rams.includes(r) ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"}`}
            >
              {r}GB
            </button>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup title={`Price · €${price[0]} – €${price[1]}`}>
        <Slider
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={50}
          value={price}
          onValueChange={(v) => setPrice([v[0], v[1]] as [number, number])}
        />
      </FilterGroup>
      <Button variant="ghost" size="sm" onClick={() => { setBrands([]); setTypes([]); setRams([]); setPrice([PRICE_MIN, PRICE_MAX]); setQuery(""); setParams({}); }}>
        Clear all
      </Button>
    </div>
  );

  return (
    <Layout>
      <section className="container pt-10 pb-6">
        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight">All laptops</h1>
        <p className="text-muted-foreground mt-2">{filtered.length} of {laptops.length} machines</p>
      </section>

      <section className="container pb-20 grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="hidden lg:block sticky top-20 self-start">{Filters}</aside>

        <div>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by model or CPU…" className="pl-9 rounded-full" />
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">{Filters}</SheetContent>
            </Sheet>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-[170px] rounded-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: low → high</SelectItem>
                <SelectItem value="price-desc">Price: high → low</SelectItem>
                <SelectItem value="ram">Most RAM</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filtered.length === 0 ? (
            <div className="py-24 text-center text-muted-foreground">No laptops match your filters.</div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((l) => <ProductCard key={l.id} laptop={l} />)}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{title}</h4>
      {children}
    </div>
  );
}
