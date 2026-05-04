import { NextRequest, NextResponse } from 'next/server';

const STRAPI_URL = process.env.STRAPI_API_URL || 'http://localhost:1337';

export async function GET(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const targetUrl = `${STRAPI_URL}/uploads/${path}`;

  try {
    const response = await fetch(targetUrl, {
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return new NextResponse(null, { status: response.status });
    }

    const contentType = response.headers.get('content-type') || 'application/octet-stream';
    const buffer = await response.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch {
    return new NextResponse(null, { status: 503 });
  }
}
