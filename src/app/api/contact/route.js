import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { supabase } from '@/lib/supabase';

const DAILY_LIMIT = 3;
const RECIPIENT = 'chrissscruz@gmail.com';

function getIP(request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') || '0.0.0.0';
}

export async function POST(request) {
  // Keep email and storage credentials server-side. Fail closed if rate limiting
  // is unavailable; the client offers a direct email fallback.
  if (!process.env.RESEND_API_KEY || !supabase) {
    return NextResponse.json({ error: 'Contact form not configured' }, { status: 503 });
  }

  let body;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }

  const { name, email, message } = body || {};
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
  }
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();
  if (!cleanName || cleanName.length > 120 || /[\r\n]/.test(cleanName) ||
      !cleanEmail || cleanEmail.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(cleanEmail) ||
      !cleanMessage || cleanMessage.length > 4000) {
    return NextResponse.json({ error: 'Invalid contact details' }, { status: 400 });
  }

  try {
    const ip = getIP(request);
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    const { count, error: countError } = await supabase.from('inquiries')
      .select('*', { count: 'exact', head: true }).eq('ip', ip).gte('created_at', dayStart.toISOString());
    if (countError || count === null) {
      return NextResponse.json({ error: 'Contact form temporarily unavailable' }, { status: 503 });
    }
    if (count >= DAILY_LIMIT) {
      return NextResponse.json({ error: 'Daily message limit reached' }, { status: 429 });
    }
    const { error: dbError } = await supabase.from('inquiries').insert([
      { name: cleanName, email: cleanEmail, message: cleanMessage, ip }
    ]);
    if (dbError) {
      return NextResponse.json({ error: 'Contact form temporarily unavailable' }, { status: 503 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error: emailError } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <support@sarang-space.site>',
      to: RECIPIENT,
      replyTo: cleanEmail,
      subject: 'Portfolio message from ' + cleanName,
      text: 'From: ' + cleanName + '\nEmail: ' + cleanEmail + '\n\n' + cleanMessage,
    });
    if (emailError) {
      console.error('Contact email delivery failed:', emailError.name);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact request failed:', err?.name);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
