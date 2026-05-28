import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  const body = await req.json();

  const fields = body?.data?.fields ?? [];
  const get = (label: string) =>
    fields.find((f: { label: string; value: unknown }) =>
      f.label?.toLowerCase().includes(label.toLowerCase())
    )?.value ?? null;

  const name = get('navn') ?? get('name');
  const email = get('e-mail') ?? get('email');
  const phone = get('telefon') ?? get('phone');
  const clinicName = get('klinikkens navn') ?? get('clinic');
  const clinicSize = get('ansatte') ?? get('employees');
  const slotsRaw = get('ledige tider') ?? get('available');
  const hasSlots =
    typeof slotsRaw === 'string'
      ? slotsRaw.toLowerCase().includes('ja') || slotsRaw.toLowerCase().includes('yes')
      : null;
  const challenge = get('udfordring') ?? get('challenge');

  const { error } = await supabase.from('funnel_leads').insert({
    source: 'tally',
    event_type: 'opt_in',
    name,
    email,
    phone,
    clinic_name: clinicName,
    clinic_size: clinicSize,
    has_available_slots: hasSlots,
    primary_challenge: challenge,
    raw_payload: body,
  });

  if (error) {
    console.error('Supabase insert error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
