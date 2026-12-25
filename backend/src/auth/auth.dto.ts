import { Transform, type TransformFnParams } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEmail,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  registerDecorator,
} from 'class-validator';
import { Text } from '../validation';

/** bcrypt ignore ce qui dépasse 72 octets : mieux vaut le refuser que le tronquer en silence. */
function MaxBytes(max: number, message: string) {
  return (target: object, propertyName: string) =>
    registerDecorator({
      name: 'maxBytes',
      target: target.constructor,
      propertyName,
      options: { message },
      validator: {
        validate: (value: unknown) =>
          typeof value === 'string' && Buffer.byteLength(value) <= max,
      },
    });
}

const normalizeEmail = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

export class LoginDto {
  @Transform(normalizeEmail)
  @IsEmail({}, { message: "L'adresse e-mail n'est pas valide." })
  @MaxLength(200, { message: "L'adresse e-mail est trop longue." })
  email: string;

  @IsString({ message: 'Le mot de passe est requis.' })
  @Length(1, 200, { message: 'Le mot de passe est requis.' })
  password: string;
}

/** Une adresse et un mot de passe choisi à l'instant. */
class NewPasswordDto {
  @Transform(normalizeEmail)
  @IsEmail({}, { message: "L'adresse e-mail n'est pas valide." })
  @MaxLength(200, { message: "L'adresse e-mail est trop longue." })
  email: string;

  @IsString({ message: 'Le mot de passe est requis.' })
  @Length(10, 72, {
    message: 'Le mot de passe doit contenir entre 10 et 72 caractères.',
  })
  @MaxBytes(72, 'Le mot de passe est trop long.')
  password: string;
}

export class ResetDto extends NewPasswordDto {
  @Text('Code de secours', 1, 60)
  code: string;
}

export class RecoveryCodeDto {
  @IsString({ message: 'Le mot de passe est requis.' })
  @Length(1, 200, { message: 'Le mot de passe est requis.' })
  password: string;
}

export class RegisterDto extends NewPasswordDto {
  @Text('Prénom', 1, 60)
  firstName: string;

  @Text('Nom', 1, 60)
  lastName: string;
}

export class UpdateProfileDto {
  @IsOptional()
  @Text('Prénom', 1, 60)
  firstName?: string;

  @IsOptional()
  @Text('Nom', 1, 60)
  lastName?: string;

  @IsOptional()
  @Text('Formation', 0, 120)
  headline?: string;

  @IsOptional()
  @Text('Présentation', 0, 1000)
  bio?: string;

  @IsOptional()
  @IsArray({ message: 'Compétences : liste attendue.' })
  @ArrayMaxSize(20, { message: 'Compétences : 20 au plus.' })
  @IsString({ each: true, message: 'Compétences : textes attendus.' })
  @Length(1, 40, {
    each: true,
    message: 'Compétences : 40 caractères au plus chacune.',
  })
  skills?: string[];
}
