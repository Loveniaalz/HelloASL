import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';

export async function middleware(request: NextRequest) {
  console.log('Middleware running for path:', request.nextUrl.pathname);

  try {
    const { getUser } = getKindeServerSession();
    const user = await getUser();
    console.log('User:', user);

    if (!user) {
      console.log('User not authenticated, redirecting to login');
      return NextResponse.redirect(new URL('/api/auth/login?post_login_redirect_url=/dashboard', request.nextUrl));
    }

    console.log('User authenticated, allowing access');
    return NextResponse.next();
  } catch (error) {
    console.error('Error in middleware:', error);
    return NextResponse.redirect(new URL('/api/auth/login', request.nextUrl));
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/exercise/:path*', '/dictionary/:path*', '/account/:path*', '/detector/:path*', '/wordbank/:path*'],
};
