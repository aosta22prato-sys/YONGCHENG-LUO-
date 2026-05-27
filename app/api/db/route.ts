import { NextRequest, NextResponse } from 'next/server';

const UNIFIED_API_URL = `http://localhost:${process.env.UNIFIED_API_PORT || '4000'}`;

export async function GET() {
  try {
    const resp = await fetch(`${UNIFIED_API_URL}/api/db`, {
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!resp.ok) {
      throw new Error(`Unified API returned non-OK status: ${resp.status}`);
    }
    const data = await resp.json();
    return NextResponse.json({
      success: true,
      data: data
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action } = body;

    if (action === 'reset') {
      const resp = await fetch(`${UNIFIED_API_URL}/api/db/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!resp.ok) {
        throw new Error(`Unified API failed to reset: ${resp.status}`);
      }
      const data = await resp.json();
      return NextResponse.json({ success: true, message: 'Database reset and seeded on Unified API successfully', data });
    }

    return NextResponse.json({ success: false, error: 'Unknown action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
