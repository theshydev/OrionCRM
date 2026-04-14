import { NextRequest } from 'next/server';

const DEFAULT_API_URL = 'http://localhost:3001';

function getApiBaseUrl(): string {
  const fromInternal = process.env.API_URL?.trim();
  const fromPublic = process.env.NEXT_PUBLIC_API_URL?.trim();
  return fromInternal || fromPublic || DEFAULT_API_URL;
}

function buildUpstreamUrl(request: NextRequest, pathSegments: string[]): string {
  const apiBase = getApiBaseUrl().replace(/\/$/, '');
  const joinedPath = pathSegments.map((segment) => encodeURIComponent(segment)).join('/');
  const search = request.nextUrl.search;
  return `${apiBase}/api/${joinedPath}${search}`;
}

async function forward(request: NextRequest, pathSegments: string[]): Promise<Response> {
  const targetUrl = buildUpstreamUrl(request, pathSegments);

  try {
    const upstreamResponse = await fetch(targetUrl, {
      method: request.method,
      headers: {
        'Content-Type': request.headers.get('content-type') ?? 'application/json',
      },
      body: request.method === 'GET' || request.method === 'HEAD' ? undefined : await request.arrayBuffer(),
      cache: 'no-store',
    });

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      headers: {
        'Content-Type': upstreamResponse.headers.get('content-type') ?? 'application/json',
      },
    });
  } catch {
    return new Response(
      JSON.stringify({
        success: false,
        error: {
          code: 'UPSTREAM_API_UNAVAILABLE',
          message: 'Backend API is unreachable. Set API_URL to your deployed API endpoint.',
        },
      }),
      {
        status: 502,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}

export async function GET(
  request: NextRequest,
  context: { params: { path: string[] } }
): Promise<Response> {
  return forward(request, context.params.path);
}

export async function POST(
  request: NextRequest,
  context: { params: { path: string[] } }
): Promise<Response> {
  return forward(request, context.params.path);
}

export async function PATCH(
  request: NextRequest,
  context: { params: { path: string[] } }
): Promise<Response> {
  return forward(request, context.params.path);
}

export async function PUT(
  request: NextRequest,
  context: { params: { path: string[] } }
): Promise<Response> {
  return forward(request, context.params.path);
}

export async function DELETE(
  request: NextRequest,
  context: { params: { path: string[] } }
): Promise<Response> {
  return forward(request, context.params.path);
}

export async function OPTIONS(
  request: NextRequest,
  context: { params: { path: string[] } }
): Promise<Response> {
  return forward(request, context.params.path);
}
