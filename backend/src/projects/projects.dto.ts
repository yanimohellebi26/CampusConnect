import { PartialType } from '@nestjs/mapped-types';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsIn,
  IsInt,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { Text } from '../validation';

export const CATEGORIES = ['Web', 'Mobile', 'IA', 'Jeux', 'Systèmes'] as const;

export class CreateProjectDto {
  @Text('Titre', 3, 80)
  title: string;

  @Text('Description', 10, 2000)
  description: string;

  @IsIn(CATEGORIES, { message: 'Catégorie inconnue.' })
  category: (typeof CATEGORIES)[number];

  @IsArray({ message: 'Technologies : liste attendue.' })
  @ArrayMaxSize(10, { message: 'Technologies : 10 au plus.' })
  @ArrayUnique({ message: 'Technologies : un nom est répété.' })
  @IsString({ each: true, message: 'Technologies : textes attendus.' })
  @Length(1, 30, {
    each: true,
    message: 'Technologies : 30 caractères au plus chacune.',
  })
  technologies: string[];

  @IsInt({ message: 'Places : nombre entier attendu.' })
  @Min(0, { message: 'Places : entre 0 et 8.' })
  @Max(8, { message: 'Places : entre 0 et 8.' })
  openPlaces: number;
}

export class UpdateProjectDto extends PartialType(CreateProjectDto) {
  @IsIn([true, false, undefined], { message: 'Terminé : oui ou non.' })
  done?: boolean;
}

export class ApplyDto {
  @Text('Message', 10, 500)
  message: string;
}

export class DecideDto {
  @IsIn(['ACCEPTED', 'REJECTED'], { message: 'Décision inconnue.' })
  status: 'ACCEPTED' | 'REJECTED';
}
