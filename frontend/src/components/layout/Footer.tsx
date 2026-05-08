export const Footer = () => (
  <footer className="mt-24 border-t border-border/60 bg-secondary/40">
    <div className="container grid gap-10 py-16 md:grid-cols-4">
      <div>
        <p className="font-display text-2xl font-semibold">Maison<span className="text-primary">·</span>Lumière</p>
        <p className="mt-3 max-w-xs text-sm text-muted-foreground">
          Pièces choisies à la main, confectionnées avec soin pour les âmes lumineuses.
        </p>
      </div>
      <div>
        <h4 className="font-display text-lg">Boutique</h4>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>Nouveautés</li><li>Sacs & Maroquinerie</li><li>Bijoux</li><li>Accessoires</li>
        </ul>
      </div>
      <div>
        <h4 className="font-display text-lg">Maison</h4>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>Notre histoire</li><li>Savoir-faire</li><li>Boutiques</li><li>Carrières</li>
        </ul>
      </div>
      <div>
        <h4 className="font-display text-lg">Service</h4>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>Livraison & retours</li><li>Contact</li><li>FAQ</li><li>CGV</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
      © {new Date().getFullYear()} Maison Lumière — Mini-projet E-Store · Spring Boot · React
    </div>
  </footer>
);
