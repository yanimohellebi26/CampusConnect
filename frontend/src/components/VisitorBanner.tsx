/**
 * Bandeau du mode visiteur, en haut des pages de l'application.
 */

import { useNavigate } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function VisitorBanner() {
  const navigate = useNavigate();
  const { isVisitor, logout } = useAuth();

  if (!isVisitor) {
    return null;
  }

  const leave = async (to: string) => {
    await logout();
    navigate(to);
  };

  return (
    <div
      role="status"
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-b border-primary/20 bg-primary/10 px-6 py-2 text-sm"
    >
      <span className="flex items-center gap-2">
        <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
        Mode visiteur : vous parcourez le compte de démonstration d'une étudiante. Rien n'est enregistré.
      </span>
      <span className="flex items-center gap-3">
        <button onClick={() => leave('/login')} className="font-medium text-primary hover:underline">
          Créer un compte
        </button>
        <button onClick={() => leave('/')} className="text-muted-foreground hover:underline">
          Quitter
        </button>
      </span>
    </div>
  );
}
