import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/context/CartContext";
import { Skeleton } from "@/components/ui/skeleton";

interface Order {
  id: string;
  total: number;
  status: string;
  created_at: string;
  items: { laptop: { id: string; product: string; company: string }; qty: number }[];
}

export default function Account() {
  const { user, loading, signOut } = useAuth();
  const [profile, setProfile] = useState<{ full_name: string | null } | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [{ data: p }, { data: o }] = await Promise.all([
        supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
        supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      ]);
      setProfile(p);
      setOrders((o ?? []) as unknown as Order[]);
      setFetching(false);
    })();
  }, [user]);

  if (loading) return null;
  if (!user) return <Navigate to="/auth?redirect=/account" replace />;

  return (
    <Layout>
      <section className="container py-12 max-w-3xl">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight">Hi, {profile?.full_name?.split(" ")[0] || "there"}</h1>
            <p className="text-muted-foreground mt-2">{user.email}</p>
          </div>
          <Button variant="outline" onClick={signOut}>Sign out</Button>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold mb-5">Your orders</h2>
          {fetching ? (
            <div className="space-y-3"><Skeleton className="h-24 w-full" /><Skeleton className="h-24 w-full" /></div>
          ) : orders.length === 0 ? (
            <div className="rounded-2xl bg-surface p-10 text-center">
              <p className="text-muted-foreground">No orders yet.</p>
              <Button asChild className="mt-4"><Link to="/shop">Start shopping</Link></Button>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="rounded-2xl border border-border p-5 flex flex-wrap gap-4 items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Order #{o.id.slice(0, 8)}</p>
                    <p className="font-medium mt-0.5">{o.items.length} item{o.items.length !== 1 ? "s" : ""}</p>
                    <p className="text-sm text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-semibold">{formatPrice(Number(o.total))}</p>
                    <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-accent-soft text-accent capitalize">{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
