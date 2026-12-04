import type { CSSProperties } from 'react';
import type { Role } from '../../../shared/contacts';
import styles from './RoleBadge.module.css';

const colors: Record<Role, string> = {
  friend: '#237032',
  family: '#c2410c',
  work: '#1971c2',
  other: '#5c636a',
};

export function RoleBadge({ role }: { role: Role }) {
  // A CSS variable through the style prop (needs a cast for TypeScript)
  const style = { '--accent': colors[role] } as CSSProperties;
  return (
    <span className={styles.badge} style={style}>
      {role}
    </span>
  );
}
