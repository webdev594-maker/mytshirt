import { useAppDispatch } from '../redux/store';
import { addToCart } from '../redux/slices/cartSlice';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag } from 'lucide-react';

const ProductCard = ({ product }) => {
  const dispatch = useAppDispatch();

  return (
    <div className="group bg-card rounded-lg card-shadow hover:card-shadow-hover transition-all duration-300 overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-secondary/50 p-6 aspect-square flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1 gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors leading-snug">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-auto">
          <Star className="w-3.5 h-3.5 fill-primary text-primary" />
          <span className="text-xs text-muted-foreground">{product.rating?.rate} ({product.rating?.count})</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</span>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="hero-gradient text-primary-foreground p-2 rounded-md hover:opacity-90 transition-opacity"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
