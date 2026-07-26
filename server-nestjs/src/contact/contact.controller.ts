import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Controller('contacts')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get(':id')
  getContact(@Param('id', ParseIntPipe) id: number) {
    return this.contactService.getContact(id);
  }

  @Post(':counterpartyId')
  createContact(
    @Param('counterpartyId', ParseIntPipe) counterpartyId: number,
    @Body() createContactDto: CreateContactDto,
  ) {
    return this.contactService.createContact(counterpartyId, createContactDto);
  }
}
