import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const eventMap: Record<string, string> = {
  'invitee.created': 'call_booked',
  'invitee.canceled': 'call_cancelled',
  'invitee_no_show.created': 'no_show',
};

export async function POST(req: NextRequest) {
  const body = await req.json();

  const eventType = body?.event ?? '';
  const invitee = body?.payload?.invitee ?? {};
  const event = body?.payload?.event ?? {};

  const mapped = eventMap[eventType];
  if (!mapped) return NextResponse.json({ ok: true });

  const { error } = await supabase.from('funnel_leads').insert({
    source: 'calendly',
    event_type: mapped,
    name: invitee.name ?? null,
    email: invitee.email ?? null,
    appointment_time: event.start_time ?? null,
    raw_payload: body,
  });

  if (error) {
    console.error('Supabase insert error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
