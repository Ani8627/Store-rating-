import { IsInt, Max, Min, IsString } from 'class-validator';

export class CreateRatingDto {
  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number;

  @IsString()
  userId!: string;

  @IsString()
  storeId!: string;
}