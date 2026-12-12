export declare const transporter: import("nodemailer").Mail<import("nodemailer").SMTPSentMessageInfo, import("nodemailer").SMTPTransportOptions>;
interface SendEmailOptions {
    to: string;
    subject?: string;
    text?: string;
    html?: string;
}
export declare function sendEmail({ to, subject, text, html, }: SendEmailOptions): Promise<import("nodemailer").SMTPSentMessageInfo>;
export {};
//# sourceMappingURL=nodemailer.d.ts.map