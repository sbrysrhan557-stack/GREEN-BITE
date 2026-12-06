import { FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import CartDrawer from './components/Cart/CartDrawer';
import SplashScreen from './components/common/SplashScreen';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { CartProvider, useCart } from './context/CartContext';
import Home from './pages/Home';

function ToastBanner() {
  const { notification } = useCart();

  if (!notification) return null;

  const isError = notification.type === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-up fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#174D35] text-white text-sm font-bold shadow-xl border border-[#E7C94A]/40"
    >
      {isError ? (
        <FiAlertCircle className="text-[#E7C94A] text-lg shrink-0" />
      ) : (
        <FiCheckCircle className="text-[#E7C94A] text-lg shrink-0" />
      )}
      <span>{notification.message}</span>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <SplashScreen duration={1300} />
      <div className="min-h-screen flex flex-col bg-[#F7F5EC] text-[#202820]">
        <Navbar />
        <div className="flex-1">
          <Home />
        </div>
        <Footer />
        <CartDrawer />
        <ToastBanner />
      </div>
    </CartProvider>
  );
}