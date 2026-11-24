import { roles } from '../../../shared/contacts';
import { RoleBadge } from './RoleBadge';

export function StylingDemo() {
  return (
    <>
      <div className="row">
        {roles.map((r) => (
          <RoleBadge key={r} role={r} />
        ))}
      </div>
      <p>
        <span className="badge">Not styled: the badge styles stayed inside RoleBadge</span>
      </p>
    </>
  );
}
