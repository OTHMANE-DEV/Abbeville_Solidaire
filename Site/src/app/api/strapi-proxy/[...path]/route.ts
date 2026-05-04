import { NextRequest, NextResponse } from 'next/server';

// URL Strapi toujours en localhost côté serveur Next.js
const STRAPI_URL = process.env.STRAPI_API_URL || 'http://localhost:1337';

async function handler(req: NextRequest, { params }: { params: { path: string[] } }) {
  const path = params.path.join('/');
  const searchParams = req.nextUrl.searchParams.toString();
  const targetUrl = `${STRAPI_URL}/api/${path}${searchParams ? `?${searchParams}` : ''}`;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const token = process.env.STRAPI_API_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(targetUrl, {
      method: req.method,
      headers,
      signal: AbortSignal.timeout(8000),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { data: [], meta: { pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } } },
      { status: 503 }
    );
  }
}

export const GET = handler;
