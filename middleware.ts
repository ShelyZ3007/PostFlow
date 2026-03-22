import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

const PUBLIC_PATHS = ['/', '/login'];

const ROLE_VIEWS: Record<string, string[]> = {
  sarit: ['dashboard', 'calendar', 'pipeline', 'assign', 'capacity', 'episodes', 'worklog'],
  management: ['dashboard', 'calendar', 'pipeline'],
  cavan: ['my-board'],
  rachel: ['my-board'],
  coraline: ['my-board'],
  hen: ['my-board'],
  noa: ['my-board'],
  tomer: ['my-board'],
  oren: ['my-board'],
  daniel: ['my-board'],
  nir: ['my-board'],
  asaf: ['my-board'],
  michal: ['my-board'],
  omri: ['my-board'],
};

export async function middleware(request: NextRequest) {
  // Refresh Supabase session cookies on every request
  const supabaseResponse = updateSession(request);

  const role = request.cookies.get('pf-role')?.value;
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.includes(pathname)) {
    return supabaseResponse;
  }

  if (!role) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const allowedViews = ROLE_VIEWS[role];
  if (!allowedViews) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const view = pathname.slice(1);
  if (view && !allowedViews.includes(view)) {
    return NextResponse.redirect(new URL(`/${allowedViews[0]}`, request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};
