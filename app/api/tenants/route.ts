import { NextRequest, NextResponse } from 'next/server';

const UNIFIED_API_URL = `http://localhost:${process.env.UNIFIED_API_PORT || '4000'}`;

// GET all tenants/merchants
export async function GET() {
  try {
    const resp = await fetch(`${UNIFIED_API_URL}/api/tenants`, {
      cache: 'no-store'
    });
    if (!resp.ok) {
      throw new Error(`Unified API returned non-OK status: ${resp.status}`);
    }
    const tenants = await resp.json();
    return NextResponse.json({ success: true, data: tenants });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST: Create a tenant / merchant
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Tenant ID is required' }, { status: 400 });
    }

    const resp = await fetch(`${UNIFIED_API_URL}/api/tenants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      throw new Error(`Unified API error: ${resp.status}`);
    }

    const created = await resp.json();
    return NextResponse.json({ success: true, data: created });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT: Update single tenant / merchant
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Tenant ID is required for editing' }, { status: 400 });
    }

    const resp = await fetch(`${UNIFIED_API_URL}/api/tenants/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      throw new Error(`Unified API error on edit: ${resp.status}`);
    }

    const updated = await resp.json();
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE: Remove tenant
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Tenant ID is required for deletion' }, { status: 400 });
    }

    const resp = await fetch(`${UNIFIED_API_URL}/api/tenants/${id}`, {
      method: 'DELETE'
    });

    if (!resp.ok) {
      throw new Error(`Unified API error on delete: ${resp.status}`);
    }

    return NextResponse.json({ success: true, message: 'Tenant deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
