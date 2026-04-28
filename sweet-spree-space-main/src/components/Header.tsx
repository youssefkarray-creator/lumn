import { Link, useLocation } from "react-router-dom";
import { Laptop as LaptopIcon, ShoppingBag, Search, User as UserIcon } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/shop", label: "Shop" },
  { to: "/shop?type=Ultrabook", label: "Ultrabooks" },
  { to: "/shop?type=Gaming", label: "Gaming" },
  { to: "/shop?type=Notebook", label: "Notebooks" },
];

export default function Header() {
  const { count, setOpen } = useCart();
  const { user } = useAuth();
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/75 border-b border-border/60">
      <div className="container flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold tracking-tight">
          <LaptopIcon className="h-5 w-5" />
          <span>Lumen</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {nav.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className={cn(
                "text-muted-foreground hover:text-foreground transition-smooth",
                pathname === n.to.split("?")[0] && "text-foreground"
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Link to="/shop" className="p-2 rounded-full hover:bg-secondary transition-smooth" aria-label="Search">
            <Search className="h-4 w-4" />
          </Link>
          {user ? (
            <Link to="/account" className="p-2 rounded-full hover:bg-secondary transition-smooth" aria-label="Account">
              <UserIcon className="h-4 w-4" />
            </Link>
          ) : (
            <Link to="/auth" className="hidden sm:inline-block px-3 py-1.5 text-sm rounded-full hover:bg-secondary transition-smooth">
              Sign in
            </Link>
          )}
          <button
            onClick={() => setOpen(true)}
            className="p-2 rounded-full hover:bg-secondary transition-smooth relative"
            aria-label="Cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-foreground text-background text-[10px] font-medium flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
