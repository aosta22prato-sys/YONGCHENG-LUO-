import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Poll the Unified API Server on port 4000
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const apiPort = process.env.UNIFIED_API_PORT || '4000';
    const resp = await fetch(`http://localhost:${apiPort}/api/health`, {
      signal: controller.signal,
      headers: { 'Cache-Control': 'no-cache' }
    });
    
    clearTimeout(timeoutId);

    if (resp.ok) {
      const data = await resp.json();
      return NextResponse.json({
        success: true,
        status: 'ok',
        unifiedServer: 'connected',
        details: data
      });
    }

    return NextResponse.json({
      success: false,
      status: 'error',
      unifiedServer: 'unreachable',
      error: `Unified API returned non-OK status: ${resp.status}`
    }, { status: 502 });

  } catch (err: any) {
    return NextResponse.json({
      success: false,
      status: 'error',
      unifiedServer: 'disconnected',
      error: err.message || String(err)
    }, { status: 503 });
  }
}
