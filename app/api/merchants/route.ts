import { NextRequest, NextResponse } from 'next/server';

const UNIFIED_API_URL = `http://localhost:${process.env.UNIFIED_API_PORT || '4000'}`;

export async function GET() {
  try {
    const resp = await fetch(`${UNIFIED_API_URL}/api/merchants`, {
      cache: 'no-store'
    });
    if (!resp.ok) {
      throw new Error(`Unified API returned non-OK status: ${resp.status}`);
    }
    const merchants = await resp.json();
    return NextResponse.json({ success: true, data: merchants });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id } = body;

    let resp;
    if (id) {
      // Try to update existing merchant using PUT
      resp = await fetch(`${UNIFIED_API_URL}/api/merchants/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      
      if (!resp.ok) {
        // If 404, we can fall back to create new
        if (resp.status === 404) {
          resp = await fetch(`${UNIFIED_API_URL}/api/merchants`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
          });
        } else {
          throw new Error(`Unified API error on update: ${resp.status}`);
        }
      }
    } else {
      // Create new merchant
      resp = await fetch(`${UNIFIED_API_URL}/api/merchants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
    }

    if (!resp.ok) {
      throw new Error(`Unified API failed to save: ${resp.status}`);
    }

    const saved = await resp.json();
    return NextResponse.json({ success: true, data: saved });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
