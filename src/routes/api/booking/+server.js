import { Resend } from 'resend';
import { env } from '$env/dynamic/private';

const CHAMBERS_EMAIL = 'simmodev32@gmail.com';
const FROM_EMAIL = 'onboarding@resend.dev';

// time slots 8AM - 4PM, 45 min intervals
 const SLOTS = [
  '8:00 AM', '8:45 AM', '9:30 AM', '10:15 AM',
  '11:00 AM', '11:45 AM', '12:30 PM', '1:15 PM',
  '2:00 PM', '2:45 PM', '3:30 PM'
];

export async function POST({ request }) {
  const resend = new Resend(env.RESEND_API_KEY);
  
  console.log('KEY:', env.RESEND_API_KEY?.slice(0, 8));

  try {
    const { name, email, phone, matter, date, time } = await request.json();

    // validation
    if (!name || !email || !phone || !matter || !date || !time) {
      return new Response(JSON.stringify({ error: 'All fields are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: 'Invalid email address.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // format date nicely
    const dateObj = new Date(date + 'T00:00:00');
    const formattedDate = dateObj.toLocaleDateString('en-TT', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // send confirmation to client
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Your Consultation is Confirmed — Victorem Law Chambers',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
          </head>
          <body style="margin:0;padding:0;background:#f5f0e8;font-family:'Georgia',serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f0e8;padding:40px 0;">
              <tr>
                <td align="center">
                  <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;max-width:600px;width:100%;">

                    <!-- HEADER -->
                    <tr>
                      <td style="background:#111111;padding:32px 40px;text-align:center;">
                        <p style="margin:0;font-family:Georgia,serif;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:#C9A84C;">Victorem Law Chambers</p>
                        <h1 style="margin:8px 0 0;font-family:Georgia,serif;font-size:22px;font-weight:400;color:#F0EBE1;letter-spacing:1px;">Consultation Confirmed</h1>
                      </td>
                    </tr>

                    <!-- GOLD LINE -->
                    <tr>
                      <td style="height:3px;background:#C9A84C;"></td>
                    </tr>

                    <!-- BODY -->
                    <tr>
                      <td style="padding:40px;">
                        <p style="margin:0 0 24px;font-family:Georgia,serif;font-size:16px;line-height:1.7;color:#1A1A1A;">
                          Dear ${name},
                        </p>
                        <p style="margin:0 0 32px;font-size:14px;line-height:1.8;color:#555;font-family:Arial,sans-serif;">
                          Thank you for reaching out to Victorem Law Chambers. Your consultation has been received and is confirmed for the details below. A member of our team will be in contact with you shortly to finalise the arrangement.
                        </p>

                        <!-- BOOKING DETAILS BOX -->
                        <table width="100%" cellpadding="0" cellspacing="0" style="background:#F0EBE1;border-left:3px solid #C9A84C;margin-bottom:32px;">
                          <tr>
                            <td style="padding:24px 28px;">
                              <p style="margin:0 0 6px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#C9A84C;font-family:Arial,sans-serif;">Booking Details</p>
                              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;">
                                <tr>
                                  <td style="padding:6px 0;font-size:12px;color:#888;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;width:120px;">Date</td>
                                  <td style="padding:6px 0;font-size:14px;color:#1A1A1A;font-family:Georgia,serif;font-weight:bold;">${formattedDate}</td>
                                </tr>
                                <tr>
                                  <td style="padding:6px 0;font-size:12px;color:#888;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;">Time</td>
                                  <td style="padding:6px 0;font-size:14px;color:#1A1A1A;font-family:Georgia,serif;font-weight:bold;">${time} (AST)</td>
                                </tr>
                                <tr>
                                  <td style="padding:6px 0;font-size:12px;color:#888;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;">Matter</td>
                                  <td style="padding:6px 0;font-size:14px;color:#1A1A1A;font-family:Georgia,serif;font-weight:bold;">${matter}</td>
                                </tr>
                                <tr>
                                  <td style="padding:6px 0;font-size:12px;color:#888;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;">Duration</td>
                                  <td style="padding:6px 0;font-size:14px;color:#1A1A1A;font-family:Georgia,serif;font-weight:bold;">45 Minutes</td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>

                        <p style="margin:0 0 16px;font-size:13px;line-height:1.8;color:#666;font-family:Arial,sans-serif;">
                          <strong style="color:#1A1A1A;">Our offices:</strong><br/>
                          No. 8 Kitchener Street, Woodbrook, POS<br/>
                          No. 3 Brierley Street, Sangre Grande<br/>
                          No. 2 Cemetery Street, Tunapuna
                        </p>

                        <p style="margin:0 0 8px;font-size:13px;line-height:1.8;color:#666;font-family:Arial,sans-serif;">
                          <strong style="color:#1A1A1A;">Contact:</strong><br/>
                          (868) 276-5329 / 377-5297<br/>
                          legalsupport@vlctt.com
                        </p>
                      </td>
                    </tr>

                    <!-- FOOTER -->
                    <tr>
                      <td style="background:#111111;padding:24px 40px;text-align:center;">
                        <p style="margin:0;font-size:11px;color:rgba(240,235,225,0.4);font-family:Arial,sans-serif;letter-spacing:1px;">
                          © ${new Date().getFullYear()} Victorem Law Chambers · Justice. Integrity. Victory.
                        </p>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `
    });

    // send notification to chambers
    await resend.emails.send({
      from: FROM_EMAIL,
      to: CHAMBERS_EMAIL,
      subject: `New Consultation Booking — ${name} · ${formattedDate} at ${time}`,
      html: `
        <!DOCTYPE html>
        <html>
          <body style="margin:0;padding:0;background:#f5f0e8;font-family:Arial,sans-serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f0e8;padding:40px 0;">
              <tr>
                <td align="center">
                  <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;max-width:600px;width:100%;">

                    <tr>
                      <td style="background:#111111;padding:28px 40px;">
                        <p style="margin:0;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#C9A84C;">New Booking</p>
                        <h1 style="margin:6px 0 0;font-family:Georgia,serif;font-size:20px;font-weight:400;color:#F0EBE1;">Consultation Request</h1>
                      </td>
                    </tr>

                    <tr>
                      <td style="height:3px;background:#C9A84C;"></td>
                    </tr>

                    <tr>
                      <td style="padding:32px 40px;">
                        <table width="100%" cellpadding="0" cellspacing="0" style="background:#F0EBE1;border-left:3px solid #C9A84C;">
                          <tr>
                            <td style="padding:24px 28px;">
                              <p style="margin:0 0 16px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#C9A84C;">Client Details</p>
                              <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                  <td style="padding:5px 0;font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;width:100px;">Name</td>
                                  <td style="padding:5px 0;font-size:14px;color:#1A1A1A;font-family:Georgia,serif;"><strong>${name}</strong></td>
                                </tr>
                                <tr>
                                  <td style="padding:5px 0;font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Email</td>
                                  <td style="padding:5px 0;font-size:14px;color:#1A1A1A;"><a href="mailto:${email}" style="color:#C9A84C;">${email}</a></td>
                                </tr>
                                <tr>
                                  <td style="padding:5px 0;font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Phone</td>
                                  <td style="padding:5px 0;font-size:14px;color:#1A1A1A;"><a href="tel:${phone}" style="color:#C9A84C;">${phone}</a></td>
                                </tr>
                                <tr>
                                  <td style="padding:5px 0;font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Matter</td>
                                  <td style="padding:5px 0;font-size:14px;color:#1A1A1A;">${matter}</td>
                                </tr>
                                <tr>
                                  <td style="padding:5px 0;font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Date</td>
                                  <td style="padding:5px 0;font-size:14px;color:#1A1A1A;font-family:Georgia,serif;"><strong>${formattedDate}</strong></td>
                                </tr>
                                <tr>
                                  <td style="padding:5px 0;font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;">Time</td>
                                  <td style="padding:5px 0;font-size:14px;color:#1A1A1A;font-family:Georgia,serif;"><strong>${time} (AST)</strong></td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>

                    <tr>
                      <td style="background:#111111;padding:20px 40px;text-align:center;">
                        <p style="margin:0;font-size:11px;color:rgba(240,235,225,0.4);letter-spacing:1px;">
                          Victorem Law Chambers · Internal Notification
                        </p>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    console.error('Booking error:', err);
    return new Response(JSON.stringify({ error: 'Something went wrong. Please try again.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}