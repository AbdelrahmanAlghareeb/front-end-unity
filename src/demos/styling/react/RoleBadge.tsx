import type { CSSProperties } from 'react';
import type { Role } from '../../../shared/contacts';
import styles from './RoleBadge.module.css';

const colors: Record<Role, string> = {
  friend: '#2f9e44',
  family: '#e8590c',
  work: '#1971c2',
  other: '#868e96',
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
