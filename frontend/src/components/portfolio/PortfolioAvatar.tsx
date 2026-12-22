import { initials } from '../../lib/portfolio';
import type { PortfolioData } from '../../types/portfolio';
import { ImageWithFallback } from '../figma/ImageWithFallback';

/** Photo du profil, ou ses initiales quand aucune photo n'est fournie. */
export function PortfolioAvatar({ data, className = '' }: { data: PortfolioData; className?: string }) {
  const { avatar, name } = data.personalInfo;
  if (avatar) {
    return <ImageWithFallback src={avatar} alt={name} className={`w-full h-full object-cover ${className}`} />;
  }
  return (
    <div
      aria-hidden="true"
      className={`w-full h-full flex items-center justify-center text-4xl font-bold ${className}`}
    >
      {initials(name)}
    </div>
  );
}
