// SPDX-FileCopyrightText: Estonian Information System Authority
// SPDX-License-Identifier: MIT
import { ref } from 'vue'

import { defaultLanguage, languages } from '../config'

const language = ref(defaultLanguage)

export function useLanguage() {
  return {
    language,
    languages,
  }
}
