import { NextRequest, NextResponse } from 'next/server'

function unauthorizedResponse() {
  return NextResponse.json(
    { message: 'Authentication required.' },
    {
      status: 401,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    }
  )
}

function serviceUnavailableResponse() {
  return NextResponse.json(
    { message: 'Admin access is not configured. Set ADMIN_DASHBOARD_USERNAME and ADMIN_DASHBOARD_PASSWORD.' },
    { status: 503 }
  )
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
  const { pathname } = request.nextUrl

  // Only protect API routes — admin pages load freely and use our custom login dialog
  if (!pathname.startsWith('/api/admin')) {
    const response = NextResponse.next()
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    response.headers.set('Cache-Control', 'no-store')
    return response
  }

  // API routes require Basic auth
  const expectedUsername = process.env.ADMIN_DASHBOARD_USERNAME
  const expectedPassword = process.env.ADMIN_DASHBOARD_PASSWORD

  if (!expectedUsername || !expectedPassword) {
    return serviceUnavailableResponse()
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
