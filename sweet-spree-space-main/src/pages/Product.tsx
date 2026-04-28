import { useParams, Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { laptops } from "@/data/laptops";
import { Button } from "@/components/ui/button";
import { useCart, formatPrice } from "@/context/CartContext";
import { ArrowLeft, Cpu, HardDrive, MemoryStick, Monitor, Weight, Zap, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";

export default function Product() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const laptop = laptops.find((l) => l.slug === slug);
  const { add, setOpen } = useCart();
  const [added, setAdded] = useState(false);

  if (!laptop) {
    return (
      <Layout>
        <div className="container py-32 text-center">
          <h1 className="font-display text-3xl mb-4">Laptop not found</h1>
          <Button onClick={() => navigate("/shop")}>Back to shop</Button>
        </div>
      </Layout>
    );
  }

  const related = laptops.filter((l) => l.type === laptop.type && l.id !== laptop.id).slice(0, 3);

  const specs = [
    { icon: Monitor, label: "Display", value: `${laptop.inches}" · ${laptop.screen}` },
    { icon: Cpu, label: "Processor", value: `${laptop.cpuCompany} ${laptop.cpuType} · ${laptop.cpuFreq} GHz` },
    { icon: MemoryStick, label: "Memory", value: `${laptop.ram} GB RAM` },
    { icon: HardDrive, label: "Storage", value: laptop.memory },
    { icon: Zap, label: "Graphics", value: `${laptop.gpuCompany} ${laptop.gpuType}` },
    { icon: Weight, label: "Weight", value: `${laptop.weight} kg` },
  ];

  const onAdd = () => {
    add(laptop);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    setOpen(true);
  };

  return (
    <Layout>
      <div className="container pt-6">
        <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All laptops
        </Link>
      </div>

      <section className="container py-10 grid lg:grid-cols-2 gap-12">
        <div className="rounded-3xl bg-product aspect-square flex items-center justify-center p-12 sticky top-20 self-start">
          <BigLaptop />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{laptop.company} · {laptop.type}</p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mt-2">{laptop.product}</h1>
          <p className="font-display text-3xl font-semibold mt-6">{formatPrice(laptop.price)}</p>
          <p className="text-sm text-muted-foreground mt-1">Free shipping · 2-year warranty</p>

          <div className="mt-8 flex gap-3">
            <Button size="lg" className="flex-1" onClick={onAdd}>
              {added ? <><Check className="h-4 w-4 mr-2" /> Added</> : <><ShoppingBag className="h-4 w-4 mr-2" /> Add to bag</>}
            </Button>
            <Button size="lg" variant="outline" onClick={() => { add(laptop); navigate("/checkout"); }}>
              Buy now
            </Button>
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <h2 className="font-display text-xl font-semibold mb-5">Specifications</h2>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3">
                  <Icon className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
                    <dd className="text-sm mt-0.5">{value}</dd>
                  </div>
                </div>
              ))}
              <div className="flex gap-3">
                <Cpu className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">Operating system</dt>
                  <dd className="text-sm mt-0.5">{laptop.os}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container pb-20">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">You may also like</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((l) => <ProductCard key={l.id} laptop={l} />)}
          </div>
        </section>
      )}
    </Layout>
  );
}

function BigLaptop() {
  return (
    <svg viewBox="0 0 400 280" className="w-full max-w-md drop-shadow-[0_30px_40px_rgba(0,0,0,0.12)]">
      <rect x="60" y="30" width="280" height="180" rx="10" fill="hsl(210 17% 80%)" />
      <rect x="70" y="40" width="260" height="160" rx="5" fill="hsl(222 30% 9%)" />
      <rect x="86" y="58" width="120" height="6" rx="3" fill="hsl(0 0% 100% / 0.18)" />
      <rect x="86" y="72" width="80" height="4" rx="2" fill="hsl(0 0% 100% / 0.12)" />
      <rect x="86" y="84" width="160" height="4" rx="2" fill="hsl(0 0% 100% / 0.1)" />
      <path d="M40 220 L360 220 L380 248 L20 248 Z" fill="hsl(210 17% 80%)" />
      <rect x="180" y="220" width="40" height="5" rx="2.5" fill="hsl(0 0% 0% / 0.2)" />
    </svg>
  );
}
