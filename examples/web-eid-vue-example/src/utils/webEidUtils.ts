// SPDX-FileCopyrightText: Estonian Information System Authority
// SPDX-License-Identifier: MIT
import {
  ContextInsecureError,
  DeveloperError,
  ExtensionUnavailableError,
  NativeFatalError,
  NativeUnavailableError,
  UnknownError,
  UserCancelledError,
  UserTimeoutError,
  VersionInvalidError,
  VersionMismatchError,
} from '@web-eid/web-eid-library'

interface WebEidError extends Error {
  code: string
  message: string
}

export function isKnownWebEidError(error: unknown): error is WebEidError {
  return (
    typeof error === 'object' && error !== null &&
    'message' in error && typeof error.message === 'string' &&
    'code' in error && typeof error.code === 'string' &&
    error.code.startsWith('ERR_WEBEID_')
  )
}

function unknownErrorMessage(error: unknown): string {
  const errorMessage = error instanceof Error ? error.message : String(error)
  const errorCode = isKnownWebEidError(error) ? ` (${error.code})` : ''

  return `An unknown error occurred. Please try again and contact support if the problem persists! ${errorMessage}${errorCode}`
}

export function authenticationErrorMessage(error: unknown): string {
  if (error instanceof UserTimeoutError) {
    return 'ID-card authentication timed out, please try again'
  }

  if (error instanceof UserCancelledError) {
    return 'ID-card authentication was cancelled by the user'
  }

  if (error instanceof ExtensionUnavailableError) {
    return 'Web eID browser extension is not available, please install it or enable it to continue'
  }

  if (error instanceof NativeUnavailableError) {
    return 'Web eID native application is not installed, please install it to continue'
  }

  if (error instanceof VersionInvalidError) {
    return 'Web eID native application did not provide a valid version string during handshake, please report a bug'
  }

  if (error instanceof VersionMismatchError) {
    if (error.requiresUpdate?.extension) {
      return 'Please update the Web eID browser extension'
    }

    if (error.requiresUpdate?.nativeApp) {
      return 'Please update the Web eID native application'
    }

    return 'Please update the Web eID native application and browser extension'
  }

  if (error instanceof ContextInsecureError) {
    return 'Web eID requires a secure HTTPS connection. Please contact the website administrator'
  }

  return commonErrorMessage(error)
}

export function signingErrorMessage(error: unknown): string {
  if (error instanceof UserTimeoutError) {
    return 'ID-card authentication timed out, please try again'
  }

  if (error instanceof UserCancelledError) {
    return 'ID-card authentication was cancelled by the user'
  }

  return commonErrorMessage(error)
}

function commonErrorMessage(error: unknown): string {
  if (error instanceof NativeFatalError) {
    return 'Please try again. If the problem persists, contact support'
  }

  if (error instanceof DeveloperError) {
    return `An internal error occurred. Please contact support! ${error.message}`
  }

  if (error instanceof UnknownError) {
    return `An unknown error occurred. Please try again and contact support if the problem persists! ${error.message} (${error.code})`
  }

  return unknownErrorMessage(error)
}
