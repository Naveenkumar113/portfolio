/**
 * ==============================================================================
 * NAVEENKUMAR S. - PORTFOLIO INQUIRY DISPATCH & SPAM RESCUE PIPELINE
 * ==============================================================================
 * Deliverable 2: Google Apps Script (Inbox Placement, Labeling & Spam Rescue)
 *
 * Capabilities:
 *  1. doPost(e): Webhook receiving submissions from React frontend. Formats
 *     executive HTML table and delivers directly to Gmail inbox with Reply-To set.
 *  2. rescuePortfolioLeadsFromSpam(): Automated scanner that checks in:spam,
 *     rescues inquiry threads to Inbox, marks Important/Unread, and labels them.
 *  3. setupSpamRescueTrigger(): One-click trigger installer (runs every 10 mins).
 * ==============================================================================
 */

// TARGET INBOX CONFIGURATION
const CONFIG = {
  HR_INBOX: 'naveenkumarstalin1@gmail.com',
  FREELANCE_INBOX: 'naveenkumars.work@gmail.com',
  SENDER_DISPLAY_NAME: 'Naveenkumar Portfolio Dispatch',
  LABEL_HR: 'Portfolio/HR',
  LABEL_FREELANCE: 'Portfolio/Freelance',
};

/**
 * Handles incoming POST requests from the portfolio frontend
 */
