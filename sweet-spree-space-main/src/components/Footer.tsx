export default function Footer() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="container py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <h4 className="font-display font-semibold mb-3">Lumen</h4>
          <p className="text-muted-foreground">A curated marketplace for thinking machines.</p>
        </div>
        <div>
          <h5 className="font-medium mb-3">Shop</h5>
          <ul className="space-y-2 text-muted-foreground">
            <li>Ultrabooks</li><li>Gaming</li><li>Workstations</li><li>Notebooks</li>
          </ul>
        </div>
        <div>
          <h5 className="font-medium mb-3">Support</h5>
          <ul className="space-y-2 text-muted-foreground">
            <li>Shipping</li><li>Returns</li><li>Warranty</li><li>Contact</li>
          </ul>
        </div>
        <div>
          <h5 className="font-medium mb-3">Student project</h5>
          <p className="text-muted-foreground">Demo storefront. No real transactions are processed.</p>
        </div>
      </div>
      <div className="container pb-8 text-xs text-muted-foreground">© {new Date().getFullYear()} Lumen. All rights reserved.</div>
    </footer>
  );
}
