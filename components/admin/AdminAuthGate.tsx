'use client'

import { useState, useEffect, createContext, useContext, useCallback, useSyncExternalStore, type ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import Image from 'next/image'

type AuthContextType = {
  token: string | null
  authedFetch: (url: string, init?: RequestInit) => Promise<Response>
  logout: () => void
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  authedFetch: () => Promise.reject('Not authenticated'),
  logout: () => {},
})

export function useAdminAuth() {
  return useContext(AuthContext)
}

// Sidebar state context
type SidebarContextType = {
  collapsed: boolean
  toggle: () => void
}
const SidebarContext = createContext<SidebarContextType>({
  collapsed: false,
  toggle: () => {},
})
export function useAdminSidebar() {
  return useContext(SidebarContext)
}

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <SidebarContext.Provider value={{ collapsed, toggle: () => setCollapsed(c => !c) }}>
      {children}
    </SidebarContext.Provider>
  )
}

// ---- Session token store (external to React) ----
// This avoids hydration mismatches AND the "setState in effect" lint error.
let tokenListeners: Array<() => void> = []
function subscribeToken(cb: () => void) {
  tokenListeners.push(cb)
  return () => { tokenListeners = tokenListeners.filter(l => l !== cb) }
}
function getToken() {
  return sessionStorage.getItem('admin_token')
}
function getServerToken() {
  return null
}
function writeToken(value: string) {
  sessionStorage.setItem('admin_token', value)
  tokenListeners.forEach(cb => cb())
}
function clearToken() {
  sessionStorage.removeItem('admin_token')
  tokenListeners.forEach(cb => cb())
}

export function AdminAuthGate({ children }: { children: ReactNode }) {
  const token = useSyncExternalStore(subscribeToken, getToken, getServerToken)

  const [mounted, setMounted] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const login = async () => {
    setError('')
    setLoading(true)
    const encoded = btoa(`${username}:${password}`)
    try {
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Basic ${encoded}` },
      })
      if (res.status === 401) {
        setError('Invalid credentials')
        setLoading(false)
        return
      }
      if (res.status === 503) {
        setError('Admin access not configured on server')
        setLoading(false)
        return
      }
      writeToken(encoded)
    } catch {
      setError('Network error')
    }
    setLoading(false)
  }

  const logout = useCallback(() => {
    clearToken()
    setUsername('')
    setPassword('')
  }, [])

  const authedFetch = useCallback(
    (url: string, init?: RequestInit) => {
      const headers = new Headers(init?.headers)
      if (token) headers.set('Authorization', `Basic ${token}`)
      return fetch(url, { ...init, headers })
    },
    [token]
  )

  // Before mount, render a consistent loading screen (same on server & client)
  if (!mounted) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black">
        <Loader2 className="h-6 w-6 animate-spin text-white/40" />
      </div>
    )
  }

  // After mount, no token → show login
  if (!token) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black">
        <Dialog open onOpenChange={() => {}}>
          <DialogContent
            className="rounded-none border-white/10 bg-black text-white sm:max-w-md [&>button]:hidden"
            onInteractOutside={(e) => e.preventDefault()}
          >
            <DialogHeader className="items-center text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center">
                <Image src="/logo.png" alt="IC Logo" width={48} height={48} />
              </div>
              <DialogTitle className="text-xl font-black tracking-tight">
                Admin Access
              </DialogTitle>
              <DialogDescription className="text-white/50">
                Innovators Conclave 2026
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                login()
              }}
              className="mt-4 flex flex-col gap-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-white/40">
                  Username
                </label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="rounded-none border-white/10 bg-white/5 text-white placeholder:text-white/20"
                  placeholder="Enter admin username"
                  autoFocus
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-white/40">
                  Password
                </label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-none border-white/10 bg-white/5 text-white placeholder:text-white/20"
                  placeholder="Enter password"
                />
              </div>
              {error && (
                <p className="text-center text-sm font-medium text-red-400">{error}</p>
              )}
              <Button
                type="submit"
                disabled={loading || !username || !password}
                className="w-full rounded-none bg-brand font-bold text-white hover:bg-brand-hover"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // Authenticated
  return (
    <AuthContext.Provider value={{ token, authedFetch, logout }}>
      <SidebarProvider>
        {children}
      </SidebarProvider>
    </AuthContext.Provider>
  )
}
