import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useCartStore } from '../store/useCartStore';
import TicketCard from '../components/TicketCard';
import styles from './Tickets.module.css';

export default function Tickets() {
  const navigate = useNavigate();
  const orderResult = useCartStore((s) => s.orderResult);
  const clearOrder = useCartStore((s) => s.clearOrder);

  const handleBackToEvents = () => {
    clearOrder();
    navigate('/events');
  };

  if (!orderResult || orderResult.tickets.length === 0) {
    return (
      <div className={styles.page}>
        <main className={styles.content} role="main" aria-label="Biljetter">
          <h1 className={styles.title}>Biljetter</h1>
          <div className={styles.empty}>
            <p>Inga biljetter att visa</p>
            <button className={styles.backBtn} onClick={handleBackToEvents}>
              Tillbaka till evenemang
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <motion.main
        className={styles.content}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        role="main"
        aria-label="Dina biljetter"
      >
        <h1 className={styles.title}>Dina biljetter</h1>

        <p className={styles.subtitle}>
          {orderResult.tickets.length} biljett
          {orderResult.tickets.length > 1 ? 'er' : ''} genererade
        </p>

        <div className={styles.ticketList}>
          {orderResult.tickets.map((ticket, i) => (
            <TicketCard key={ticket.ticketId} ticket={ticket} index={i} />
          ))}
        </div>

        <motion.button
          className={styles.backBtn}
          onClick={handleBackToEvents}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Tillbaka till evenemang
        </motion.button>
      </motion.main>
    </div>
  );
}
