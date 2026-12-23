import { Type } from 'class-transformer';
import { IsDate, IsIn, IsInt, Max, Min } from 'class-validator';
import { Text } from '../validation';

export const EVENT_CATEGORIES = [
  'Hackathon',
  'Atelier',
  'Conférence',
  'Rencontre',
] as const;

export class CreateEventDto {
  @Text('Titre', 3, 80)
  title: string;

  @Text('Description', 10, 2000)
  description: string;

  @IsIn(EVENT_CATEGORIES, { message: 'Catégorie inconnue.' })
  category: (typeof EVENT_CATEGORIES)[number];

  @Text('Lieu', 2, 80)
  location: string;

  @Type(() => Date)
  @IsDate({ message: 'Début : date attendue.' })
  startsAt: Date;

  @Type(() => Date)
  @IsDate({ message: 'Fin : date attendue.' })
  endsAt: Date;

  @IsInt({ message: 'Places : nombre entier attendu.' })
  @Min(1, { message: 'Places : entre 1 et 500.' })
  @Max(500, { message: 'Places : entre 1 et 500.' })
  capacity: number;
}
