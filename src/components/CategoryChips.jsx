import { CATEGORIES } from "../data/categories.js";
import { styles } from "../styles/tokens.js";

export default function CategoryChips({ selected, onSelect }) {
  return (
    <div style={styles.chipsRow}>
      {CATEGORIES.map((c) => (
        <button
          type="button"
          key={c.id}
          onClick={() => onSelect(c.id)}
          style={{
            ...styles.chip,
            ...(selected === c.id ? styles.chipActive : {}),
          }}
        >
          <span style={styles.chipIcon} aria-hidden="true">
            {c.icon}
          </span>
          {c.label}
        </button>
      ))}
    </div>
  );
}
