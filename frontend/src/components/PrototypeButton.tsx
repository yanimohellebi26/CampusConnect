import type { ComponentProps } from 'react';
import { Button } from './ui/button';

/** Action montrée dans la maquette mais pas encore réalisée : bouton désactivé qui le dit. */
export function PrototypeButton({ children, ...props }: Omit<ComponentProps<typeof Button>, 'asChild' | 'disabled'>) {
  return (
    <Button {...props} disabled>
      {children}
      <span className="text-xs">(prototype)</span>
    </Button>
  );
}
