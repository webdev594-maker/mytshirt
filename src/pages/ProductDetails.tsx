import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../redux/store';
import { fetchProducts } from '../redux/slices/productsSlice';
import { addToCart } from '../redux/slices/cartSlice';
import Layout from '../components/Layout';
import { Star, Minus, Plus, ArrowLeft, ShoppingBag } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.products);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  const product = items.find((p) => p.id === Number(id));

  if (status === 'loading') {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground">Loading...</div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground mb-4">Product not found.</p>
          <Link to="/products" className="text-primary font-medium hover:underline">Back to Products</Link>
        </div>
      </Layout>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      dispatch(addToCart(product));
    }
  };

  return (
    <Layout>
      <section className="container mx-auto px-4 py-10">
        <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <div className="bg-secondary/50 rounded-lg p-8 flex items-center justify-center aspect-square">
            <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">{product.category}</span>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{product.title}</h1>

            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(product.rating?.rate) ? 'fill-primary text-primary' : 'text-border'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.rating?.count} reviews)</span>
            </div>

            <p className="text-3xl font-bold text-foreground">${product.price.toFixed(2)}</p>

            <p className="text-muted-foreground leading-relaxed text-sm">{product.description}</p>

            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center border border-border rounded-lg">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2.5 hover:bg-muted transition-colors rounded-l-lg">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-2.5 hover:bg-muted transition-colors rounded-r-lg">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 hero-gradient text-primary-foreground font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetails;
