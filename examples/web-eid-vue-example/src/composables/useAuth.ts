// SPDX-FileCopyrightText: Estonian Information System Authority
// SPDX-License-Identifier: MIT
import { computed, shallowRef } from 'vue'
import * as webeid from '@web-eid/web-eid-library'

import { useLanguage } from './useLanguage'

interface User {
  sub: string
  auth: string
}

enum AuthState {
  Unknown,
  LoggedIn,
  LoggedOut,
}

const webEidStatus = shallowRef<string>('')
const authState = shallowRef(AuthState.Unknown)
const user = shallowRef<User | null>(null)
const isLoggedIn = computed(() => authState.value === AuthState.LoggedIn)

const headers = { 'Content-Type': 'application/json' }

async function fetchWebEidStatus(): Promise<void> {
  try {
    webEidStatus.value = JSON.stringify(await webeid.status())
  } catch (error) {
    console.error(error)
    webEidStatus.value = ''
  }
}

async function apiFetch<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init)

  if (!response.ok) {
    if (response.status === 401) {
      authState.value = AuthState.LoggedOut
    }

    throw new Error(response.statusText)
  }

  return response.json() as Promise<T>
}

async function fetchUserInfo() {
  try {
    user.value = await apiFetch<User>('/auth/user', { headers })
    authState.value = AuthState.LoggedIn
  } catch (error) {
    authState.value = AuthState.LoggedOut
    throw error
  }
}


async function checkAuthState(): Promise<boolean> {
  if (authState.value === AuthState.LoggedIn) {
    return true
  }

  if (authState.value === AuthState.LoggedOut) {
    return false
  }

  try {
    await fetchUserInfo()
    return true
  } catch {
    return false
  }
}

async function authenticate(): Promise<void> {
  const { language } = useLanguage()
  const { nonce } = await apiFetch<{ nonce: string }>('/auth/challenge', { headers })
  const authToken = await webeid.authenticate(nonce, { lang: language.value })

  user.value = await apiFetch<User>('/auth/login', {
    method: 'POST',
    headers,
    body: JSON.stringify({ 'auth-token': authToken }),
  })
  authState.value = AuthState.LoggedIn
}

async function logout(): Promise<void> {
  await apiFetch<null>('/auth/logout', {
    method: 'POST',
    headers,
    body: JSON.stringify({}),
  })

  user.value = null
  authState.value = AuthState.LoggedOut
}

export function useAuth() {
  return {
    webEidStatus,
    user,
    isLoggedIn,
    fetchWebEidStatus,
    fetchUserInfo,
    checkAuthState,
    authenticate,
    logout,
  }
}
