import { NextRequest, NextResponse } from 'next/server'

const AUTH_REALM = 'IC2026 Admin Dashboard'

function unauthorizedResponse() {
  return new NextResponse('Authentication required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${AUTH_REALM}"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}

function serviceUnavailableResponse(pathname: string) {
  const isApi = pathname.startsWith('/api/')
  if (isApi) {
    return NextResponse.json(
      { message: 'Admin access is not configured. Set ADMIN_DASHBOARD_USERNAME and ADMIN_DASHBOARD_PASSWORD.' },
      { status: 503 }
    )
  }

  return new NextResponse('Admin access is not configured. Set ADMIN_DASHBOARD_USERNAME and ADMIN_DASHBOARD_PASSWORD.', {
    status: 503,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}

function decodeBasicToken(header: string) {
  if (!header.startsWith('Basic ')) {
    return null
  }

  const token = header.slice(6)
  try {
    return atob(token)
  } catch {
    return null
  }
}

export function proxy(request: NextRequest) {
  const expectedUsername = process.env.ADMIN_DASHBOARD_USERNAME
  const expectedPassword = process.env.ADMIN_DASHBOARD_PASSWORD

  if (!expectedUsername || !expectedPassword) {
    return serviceUnavailableResponse(request.nextUrl.pathname)
  }

  const authHeader = request.headers.get('authorization') || ''
  const decoded = decodeBasicToken(authHeader)
  if (!decoded) {
    return unauthorizedResponse()
  }

  const separatorIndex = decoded.indexOf(':')
  if (separatorIndex <= 0) {
    return unauthorizedResponse()
  }

  const username = decoded.slice(0, separatorIndex)
  const password = decoded.slice(separatorIndex + 1)
  if (username !== expectedUsername || password !== expectedPassword) {
    return unauthorizedResponse()
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-admin-user', username)

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
  response.headers.set('Cache-Control', 'no-store')
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}
