import { applyDecorators } from '@nestjs/common';
import { Transform, type TransformFnParams } from 'class-transformer';
import { IsString, Length } from 'class-validator';

/** Texte sans espaces autour, de longueur bornée, avec un message d'erreur lisible. */
export function Text(label: string, min: number, max: number) {
  return applyDecorators(
    Transform(({ value }: TransformFnParams): unknown =>
      typeof value === 'string' ? value.trim() : value,
    ),
    IsString({ message: `${label} : texte attendu.` }),
    Length(min, max, {
      message:
        min > 0
          ? `${label} : entre ${min} et ${max} caractères.`
          : `${label} : ${max} caractères au plus.`,
    }),
  );
}
