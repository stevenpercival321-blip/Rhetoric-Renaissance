// Resend email service for spaced repetition reminders
// Uses Replit Resend connector integration

import { Resend } from 'resend';
import crypto from 'crypto';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function getCredentials() {
  // Use RESEND_API_KEY environment variable
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY environment variable is required');
  }
  
  return {
    apiKey,
    fromEmail: 'Wit and Word <noreply@witandword.co.uk>'
  };
}

async function getResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail
  };
}

interface ReminderEmailData {
  to: string;
  firstName?: string;
  dueCount: number;
  figureNames?: string[];
  userId: string;
}

function getUnsubscribeSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error('SESSION_SECRET environment variable is required for secure unsubscribe tokens');
  }
  return secret;
}

function generateUnsubscribeToken(userId: string): string {
  const secret = getUnsubscribeSecret();
  const tokenData = { id: userId, ts: Date.now() };
  const payload = Buffer.from(JSON.stringify(tokenData)).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifyUnsubscribeToken(token: string): { id: string; ts: number } | null {
  try {
    const secret = getUnsubscribeSecret();
    const [payload, signature] = token.split('.');
    if (!payload || !signature) return null;
    
    const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
    if (signature !== expectedSig) return null;
    
    const tokenData = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return tokenData;
  } catch {
    return null;
  }
}

export async function sendReminderEmail({ to, firstName, dueCount, figureNames, userId }: ReminderEmailData): Promise<boolean> {
  try {
    const { client, fromEmail } = await getResendClient();
    
    const name = firstName || 'Scholar';
    const unsubscribeToken = generateUnsubscribeToken(userId);
    const unsubscribeUrl = `https://www.witandword.co.uk/api/unsubscribe/${unsubscribeToken}`;
    
    const figureListHtml = figureNames && figureNames.length > 0
      ? `
        <div style="margin: 20px 0; padding: 15px; background: #fef3c7; border-radius: 6px;">
          <p style="margin: 0 0 10px 0; font-weight: bold; color: #92400e;">Figures awaiting your attention:</p>
          <ul style="margin: 0; padding-left: 20px; color: #78350f;">
            ${figureNames.slice(0, 10).map(name => `<li style="margin: 4px 0;">${name}</li>`).join('')}
            ${figureNames.length > 10 ? `<li style="margin: 4px 0; font-style: italic;">...and ${figureNames.length - 10} more</li>` : ''}
          </ul>
        </div>
      `
      : '';
    
    const { error } = await client.emails.send({
      from: fromEmail || 'Garden of Eloquence <noreply@witandword.co.uk>',
      to: [to],
      subject: `${dueCount} rhetorical figures await your review`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Georgia, serif; line-height: 1.6; color: #1c1917; background-color: #faf5e6; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { text-align: center; border-bottom: 2px solid #78350f; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { color: #78350f; font-size: 28px; margin: 0; }
            .content { background: #fffbeb; border: 1px solid #d4c5a9; border-radius: 8px; padding: 30px; }
            .highlight { font-size: 48px; color: #b45309; text-align: center; font-weight: bold; }
            .cta { display: inline-block; background: #b45309; color: white; padding: 12px 32px; text-decoration: none; border-radius: 6px; margin-top: 20px; }
            .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #78716c; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Garden of Eloquence</h1>
            </div>
            <div class="content">
              <p>Greetings, ${name}!</p>
              <p>Your rhetorical garden requires tending. You have figures due for review:</p>
              <div class="highlight">${dueCount}</div>
              <p style="text-align: center; margin-top: 10px;">figures ready for spaced repetition</p>
              ${figureListHtml}
              <p>Regular review strengthens your mastery of these eloquent devices. Take a few minutes to cultivate your knowledge.</p>
              <p style="text-align: center;">
                <a href="https://www.witandword.co.uk/flashcards" class="cta">Review Now</a>
              </p>
            </div>
            <div class="footer">
              <p style="margin-bottom: 15px;">
                <a href="https://www.facebook.com/witandworduk" style="color: #1877f2; text-decoration: none; font-weight: bold;">
                  Follow us on Facebook
                </a>
                for daily figures and updates
              </p>
              <p>You received this email because you enabled review reminders in the Garden of Eloquence.</p>
              <p><a href="${unsubscribeUrl}">Unsubscribe with one click</a> | <a href="https://www.witandword.co.uk/settings">Manage preferences</a></p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('Error sending reminder email:', error);
      return false;
    }

    console.log(`Reminder email sent to ${to}`);
    return true;
  } catch (error) {
    console.error('Failed to send reminder email:', error);
    return false;
  }
}

interface MagicLinkEmailData {
  to: string;
  token: string;
  baseUrl: string;
}

export async function sendMagicLinkEmail({ to, token, baseUrl }: MagicLinkEmailData): Promise<boolean> {
  try {
    const { client, fromEmail } = await getResendClient();
    
    const loginUrl = `${baseUrl}/api/auth/verify/${token}`;
    
    const { error } = await client.emails.send({
      from: fromEmail || 'Garden of Eloquence <noreply@witandword.co.uk>',
      to: [to],
      subject: 'Your sign-in link for Wit and Word',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Georgia, serif; line-height: 1.6; color: #1c1917; background-color: #faf5e6; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { text-align: center; border-bottom: 2px solid #78350f; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { color: #78350f; font-size: 28px; margin: 0; font-style: italic; }
            .content { background: #fffbeb; border: 1px solid #d4c5a9; border-radius: 8px; padding: 30px; }
            .cta { display: inline-block; background: #78350f; color: white !important; padding: 16px 40px; text-decoration: none; border-radius: 6px; margin: 20px 0; font-size: 18px; font-weight: bold; }
            .cta:hover { background: #92400e; }
            .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #78716c; }
            .link-text { font-size: 12px; color: #78716c; word-break: break-all; margin-top: 15px; }
            .security { background: #fef3c7; border: 1px solid #fcd34d; border-radius: 6px; padding: 12px; margin-top: 20px; font-size: 13px; color: #92400e; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>The Garden of Eloquence</h1>
            </div>
            <div class="content">
              <p>Greetings, Scholar!</p>
              <p>Click the button below to sign in to <strong>Wit and Word</strong> and continue your journey through the Garden of Eloquence.</p>
              <p style="text-align: center;">
                <a href="${loginUrl}" class="cta">Sign In to Wit and Word</a>
              </p>
              <p class="link-text">If the button doesn't work, copy and paste this link into your browser:<br/>${loginUrl}</p>
              <div class="security">
                <strong>Security note:</strong> This link expires in 15 minutes. If you didn't request this email, you can safely ignore it.
              </div>
            </div>
            <div class="footer">
              <p>Wit and Word - The Garden of Eloquence</p>
              <p>Master the rhetorical figures of Tudor England</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('Error sending magic link email:', error);
      return false;
    }

    console.log(`Magic link email sent to ${to}`);
    return true;
  } catch (error) {
    console.error('Failed to send magic link email:', error);
    return false;
  }
}

interface ReportAlertEmailData {
  to: string;
  figureName: string;
  figureId: string;
  totalReports: number;
  dominantIssue: string;
  sampleComments: string[];
}

export async function sendReportAlertEmail({ to, figureName, figureId, totalReports, dominantIssue, sampleComments }: ReportAlertEmailData): Promise<boolean> {
  try {
    const { client, fromEmail } = await getResendClient();
    
    const figureUrl = `https://www.witandword.co.uk/figure/${figureId}`;
    
    const commentsHtml = sampleComments.length > 0
      ? `
        <div style="margin: 20px 0; padding: 15px; background: #fef3c7; border-radius: 6px;">
          <p style="margin: 0 0 10px 0; font-weight: bold; color: #92400e;">Recent user comments:</p>
          <ul style="margin: 0; padding-left: 20px; color: #78350f;">
            ${sampleComments.map(c => `<li style="margin: 4px 0; font-style: italic;">"${escapeHtml(c)}"</li>`).join('')}
          </ul>
        </div>
      `
      : '';

    const { error } = await client.emails.send({
      from: fromEmail || 'Garden of Eloquence <noreply@witandword.co.uk>',
      to: [to],
      subject: `Content Review Needed: ${escapeHtml(figureName)} (${totalReports} reports)`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Georgia, serif; line-height: 1.6; color: #1c1917; background-color: #faf5e6; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { text-align: center; border-bottom: 2px solid #dc2626; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { color: #dc2626; font-size: 24px; margin: 0; }
            .content { background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 30px; }
            .highlight { font-size: 48px; color: #dc2626; text-align: center; font-weight: bold; }
            .figure-name { font-size: 24px; color: #78350f; text-align: center; font-weight: bold; margin: 10px 0; }
            .issue { background: #fee2e2; padding: 12px; border-radius: 6px; text-align: center; margin: 15px 0; }
            .cta { display: inline-block; background: #78350f; color: white; padding: 12px 32px; text-decoration: none; border-radius: 6px; margin-top: 20px; }
            .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #78716c; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Content Review Alert</h1>
            </div>
            <div class="content">
              <p class="highlight">${totalReports}</p>
              <p style="text-align: center; margin: 0; color: #78716c;">reports received</p>
              <p class="figure-name">${escapeHtml(figureName)}</p>
              <div class="issue">
                <strong>Primary concern:</strong> ${escapeHtml(dominantIssue)}
              </div>
              ${commentsHtml}
              <p style="text-align: center;">
                <a href="${figureUrl}" class="cta">Review Figure</a>
              </p>
            </div>
            <div class="footer">
              <p>Wit and Word - Content Quality Monitoring</p>
              <p>This alert was triggered when the figure crossed the ${totalReports}-report threshold.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('Error sending report alert email:', error);
      return false;
    }

    console.log(`Report alert email sent to ${to} for figure: ${figureName}`);
    return true;
  } catch (error) {
    console.error('Failed to send report alert email:', error);
    return false;
  }
}

export const emailService = {
  sendReminderEmail,
  sendMagicLinkEmail,
  sendReportAlertEmail,
};
