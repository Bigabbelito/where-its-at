import { motion } from 'motion/react';
import type { Ticket } from '../types';
import styles from './TicketCard.module.css';

interface TicketCardProps {
  ticket: Ticket;
  index: number;
}

export default function TicketCard({ ticket, index }: TicketCardProps) {
  return (
    <motion.div
      className={styles.ticket}
      initial={{ opacity: 0, y: 30, rotateX: -10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className={styles.ticketInner}>
        <div className={styles.header}>
          <div className={styles.label}>WHAT</div>
          <h3 className={styles.eventName}>{ticket.eventName}</h3>
        </div>

        <div className={styles.row}>
          <div>
            <div className={styles.label}>WHERE</div>
            <p className={styles.value}>{ticket.where}</p>
          </div>
        </div>

        <div className={styles.timeRow}>
          <div className={styles.timeBlock}>
            <div className={styles.label}>WHEN</div>
            <p className={styles.timeValue}>{ticket.when.date}</p>
          </div>
          <div className={styles.timeBlock}>
            <div className={styles.label}>FROM</div>
            <p className={styles.timeValue}>{ticket.when.from}</p>
          </div>
          <div className={styles.timeBlock}>
            <div className={styles.label}>TO</div>
            <p className={styles.timeValue}>{ticket.when.to}</p>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label}>INFO</div>
          <p className={styles.value}>
            Section {ticket.section} - seat {ticket.seat}
          </p>
        </div>

        <div className={styles.barcodeSection}>
          <div className={styles.barcode} aria-hidden="true">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className={styles.bar}
                style={{
                  width: `${Math.random() * 3 + 1}px`,
                  height: '50px',
                }}
              />
            ))}
          </div>
          <p className={styles.ticketId}>#{ticket.ticketId}</p>
        </div>
      </div>
    </motion.div>
  );
}
