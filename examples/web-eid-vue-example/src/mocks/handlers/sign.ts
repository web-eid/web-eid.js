// SPDX-FileCopyrightText: Estonian Information System Authority
// SPDX-License-Identifier: MIT
import { http, HttpResponse } from 'msw'

export default [
  http.post('/sign/prepare', () => (
    HttpResponse.json({
      hash: 'JC9aeM9x+/KjVqCWhlx10LXreTRXg9jCU3V7obcMJz4=',
      hashFunction: 'SHA-256',
    })
  )),

  http.post('/sign/sign', () => (
    HttpResponse.json({
      name: 'example-for-signing.asice',
      contentType: 'application/vnd.etsi.asic-e+zip',
      contentBytes: null,
    })
  )),
]
