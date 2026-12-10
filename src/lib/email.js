import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function sendStudentConfirmationEmail(payload) {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || '587');
  const from =
    process.env.SMTP_FROM?.trim() || 'VelloreMedia Projects & Internships <velloremedia.official@gmail.com>';

  if (!host || !user || !pass) {
    return { sent: false, reason: 'SMTP not configured' };
  }

  const priceLabel = payload.teamType === 'group' ? 'Starting ₹5,999 (Group Batch)' : 'Starting ₹2,999 (Individual)';

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="background:#1e3a8a;padding:24px 28px;color:#ffffff;">
              <p style="margin:0;font-size:12px;text-transform:uppercase;letter-spacing:1px;">VelloreMedia Projects &amp; Internships</p>
              <h1 style="margin:8px 0 0;font-size:20px;">Your Project Abstract &amp; Internship Request Is Confirmed</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <p style="margin:0 0 12px;font-size:15px;">Hi <strong>${escapeHtml(payload.name)}</strong>,</p>
              <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#334155;">
                Thank you for registering with <strong>VelloreMedia Projects</strong>.
                Our technical mentor will share your requested abstract/demo details and <strong>our team will contact you within 30 minutes</strong> on <strong>${escapeHtml(payload.phone)}</strong>.
              </p>
              <div style="margin:18px 0;padding:16px;border-radius:12px;background:#eff6ff;border:2px dashed #1d4ed8;text-align:center;">
                <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;color:#1e3a8a;font-weight:bold;">Reference / Offer Code</p>
                <p style="margin:0;font-size:24px;font-weight:bold;letter-spacing:1.5px;color:#0f172a;">${escapeHtml(payload.bookingCode)}</p>
              </div>
              <div style="padding:14px 18px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;font-size:13px;line-height:1.7;">
                <p style="margin:0;"><strong>Project:</strong> ${escapeHtml(payload.projectTitle)} (${escapeHtml(payload.category)})</p>
                <p style="margin:0;"><strong>Plan:</strong> ${escapeHtml(priceLabel)}</p>
                <p style="margin:0;"><strong>College:</strong> ${escapeHtml(payload.collegeName)} — ${escapeHtml(payload.department)}</p>
                <p style="margin:0;"><strong>Included:</strong> Official Internship Offer Letter (Letterhead), Source Code, Report/PPT &amp; Completion Certificate</p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
              projects.velloremedia.in · Vellore &amp; Tamil Nadu
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to: payload.email,
      subject: `Project Abstract & Internship Confirmation (${payload.bookingCode}) — VelloreMedia`,
      html,
    });

    const adminNotify = process.env.ADMIN_NOTIFY_EMAIL?.trim();
    if (adminNotify) {
      await transporter.sendMail({
        from,
        to: adminNotify,
        subject: `[Student Project Lead] ${payload.name} (${payload.collegeName}) — ${payload.projectTitle}`,
        html: `<p><strong>Student:</strong> ${escapeHtml(payload.name)} (${escapeHtml(payload.phone)} / ${escapeHtml(payload.email)})</p>
               <p><strong>College:</strong> ${escapeHtml(payload.collegeName)} · ${escapeHtml(payload.department)} (${escapeHtml(payload.city)})</p>
               <p><strong>Project:</strong> ${escapeHtml(payload.projectTitle)} (${escapeHtml(payload.teamType)})</p>
               <p><strong>Code:</strong> ${escapeHtml(payload.bookingCode)}</p>`,
      });
    }

    return { sent: true };
  } catch (err) {
    return { sent: false, reason: err instanceof Error ? err.message : 'SMTP error' };
  }
}
