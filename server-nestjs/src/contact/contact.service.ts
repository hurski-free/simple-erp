import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Contact } from 'src/db/typeorm/entities/contact.entity';
import { Repository } from 'typeorm';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private contactRepository: Repository<Contact>,
  ) {}

  getContact(id: number) {
    return this.contactRepository.findOne({ where: { id } });
  }

  getCounterpartyContacts(counterpartyId: number) {
    return this.contactRepository.find({
      where: { counterparty: { id: counterpartyId } },
    });
  }

  createContact(counterpartyId: number, createContactDto: CreateContactDto) {
    const newContact = this.contactRepository.create({
      ...createContactDto,
      counterparty: { id: counterpartyId },
    });
    return this.contactRepository.save(newContact);
  }
}
