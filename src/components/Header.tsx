import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, ArrowLeft } from '@phosphor-icons/react';
import { useCartStore } from '../store/useCartStore';
import styles from './Header.module.css';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const totalTickets = useCartStore((s) => s.getTotalTickets());
  const isHome = location.pathname === '/' || location.pathname === '/events';
  const isOrder = location.pathname === '/order';
  const isTickets = location.pathname === '/tickets';

  return (
    <header className={styles.header}>
      {!isHome && !isTickets && (
        <button
          className={styles.backBtn}
          onClick={() => navigate(-1)}
          aria-label="Gå tillbaka"
        >
          <ArrowLeft size={24} weight="bold" />
        </button>
      )}
      <div className={styles.spacer} />
      {!isOrder && !isTickets && totalTickets > 0 && (
        <button
          className={styles.cartBtn}
          onClick={() => navigate('/order')}
          aria-label={`Varukorg med ${totalTickets} biljetter`}
        >
          <ShoppingCart size={24} weight="bold" />
          <span className={styles.badge}>{totalTickets}</span>
        </button>
      )}
    </header>
  );
}
