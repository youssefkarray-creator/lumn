import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { useCart, formatPrice } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Check, Lock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function Checkout() {
  const { items, total, clear } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!loading && !user) {
    return <Navigate to="/auth?redirect=/checkout" replace />;
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    const shipping = {
      first: String(fd.get("first") ?? ""),
      last: String(fd.get("last") ?? ""),
      address: String(fd.get("address") ?? ""),
      city: String(fd.get("city") ?? ""),
      zip: String(fd.get("zip") ?? ""),
      country: String(fd.get("country") ?? ""),
    };
    const { error } = await supabase.from("orders").insert({
      user_id: user.id,
      items: items.map((i) => ({
        laptop: { id: i.laptop.id, product: i.laptop.product, company: i.laptop.company, price: i.laptop.price },
        qty: i.qty,
      })) as any,
      total,
      shipping_address: shipping as any,
    });
    setBusy(false);
    if (error) {
      toast({ title: "Could not place order", description: error.message, variant: "destructive" });
      return;
    }
    setDone(true);
    clear();
    toast({ title: "Order placed", description: "This is a demo — no payment was charged." });
  };


  if (done) {
    return (
      <Layout>
        <div className="container py-24 max-w-lg text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-accent-soft flex items-center justify-center mb-6">
            <Check className="h-7 w-7 text-accent" />
          </div>
          <h1 className="font-display text-4xl font-semibold tracking-tight">Order confirmed</h1>
          <p className="text-muted-foreground mt-3">Thanks — your demo order has been placed. A real store would email a receipt now.</p>
          <Button className="mt-8" onClick={() => navigate("/")}>Back to home</Button>
        </div>
      </Layout>
    );
  }

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-24 max-w-lg text-center">
          <h1 className="font-display text-3xl font-semibold">Your bag is empty</h1>
          <Button asChild className="mt-6"><Link to="/shop">Browse laptops</Link></Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container py-12 grid lg:grid-cols-[1fr_400px] gap-12">
        <form onSubmit={handleSubmit} className="space-y-10 max-w-2xl">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight mb-6">Checkout</h1>
            <h2 className="font-display text-lg font-semibold mb-4">Contact</h2>
            <div className="grid gap-4">
              <Field id="email" label="Email" type="email" required />
              <div className="grid grid-cols-2 gap-4">
                <Field id="first" label="First name" required />
                <Field id="last" label="Last name" required />
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold mb-4">Shipping</h2>
            <div className="grid gap-4">
              <Field id="address" label="Address" required />
              <div className="grid grid-cols-3 gap-4">
                <Field id="city" label="City" required />
                <Field id="zip" label="Postal code" required />
                <Field id="country" label="Country" defaultValue="Ireland" required />
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold mb-4">Payment</h2>
            <div className="grid gap-4">
              <Field id="card" label="Card number" placeholder="4242 4242 4242 4242" required />
              <div className="grid grid-cols-2 gap-4">
                <Field id="exp" label="Expiry" placeholder="MM / YY" required />
                <Field id="cvc" label="CVC" placeholder="123" required />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 inline-flex items-center gap-1">
              <Lock className="h-3 w-3" /> Demo mode — no real payment is processed.
            </p>
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "Placing order…" : `Pay ${formatPrice(total)}`}</Button>
        </form>

        <aside className="bg-surface rounded-3xl p-6 h-fit lg:sticky lg:top-20 space-y-4">
          <h3 className="font-display font-semibold">Order summary</h3>
          <div className="divide-y divide-border">
            {items.map(({ laptop, qty }) => (
              <div key={laptop.id} className="py-3 flex gap-3 text-sm">
                <div className="h-12 w-14 rounded-md bg-product flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{laptop.product}</p>
                  <p className="text-xs text-muted-foreground">{laptop.company} · qty {qty}</p>
                </div>
                <p className="font-medium whitespace-nowrap">{formatPrice(laptop.price * qty)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={formatPrice(total)} />
            <Row label="Shipping" value="Free" />
            <Row label="Total" value={formatPrice(total)} bold />
          </div>
        </aside>
      </section>
    </Layout>
  );
}

function Field({ id, label, ...rest }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...rest} />
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className={bold ? "font-display font-semibold" : "text-muted-foreground"}>{label}</span>
      <span className={bold ? "font-display font-semibold" : ""}>{value}</span>
    </div>
  );
}
