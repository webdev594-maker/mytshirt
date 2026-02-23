import { useAppSelector, useAppDispatch } from '../redux/store';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/slices/cartSlice';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

const CartPage = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <Layout>
        <section className="container mx-auto px-4 py-20 text-center">
          <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground/30 mb-6" />
          <h1 className="font-display text-2xl font-bold text-foreground mb-3">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
          <Link to="/products" className="hero-gradient text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity inline-block text-sm">
            Start Shopping
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container mx-auto px-4 py-10">
        <h1 className="font-display text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 bg-card rounded-lg card-shadow p-4 items-center">
                <Link to={`/product/${item.id}`} className="w-20 h-20 bg-secondary/50 rounded-md flex-shrink-0 flex items-center justify-center p-2">
                  <img src={item.image} alt={item.title} className="max-h-full object-contain" />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.id}`}>
                    <h3 className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors">{item.title}</h3>
                  </Link>
                  <p className="text-sm font-bold text-foreground mt-1">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-1 border border-border rounded-lg">
                  <button onClick={() => dispatch(decreaseQuantity(item.id))} className="p-2 hover:bg-muted transition-colors rounded-l-lg">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQuantity(item.id))} className="p-2 hover:bg-muted transition-colors rounded-r-lg">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="text-sm font-bold text-foreground w-20 text-right">${(item.price * item.quantity).toFixed(2)}</span>

                <button onClick={() => dispatch(removeFromCart(item.id))} className="text-muted-foreground hover:text-destructive transition-colors p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-lg card-shadow p-6 h-fit sticky top-24">
            <h2 className="font-display text-lg font-bold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-primary font-medium">Free</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground text-base">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" className="w-full hero-gradient text-primary-foreground font-semibold py-3 rounded-lg mt-6 hover:opacity-90 transition-opacity text-sm block text-center">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CartPage;
