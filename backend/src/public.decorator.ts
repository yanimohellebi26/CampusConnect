import { SetMetadata } from '@nestjs/common';

export const PUBLIC_KEY = 'public';

/** Route accessible sans session. Toutes les autres exigent d'être connecté. */
export const Public = () => SetMetadata(PUBLIC_KEY, true);
