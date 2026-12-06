// SPDX-FileCopyrightText: Estonian Information System Authority
// SPDX-License-Identifier: MIT
import * as webeid from '@web-eid/web-eid-library'

import { useLanguage } from './useLanguage'

interface PrepareSigningResponse {
  hash: string
  hashFunction: string
}

async function post<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    throw new Error(response.statusText)
  }

  return response.json() as Promise<T>
}

export function useSign() {
  const { language } = useLanguage()

  async function signDocument(documentId: string): Promise<unknown> {
    const lang = language.value
    const { certificate, supportedSignatureAlgorithms } =
      await webeid.getSigningCertificate({ lang })

    const params = new URLSearchParams({ documentId })
    const { hash, hashFunction } = await post<PrepareSigningResponse>(
      `/sign/prepare?${params}`,
      { certificate, supportedSignatureAlgorithms },
    )

    const { signatureAlgorithm, signature } =
      await webeid.sign(certificate, hash, hashFunction, { lang })

    return post(`/sign/sign?${params}`, { signature, signatureAlgorithm })
  }

  return { signDocument }
}
