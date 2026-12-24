import { initials } from '../lib/portfolio';

/** Les personnes sont inventées : leurs initiales, pas de visage. */
export function Avatar({ person, size = 40 }: { person: { id: string; name: string }; size?: number }) {
  return (
    <span className="avatar" aria-hidden="true" style={{ width: size, height: size, fontSize: Math.max(11, size * 0.36) }}>
      {initials(person.name)}
    </span>
  );
}
