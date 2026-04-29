import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import type { EventData } from '../types';
import styles from './EventCard.module.css';

interface EventCardProps {
  event: EventData;
}

export default function EventCard({ event }: EventCardProps) {
  const navigate = useNavigate();
  const [day, month] = event.when.date.split(' ');

  return (
    <motion.article
      className={styles.card}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={() => navigate(`/event/${event.id}`)}
      role="button"
      tabIndex={0}
      aria-label={`${event.name} - ${event.when.date}, ${event.where}, ${event.price === 0 ? 'Gratis' : event.price + ' sek'}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/event/${event.id}`);
        }
      }}
    >
      <div className={styles.dateBadge}>
        <span className={styles.day}>{day}</span>
        <span className={styles.month}>{month?.toUpperCase()}</span>
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{event.name}</h3>
        <p className={styles.venue}>{event.where}</p>
        <p className={styles.time}>
          {event.when.from} - {event.when.to}
        </p>
      </div>
      <div className={styles.price}>
        <span>{event.price === 0 ? 'Gratis' : `${event.price} sek`}</span>
      </div>
    </motion.article>
  );
}
