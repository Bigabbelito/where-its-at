import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash } from '@phosphor-icons/react';
import toast from 'react-hot-toast';
import QuantitySelector from '../components/QuantitySelector';
import Header from '../components/Header';
import { useCartStore } from '../store/useCartStore';
import styles from './Order.module.css';

export default function Order() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const submitOrder = useCartStore((s) => s.submitOrder);
  const totalPrice = useCartStore((s) => s.getTotalPrice());

  const handleSubmit = () => {
    if (items.length === 0) {
      toast.error('Varukorgen är tom!', {
        style: {
          background: '#16213e',
          color: '#fff',
          border: '1px solid #e94560',
        },
      });
      return;
    }
    submitOrder();
    toast.success('Beställning skickad!', {
      style: {
        background: '#16213e',
        color: '#fff',
        border: '1px solid #53d8b0',
      },
      iconTheme: {
        primary: '#53d8b0',
        secondary: '#16213e',
      },
    });
    navigate('/tickets');
  };

  return (
    <div className={styles.page}>
      <Header />
      <motion.main
        className={styles.content}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        role="main"
        aria-label="Din beställning"
      >
        <h1 className={styles.title}>Order</h1>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p>Varukorgen är tom</p>
            <button
              className={styles.browseBtn}
              onClick={() => navigate('/events')}
            >
              Bläddra evenemang
            </button>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              <AnimatePresence>
                {items.map((item) => (
                  <motion.li
                    key={item.event.id}
                    className={styles.item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={styles.itemHeader}>
                      <div>
                        <h3 className={styles.itemName}>{item.event.name}</h3>
                        <p className={styles.itemMeta}>
                          {item.event.when.date} kl {item.event.when.from} -{' '}
                          {item.event.when.to}
                        </p>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeFromCart(item.event.id)}
                        aria-label={`Ta bort ${item.event.name} från varukorgen`}
                      >
                        <Trash size={20} weight="bold" />
                      </button>
                    </div>
                    <div className={styles.itemControls}>
                      <QuantitySelector
                        quantity={item.quantity}
                        onChange={(q) => updateQuantity(item.event.id, q)}
                      />
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <div className={styles.totalSection}>
              <p className={styles.totalLabel}>Totalt värde på order</p>
              <p className={styles.totalPrice}>{totalPrice} sek</p>
            </div>

            <motion.button
              className={styles.submitBtn}
              onClick={handleSubmit}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`Skicka order för ${totalPrice} sek`}
            >
              Skicka order
            </motion.button>
          </>
        )}
      </motion.main>
    </div>
  );
}
