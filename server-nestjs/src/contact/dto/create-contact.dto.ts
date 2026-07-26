import { IsEnum, IsString } from 'class-validator';
import { ContactType } from '../contact.types';

export class CreateContactDto {
  @IsEnum(ContactType)
  type: ContactType;

  @IsString()
  value: string;
}
