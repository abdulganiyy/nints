import { Injectable } from '@nestjs/common';
import { EmailQueue } from '../email/email.queue';
import { ContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(private readonly emailQueue: EmailQueue) {}

  async submitContact(dto: ContactDto) {
    await this.emailQueue.contactForm({
      fullName: dto.fullName.trim(),
      email: dto.email.trim().toLowerCase(),
      phoneNumber: dto.phoneNumber?.trim(),
      category: dto.category,
      transactionReference: dto.transactionReference?.trim(),
      subject: dto.subject.trim(),
      message: dto.message.trim(),
    });

    return {
      message: 'Your enquiry has been submitted successfully.',
    };
  }
}