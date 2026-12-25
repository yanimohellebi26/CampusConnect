import { IsOptional, IsString, MaxLength } from 'class-validator';

export const PAGE_SIZE = 100;

/** `?after=<identifiant>` : la page qui suit cet élément. */
export class PageDto {
  @IsOptional()
  @IsString({ message: 'Page : identifiant attendu.' })
  @MaxLength(40, { message: 'Page : identifiant attendu.' })
  after?: string;
}

/** Arguments Prisma de la page demandée. */
export const pageArgs = ({ after }: PageDto) => ({
  take: PAGE_SIZE,
  ...(after && { cursor: { id: after }, skip: 1 }),
});
