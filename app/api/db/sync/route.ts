import { NextRequest, NextResponse } from 'next/server';

const UNIFIED_API_URL = `http://localhost:${process.env.UNIFIED_API_PORT || '4000'}`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const resp = await fetch(`${UNIFIED_API_URL}/api/db/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      throw new Error(`Unified API sync returned non-OK status: ${resp.status}`);
    }

    const data = await resp.json();
    return NextResponse.json({ success: true, ...data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
