import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { laptops } from "@/data/laptops";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, ShieldCheck, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-laptop.jpg";

export default function Index() {
  const featured = [...laptops].sort((a, b) => b.price - a.price).slice(0, 6);
  const categories = [
    { name: "Gaming", tag: "Maximum power", href: "/shop?type=Gaming", img: "gaming.png" },
    { name: "Notebook", tag: "Everyday work", href: "/shop?type=Notebook", img: "notebook.png" },
    { name: "Ultrabook", tag: "Featherlight", href: "/shop?type=Ultrabook", img: "ultrabook.png" },
    { name: "Workstation", tag: "Pro creators", href: "/shop?type=Workstation", img: "workstation.png" },
  ];

  return (
    <Layout>
      {/* HERO */}
      <section className="bg-hero">
        <div className="container pt-20 pb-12 md:pt-28 md:pb-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5">
              <Sparkles className="h-3 w-3" /> New season · 116 machines
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-balance leading-[1.05] accent-color">
              Thinking machines, <br />
              <span className="text-muted-foreground">beautifully chosen.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-md text-balance">
              A curated marketplace of laptops — every brand, every spec, every budget. No noise, just the right machine.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/shop">Shop all laptops <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/shop?type=Ultrabook">Discover ultrabooks</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-product shadow-floating">
              <img
                src={heroImg}
                alt="Premium silver laptop on a clean backdrop"
                width={1600}
                height={1024}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container py-16 md:py-24">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">Shop by purpose</h2>
          <Link to="/shop" className="text-sm text-muted-foreground hover:text-foreground">View all →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.name} to={c.href} className="group rounded-2xl bg-surface hover:bg-surface-strong p-6 transition-smooth">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">{c.tag}</span>
              <div className="featured-group">
                <img src={c.img} className="featured-pc" />
                <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
                <span className="text-sm text-muted-foreground inline-flex items-center gap-1 mt-1 group-hover:gap-2 transition-smooth">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container pb-16 md:pb-24">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">Featured this week</h2>
          <Link to="/shop" className="text-sm text-muted-foreground hover:text-foreground">All 116 →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((l) => <ProductCard key={l.id} laptop={l} />)}
        </div>
      </section>

      {/* PROMISES */}
      <section className="bg-surface">
        <div className="container py-16 grid gap-8 md:grid-cols-3">
          {[
            { icon: Truck, title: "Free delivery", body: "On every order, everywhere in Europe." },
            { icon: ShieldCheck, title: "2-year warranty", body: "Complimentary on every machine we sell." },
            { icon: Sparkles, title: "Hand-picked", body: "Each model curated by our team of nerds." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex gap-4">
              <Icon className="h-6 w-6 mt-1 text-accent" />
              <div>
                <h4 className="font-display font-semibold">{title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
