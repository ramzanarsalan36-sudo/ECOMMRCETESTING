import { NextResponse } from 'next/server';

const SERVER_DOWN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Server Down</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0f172a;
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      padding: 24px;
    }
    .card {
      max-width: 460px;
      width: 100%;
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 40px 32px;
      text-align: center;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 999px;
      background: #ef4444;
      margin: 0 auto 20px;
      box-shadow: 0 0 0 6px rgba(239, 68, 68, 0.18);
    }
    h1 {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin-bottom: 12px;
    }
    p {
      font-size: 16px;
      line-height: 1.6;
      color: #cbd5e1;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="dot" aria-hidden="true"></div>
    <h1>Server Down</h1>
    <p>Please talk with your developer.</p>
  </main>
</body>
</html>`;

export function middleware() {
  return new NextResponse(SERVER_DOWN_HTML, {
    status: 503,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store, no-cache, must-revalidate',
      'retry-after': '3600',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}

export const config = {
  matcher: ['/', '/:path*'],
};
