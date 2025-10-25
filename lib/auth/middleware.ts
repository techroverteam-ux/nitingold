import { NextRequest } from 'next/server'
import { verifyToken, JWTPayload } from './jwt'

export function getAuthUser(request: NextRequest): JWTPayload | null {
  const token = request.cookies.get('token')?.value
  if (!token) return null
  
  return verifyToken(token)
}

export function requireAuth(request: NextRequest, allowedRoles?: string[]) {
  const user = getAuthUser(request)
  
  if (!user) {
    throw new Error('Authentication required')
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    throw new Error('Insufficient permissions')
  }
  
  return user
}