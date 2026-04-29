import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import EventCard from '../components/EventCard';
import Header from '../components/Header';
import type { EventData } from '../types';
import styles from './Events.module.css';

export default function Events() {
  const [events, setEvents] = useState<EventData[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          'https://santosnr6.github.io/Data/events.json'
        );
        if (!response.ok) throw new Error('Kunde inte hämta evenemang');
        const data = await response.json();
        setEvents(data.events);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Ett oväntat fel inträffade'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filtered = events.filter(
    (event) =>
      event.name.toLowerCase().includes(search.toLowerCase()) ||
      event.where.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        role="main"
        aria-label="Evenemangslista"
      >
        <h1 className={styles.title}>Events</h1>

        <div className={styles.searchWrap}>
          <MagnifyingGlass
            size={20}
            className={styles.searchIcon}
            aria-hidden="true"
          />
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Sök evenemang..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Sök evenemang"
          />
        </div>

        {loading && (
          <div className={styles.status} role="status">
            <p>Laddar evenemang...</p>
          </div>
        )}

        {error && (
          <div className={styles.status} role="alert">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <ul className={styles.list}>
            {filtered.map((event) => (
              <li key={event.id}>
                <EventCard event={event} />
              </li>
            ))}
            {filtered.length === 0 && (
              <li className={styles.empty}>
                <p>Inga evenemang hittades</p>
              </li>
            )}
          </ul>
        )}
      </motion.main>
    </div>
  );
}
