'use client'

import { useState, createContext, useContext, useCallback, type ReactNode } from 'react'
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

export function AdminAuthGate({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    return sessionStorage.getItem('admin_token')
  })
  const [showLogin, setShowLogin] = useState(!token)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
      sessionStorage.setItem('admin_token', encoded)
      setToken(encoded)
      setShowLogin(false)
    } catch {
      setError('Network error')
    }
    setLoading(false)
  }

  const logout = useCallback(() => {
    sessionStorage.removeItem('admin_token')
    setToken(null)
    setUsername('')
    setPassword('')
    setShowLogin(true)
  }, [])

  const authedFetch = useCallback(
    (url: string, init?: RequestInit) => {
      const headers = new Headers(init?.headers)
      if (token) headers.set('Authorization', `Basic ${token}`)
      return fetch(url, { ...init, headers })
    },
    [token]
  )

  if (!token) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black" suppressHydrationWarning>
        <Dialog open={showLogin} onOpenChange={() => {}}>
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

  return (
    <AuthContext.Provider value={{ token, authedFetch, logout }}>
      <SidebarProvider>
        {children}
      </SidebarProvider>
    </AuthContext.Provider>
  )
}
