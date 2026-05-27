import { NextRequest, NextResponse } from 'next/server';

const UNIFIED_API_URL = `http://localhost:${process.env.UNIFIED_API_PORT || '4000'}`;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const merchantId = searchParams.get('merchantId');

    const url = merchantId 
      ? `${UNIFIED_API_URL}/api/products?merchantId=${encodeURIComponent(merchantId)}`
      : `${UNIFIED_API_URL}/api/products`;

    const resp = await fetch(url, { cache: 'no-store' });
    if (!resp.ok) {
      throw new Error(`Unified API returned non-OK status: ${resp.status}`);
    }
    const products = await resp.json();
    return NextResponse.json({ success: true, data: products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, action } = body;

    let resp;
    if (action === 'delete' && id) {
      resp = await fetch(`${UNIFIED_API_URL}/api/products/${id}`, {
        method: 'DELETE'
      });
    } else if (id) {
      // Put to existing product or create if not exists
      resp = await fetch(`${UNIFIED_API_URL}/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!resp.ok && resp.status === 404) {
        resp = await fetch(`${UNIFIED_API_URL}/api/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
      }
    } else {
      // Create new product
      resp = await fetch(`${UNIFIED_API_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
    }

    if (!resp.ok) {
      throw new Error(`Unified API failed to process product: ${resp.status}`);
    }

    const data = await resp.json();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
