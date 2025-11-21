// src/utils/authUtils.ts
import { UserRole } from '../types';

interface JwtPayload {
  id: string;
  role: UserRole;
  exp: number; // Expiration time
  iat: number; // Issued at time
}

export const decodeJwt = (token: string): JwtPayload | null => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Error decoding JWT:", e);
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const payload = decodeJwt(token);
  if (!payload || !payload.exp) {
    return true; // Consider expired if no payload or expiration
  }
  const currentTime = Date.now() / 1000; // Current time in seconds
  return payload.exp < currentTime;
};
