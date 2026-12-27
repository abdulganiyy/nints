
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { EMAIL_QUEUE, EmailJobs } from './email.constants';
import { EmailService } from './email.interface';

@Processor(EMAIL_QUEUE)
export class EmailWorker extends WorkerHost {
  constructor(private readonly emailService: EmailService) {
    super();
  }

  async process(job: Job) {
    switch (job.name) {
      case EmailJobs.VERIFY_EMAIL:
        return this.emailService.sendEmail({
          to: job.data.email,
          subject: 'Verify Your Email',
          template: 'verify-email',
          context: {
            appName: 'NintPay',
            name: job.data.fullname,
            verificationUrl: `${process.env.FRONTEND_URL}/verify-email?token=${job.data.token}&email=${job.data.email}`,
            otp: job.data.token,
            expiryMinutes: '10',
            supportEmail: 'info@nintpay.com',
            year: new Date().getFullYear(),
            isMobile: job.data.platform == 'mobile',
          },
        });

      case EmailJobs.CONTACT_FORM:
        return this.emailService.sendEmail({
          to: 'info@nintpay.com',
          replyTo: job.data.email,
          subject: `Contact Form: ${job.data.category} - ${job.data.subject}`,
          template: 'contact-form',
          context: {
            appName: 'NintPay',
            fullName: job.data.fullName,
            email: job.data.email,
            phoneNumber: job.data.phoneNumber || 'Not provided',
            category: job.data.category,
            transactionReference:
              job.data.transactionReference || 'Not provided',
            subject: job.data.subject,
            message: job.data.message,
            year: new Date().getFullYear(),
          },
        });
    }
  }
}
