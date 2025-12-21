// Email reminder cron job for spaced repetition reviews
// Runs daily to send reminder emails to users with due flashcards

import { storage } from './storage';
import { emailService } from './emailService';
import { getFigureName } from '@shared/figures';

const REMINDER_INTERVAL_MS = 24 * 60 * 60 * 1000; // 24 hours

async function sendDueReminders() {
  console.log('[Reminder Cron] Checking for users with due flashcards...');
  
  try {
    const usersWithDue = await storage.getUsersWithDueReminders();
    
    if (usersWithDue.length === 0) {
      console.log('[Reminder Cron] No users with due flashcards and reminders enabled');
      return;
    }
    
    console.log(`[Reminder Cron] Found ${usersWithDue.length} users with due flashcards`);
    
    for (const user of usersWithDue) {
      try {
        // Convert figure IDs to names
        const figureNames = user.figureIds
          .map(id => getFigureName(id))
          .filter((name): name is string => name !== undefined);
        
        const sent = await emailService.sendReminderEmail({
          to: user.email,
          firstName: user.firstName || undefined,
          dueCount: user.dueCount,
          figureNames,
          userId: user.userId,
        });
        
        // Mark reminder as sent to prevent duplicate emails
        if (sent) {
          await storage.markReminderSent(user.userId);
        }
      } catch (error) {
        console.error(`[Reminder Cron] Failed to send email to ${user.email}:`, error);
      }
    }
    
    console.log('[Reminder Cron] Finished sending reminder emails');
  } catch (error) {
    console.error('[Reminder Cron] Error in reminder cron:', error);
  }
}

export function startReminderCron() {
  console.log('[Reminder Cron] Starting daily reminder cron job...');
  
  // Run immediately on startup (after a 30s delay to let things initialize)
  setTimeout(sendDueReminders, 30000);
  
  // Then run every 24 hours
  setInterval(sendDueReminders, REMINDER_INTERVAL_MS);
}
