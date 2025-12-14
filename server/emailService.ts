// Resend email service for spaced repetition reminders
// Uses Replit Resend connector integration

import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {
    apiKey: connectionSettings.settings.api_key, 
    fromEmail: connectionSettings.settings.from_email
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
}

export async function sendReminderEmail({ to, firstName, dueCount, figureNames }: ReminderEmailData): Promise<boolean> {
  try {
    const { client, fromEmail } = await getResendClient();
    
    const name = firstName || 'Scholar';
    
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
                <a href="https://witandword.co.uk/flashcards" class="cta">Review Now</a>
              </p>
            </div>
            <div class="footer">
              <p>You received this email because you enabled review reminders in the Garden of Eloquence.</p>
              <p>To unsubscribe, visit your <a href="https://witandword.co.uk/settings">settings page</a>.</p>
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

export const emailService = {
  sendReminderEmail,
};
