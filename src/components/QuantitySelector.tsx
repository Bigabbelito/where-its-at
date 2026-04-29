import { Minus, Plus } from '@phosphor-icons/react';
import styles from './QuantitySelector.module.css';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
}: QuantitySelectorProps) {
  return (
    <div className={styles.selector} role="group" aria-label="Antal biljetter">
      <button
        className={styles.btn}
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label="Minska antal"
      >
        <Minus size={20} weight="bold" />
      </button>
      <span className={styles.value} aria-live="polite" aria-atomic="true">
        {quantity}
      </span>
      <button
        className={styles.btn}
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        aria-label="Öka antal"
      >
        <Plus size={20} weight="bold" />
      </button>
    </div>
  );
}
