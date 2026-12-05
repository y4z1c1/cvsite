import { NextResponse, type NextRequest } from 'next/server';

// "/" from a browser that prefers Turkish → "/tr", until the visitor picks a
// language with the EN/TR switch (the `lang` cookie); after that their choice
// wins, in both directions.
export function middleware(req: NextRequest) {
  const picked = req.cookies.get('lang')?.value;
  const first = (req.headers.get('accept-language') ?? '').split(',')[0]?.trim().toLowerCase() ?? '';
  if (picked === 'tr' || (!picked && first.startsWith('tr'))) {
    const url = req.nextUrl.clone();
    url.pathname = '/tr';
    return NextResponse.redirect(url, 307);
  }
  return NextResponse.next();
}

export const config = { matcher: ['/'] };
