import { Github, Globe, Linkedin, Mail, type LucideIcon } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

/** Adresse saisie → URL http(s), ou undefined si elle est vide ou d'un autre protocole (javascript:, data:…). */
export function webUrl(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(trimmed)) return undefined;
  return `https://${trimmed}`;
}

/** Accepte un pseudo (« alice ») ou l'adresse complète du profil. */
function accountUrl(value: string, base: string): string | undefined {
  const trimmed = value.trim().replace(/^@/, '');
  if (!trimmed) return undefined;
  return /[/:]/.test(trimmed) ? webUrl(trimmed) : `${base}${encodeURIComponent(trimmed)}`;
}

export function mailUrl(data: PortfolioData): string | undefined {
  const email = data.personalInfo.email.trim();
  return email ? `mailto:${email}` : undefined;
}

export interface ContactLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Liens de contact renseignés, dans l'ordre d'affichage. */
export function contactLinks(data: PortfolioData): ContactLink[] {
  const { github, linkedin, website } = data.personalInfo;
  const candidates = [
    { label: 'GitHub', href: accountUrl(github, 'https://github.com/'), icon: Github },
    { label: 'LinkedIn', href: accountUrl(linkedin, 'https://www.linkedin.com/in/'), icon: Linkedin },
    { label: 'Site web', href: webUrl(website), icon: Globe },
    { label: 'Email', href: mailUrl(data), icon: Mail },
  ];
  return candidates.filter((link): link is ContactLink => Boolean(link.href));
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
