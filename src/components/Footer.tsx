import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/80 mt-20">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-lg font-bold text-background mb-3">MyTshirt</h3>
          <p className="text-sm leading-relaxed">
            Curated products for modern living. Quality meets style in every purchase.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-background mb-3 text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-background transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-background transition-colors">All Products</Link></li>
            <li><Link to="/cart" className="hover:text-background transition-colors">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-background mb-3 text-sm">Connect</h4>
          <div className="flex gap-4">
            {['Twitter', 'Instagram', 'Facebook'].map((s) => (
              <span key={s} className="text-sm hover:text-background transition-colors cursor-pointer">{s}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 py-4 text-center text-xs text-background/50">
        © 2026 MyTshirt. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