function doPost(e) {
  try {
    let data;

    // Parse payload (supports JSON or Form-encoded)
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (jsonErr) {
        data = e.parameter;
      }
    } else if (e.parameter) {
      data = e.parameter;
    } else {
      throw new Error('No post data or parameters received.');
    }

    const mode = (data.mode || 'HR').toUpperCase();
    const senderName = (data.senderName || data.name || 'Anonymous Recruiter/Client').trim();
    const senderEmail = (data.senderEmail || data.email || '').trim();
    const phoneOrCompany = (data.phoneOrCompany || data.company || 'N/A').trim();
    const rawSubject = (data.subject || '').trim();
    const message = (data.message || 'No message content provided.').trim();
    const timestamp = data.timestamp || new Date().toISOString();

    // Strict Target Routing (Zero Cross-Contamination)
    let targetInbox = CONFIG.HR_INBOX;
    let labelName = CONFIG.LABEL_HR;
    let emailSubject = `[HR INQUIRY] ${senderName} - Software Developer Role`;

    if (mode === 'FREELANCE' || data.targetInbox === CONFIG.FREELANCE_INBOX) {
      targetInbox = CONFIG.FREELANCE_INBOX;
      labelName = CONFIG.LABEL_FREELANCE;
      emailSubject = rawSubject || `[FREELANCE LEAD] ${senderName} - Full-Stack Project`;
    } else {
      emailSubject = rawSubject || `[HR INQUIRY] ${senderName} - Full-Stack Developer Opportunity`;
    }

    // Compose HTML Executive Template
    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; background-color: #000000; color: #FFFFFF; border: 1px solid #27272A; border-radius: 14px; overflow: hidden; padding: 0;">
        <!-- Header Banner -->
        <div style="background: linear-gradient(135deg, #18181B 0%, #09090B 100%); padding: 24px 30px; border-bottom: 2px solid #f6570a;">
          <div style="font-size: 11px; font-weight: 700; color: #f6570a; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px;">
            ${mode === 'FREELANCE' ? '💼 New Freelance / Business Opportunity' : '👔 New Full-Stack Developer Role Inquiry'}
          </div>
          <h2 style="margin: 0; font-size: 22px; color: #FFFFFF; font-weight: 800; letter-spacing: -0.5px;">
            ${senderName}
          </h2>
          <div style="font-size: 13px; color: #A1A1AA; margin-top: 4px;">
            Routed to: <strong style="color: #FFFFFF;">${targetInbox}</strong>
          </div>
        </div>

        <!-- Body Table -->
        <div style="padding: 24px 30px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 22px;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #71717A; font-size: 12px; font-weight: 600; text-transform: uppercase; width: 140px;">Sender Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #FFFFFF; font-size: 14px; font-weight: 600;">${senderName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #71717A; font-size: 12px; font-weight: 600; text-transform: uppercase;">Direct Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #f6570a; font-size: 14px; font-family: monospace;">
                <a href="mailto:${senderEmail}" style="color: #f6570a; text-decoration: none;">${senderEmail || 'Not Provided'}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #71717A; font-size: 12px; font-weight: 600; text-transform: uppercase;">Company / Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #E4E4E7; font-size: 14px;">${phoneOrCompany}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #71717A; font-size: 12px; font-weight: 600; text-transform: uppercase;">Submission Time</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #1F1F23; color: #A1A1AA; font-size: 12px; font-family: monospace;">${timestamp}</td>
            </tr>
          </table>

          <!-- Message Box -->
          <div style="background-color: #0A0A0A; border: 1px solid #27272A; border-left: 3px solid #f6570a; border-radius: 8px; padding: 18px; margin-bottom: 24px;">
            <div style="font-size: 11px; font-weight: 700; color: #A1A1AA; text-transform: uppercase; margin-bottom: 8px;">
              Inquiry / Project Scope
            </div>
            <div style="color: #F4F4F5; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">
              ${message}
            </div>
          </div>

          <!-- Quick Action Buttons -->
          <div style="text-align: center; padding-top: 8px;">
            <a href="mailto:${senderEmail}?subject=${encodeURIComponent('Re: ' + emailSubject)}" style="display: inline-block; background-color: #f6570a; color: #FFFFFF; padding: 12px 24px; border-radius: 8px; font-size: 13px; font-weight: 700; text-decoration: none; margin-right: 10px;">
              Direct Reply to Sender
            </a>
          </div>
        </div>

        <!-- Footer -->
        <div style="background-color: #09090B; padding: 14px 30px; border-top: 1px solid #1F1F23; text-align: center; font-size: 11px; color: #71717A;">
          Naveenkumar S. Portfolio Direct Dispatch • Built with Google Apps Script
        </div>
      </div>
    `;

    // Plaintext fallback
    const plainText = `
${emailSubject}
---------------------------------------------
From: ${senderName} <${senderEmail}>
Company/Phone: ${phoneOrCompany}
Mode: ${mode}
Time: ${timestamp}

Message:
${message}

---------------------------------------------
Reply directly to: ${senderEmail}
    `;

    // Dispatch via GmailApp / MailApp with Reply-To header
    const mailOptions = {
      name: CONFIG.SENDER_DISPLAY_NAME,
      htmlBody: htmlBody,
      replyTo: senderEmail || undefined,
    };

    MailApp.sendEmail(targetInbox, emailSubject, plainText, mailOptions);

    // Apply Label if label exists
    try {
      applyLabelToLatestInquiry(emailSubject, labelName);
    } catch (lblErr) {
      Logger.log('Label application note: ' + lblErr.message);
    }

    // Return CORS-enabled JSON response
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Inquiry delivered to inbox successfully',
        recipient: targetInbox,
        timestamp: new Date().toISOString(),
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('Error in doPost: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString(),
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handles GET requests for health check
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'active',
      service: 'Naveenkumar S. Portfolio Inquiry Webhook',
      timestamp: new Date().toISOString(),
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Helper to ensure a label exists and apply it to the dispatched thread
 */
function applyLabelToLatestInquiry(subject, labelName) {
  let label = GmailApp.getUserLabelByName(labelName);
  if (!label) {
    label = GmailApp.createLabel(labelName);
  }
  const threads = GmailApp.search('subject:"' + subject + '"', 0, 1);
  if (threads && threads.length > 0) {
    threads[0].addLabel(label);
    threads[0].markImportant();
  }
}

/**
 * ==============================================================================
 * SPAM RESCUE ENGINE: rescuePortfolioLeadsFromSpam()
 * ==============================================================================
 * Automatically runs on a schedule (e.g. every 10 minutes) or can be executed
 * manually. Scans Gmail 'in:spam' for portfolio inquiries, moves them immediately
 * to the Inbox, marks them as unread and important, and applies organizational labels.
 */
function rescuePortfolioLeadsFromSpam() {
  Logger.log('=== STARTING PORTFOLIO SPAM RESCUE SCAN ===');

  const searchQueries = [
    'in:spam ("[HR INQUIRY]" OR "[FREELANCE LEAD]" OR "Portfolio Dispatch")',
    'in:spam (to:naveenkumarstalin1@gmail.com "[HR INQUIRY]")',
    'in:spam (to:naveenkumars.work@gmail.com "[FREELANCE LEAD]")',
  ];

  let rescuedCount = 0;

  searchQueries.forEach(query => {
    const spamThreads = GmailApp.search(query, 0, 30);
    Logger.log(`Scanning query "${query}": Found ${spamThreads.length} potential spam threads.`);

    spamThreads.forEach(thread => {
      try {
        const firstMsg = thread.getMessages()[0];
        const subject = firstMsg.getSubject();
        const from = firstMsg.getFrom();

        Logger.log(`Rescuing thread: "${subject}" from ${from}`);

        // 1. Move thread from Spam to Inbox
        thread.moveToInbox();

        // 2. Mark as Unread so it triggers an active notification
        thread.markUnread();

        // 3. Flag as Important
        thread.markImportant();

        // 4. Apply designated label
        let labelName = CONFIG.LABEL_HR;
        if (subject.indexOf('FREELANCE') !== -1) {
          labelName = CONFIG.LABEL_FREELANCE;
        }

        let label = GmailApp.getUserLabelByName(labelName);
        if (!label) {
          label = GmailApp.createLabel(labelName);
        }
        thread.addLabel(label);

        rescuedCount++;
      } catch (err) {
        Logger.log('Error rescuing thread: ' + err.toString());
      }
    });
  });

  Logger.log(`=== SPAM RESCUE COMPLETE: ${rescuedCount} thread(s) rescued to Inbox ===`);
  return rescuedCount;
}

/**
 * Convenience function: Installs an automated 10-minute trigger for spam rescue
 */
function setupSpamRescueTrigger() {
  // Clear any existing triggers for this function to avoid duplicate runs
  const existingTriggers = ScriptApp.getProjectTriggers();
  existingTriggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === 'rescuePortfolioLeadsFromSpam') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  // Create new time-driven trigger every 10 minutes
  ScriptApp.newTrigger('rescuePortfolioLeadsFromSpam')
    .timeBased()
    .everyMinutes(10)
    .create();

  Logger.log('Successfully installed 10-minute time-driven trigger for rescuePortfolioLeadsFromSpam().');
}
