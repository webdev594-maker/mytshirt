import { useState } from 'react';
import { useAppSelector } from '../redux/store';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, ShieldCheck, CheckCircle } from 'lucide-react';

const CheckoutPage = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  const [placed, setPlaced] = useState(false);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPlaced(true);
  };

  if (placed) {
    return (
      <Layout>
        <section className="container mx-auto px-4 py-20 text-center max-w-lg">
          <CheckCircle className="w-20 h-20 mx-auto text-primary mb-6" />
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your purchase. Your order has been placed successfully and will be shipped shortly.
          </p>
          <Link
            to="/"
            className="hero-gradient text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity inline-block text-sm"
          >
            Continue Shopping
          </Link>
        </section>
      </Layout>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Layout>
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground mb-3">Nothing to checkout</h1>
          <p className="text-muted-foreground mb-6">Add some items to your cart first.</p>
          <Link to="/products" className="hero-gradient text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity inline-block text-sm">
            Browse Products
          </Link>
        </section>
      </Layout>
    );
  }

  const inputClass =
    'w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow';

  return (
    <Layout>
      <section className="container mx-auto px-4 py-10">
        <Link to="/cart" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>

        <h1 className="font-display text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          {/* Left: Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping */}
            <div className="bg-card rounded-lg card-shadow p-6">
              <div className="flex items-center gap-2 mb-5">
                <Truck className="w-5 h-5 text-primary" />
                <h2 className="font-display text-lg font-bold text-foreground">Shipping Information</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="firstName" placeholder="First Name" required value={form.firstName} onChange={handleChange} className={inputClass} />
                <input name="lastName" placeholder="Last Name" required value={form.lastName} onChange={handleChange} className={inputClass} />
                <input name="email" type="email" placeholder="Email Address" required value={form.email} onChange={handleChange} className={`${inputClass} sm:col-span-2`} />
                <input name="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={handleChange} className={`${inputClass} sm:col-span-2`} />
                <input name="address" placeholder="Street Address" required value={form.address} onChange={handleChange} className={`${inputClass} sm:col-span-2`} />
                <input name="city" placeholder="City" required value={form.city} onChange={handleChange} className={inputClass} />
                <div className="grid grid-cols-2 gap-4">
                  <input name="state" placeholder="State" required value={form.state} onChange={handleChange} className={inputClass} />
                  <input name="zip" placeholder="ZIP Code" required value={form.zip} onChange={handleChange} className={inputClass} />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-card rounded-lg card-shadow p-6">
              <div className="flex items-center gap-2 mb-5">
                <CreditCard className="w-5 h-5 text-primary" />
                <h2 className="font-display text-lg font-bold text-foreground">Payment Details</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="cardNumber" placeholder="Card Number" required value={form.cardNumber} onChange={handleChange} className={`${inputClass} sm:col-span-2`} />
                <input name="expiry" placeholder="MM / YY" required value={form.expiry} onChange={handleChange} className={inputClass} />
                <input name="cvv" placeholder="CVV" required value={form.cvv} onChange={handleChange} className={inputClass} />
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4" />
                <span>Your payment information is secure and encrypted.</span>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="bg-card rounded-lg card-shadow p-6 h-fit sticky top-24">
            <h2 className="font-display text-lg font-bold text-foreground mb-4">Order Summary</h2>

            <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/50 rounded-md flex-shrink-0 flex items-center justify-center p-1">
                    <img src={item.image} alt={item.title} className="max-h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground line-clamp-2">{item.title}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-foreground">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="text-primary font-medium">Free</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground text-base">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full hero-gradient text-primary-foreground font-semibold py-3 rounded-lg mt-6 hover:opacity-90 transition-opacity text-sm"
            >
              Place Order
            </button>
          </div>
        </form>
      </section>
    </Layout>
  );
};

export default CheckoutPage;
