import { IsEmail, IsString, Length } from 'class-validator';

export class CreateStoreDto {
  @IsString()
  @Length(3, 100)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @Length(5, 400)
  address!: string;

  @IsString()
  ownerId!: string;
}