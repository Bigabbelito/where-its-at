import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import QuantitySelector from '../components/QuantitySelector';
import Header from '../components/Header';
import { useCartStore } from '../store/useCartStore';
import type { EventData } from '../types';
import styles from './EventDetail.module.css';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addToCart = useCartStore((s) => s.addToCart);
  const [event, setEvent] = useState<EventData | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(
          'https://santosnr6.github.io/Data/events.json'
        );
        if (!response.ok) throw new Error('Kunde inte hämta evenemang');
        const data = await response.json();
        const found = data.events.find((e: EventData) => e.id === id);
        setEvent(found || null);
      } catch {
        setEvent(null);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleAddToCart = () => {
    if (!event) return;
    addToCart(event, quantity);
    toast.success(`${quantity} biljett(er) till ${event.name} tillagda!`, {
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
    navigate('/events');
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <Header />
        <div className={styles.status} role="status">
          <p>Laddar...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className={styles.page}>
        <Header />
        <div className={styles.status} role="alert">
          <p>Evenemang hittades inte</p>
        </div>
      </div>
    );
  }

  const totalPrice = event.price * quantity;

  return (
    <div className={styles.page}>
      <Header />
      <motion.main
        className={styles.content}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        role="main"
        aria-label={`Evenemang: ${event.name}`}
      >
        <h1 className={styles.title}>Event</h1>

        <p className={styles.intro}>You are about to score some tickets to</p>

        <h2 className={styles.eventName}>{event.name}</h2>

        <p className={styles.datetime}>
          {event.when.date} kl {event.when.from} - {event.when.to}
        </p>

        <p className={styles.venue}>@ {event.where}</p>

        <div className={styles.priceBox}>
          <span className={styles.totalPrice}>{totalPrice} sek</span>
        </div>

        <div className={styles.quantityWrap}>
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
        </div>

        <motion.button
          className={styles.addBtn}
          onClick={handleAddToCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-label={`Lägg ${quantity} biljetter i varukorgen för ${totalPrice} sek`}
        >
          Lägg i varukorgen
        </motion.button>
      </motion.main>
    </div>
  );
}
