'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { Button } from '@/components/ui/button'

type Consent = 'accepted' | 'rejected'
type ConsentStatus = 'loading' | 'unset' | Consent

const CONSENT_COOKIE_NAME = 'lidia_cookie_consent'
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 365

function readConsentStatus(): ConsentStatus {
  const cookie = document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(`${CONSENT_COOKIE_NAME}=`))
  const value = cookie?.split('=')[1]

  return value === 'accepted' || value === 'rejected' ? value : 'unset'
}

function saveConsent(consent: Consent) {
  document.cookie = `${CONSENT_COOKIE_NAME}=${consent}; path=/; max-age=${CONSENT_MAX_AGE_SECONDS}; samesite=lax`
}

export function CookieConsent() {
  const [status, setStatus] = useState<ConsentStatus>('loading')

  useEffect(() => {
    setStatus(readConsentStatus())
  }, [])

  const handleChoice = (consent: Consent) => {
    saveConsent(consent)
    setStatus(consent)
  }

  if (status === 'accepted') {
    return <Analytics />
  }

  if (status !== 'unset') {
    return null
  }

  return (
    <aside
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed inset-x-0 bottom-0 z-50 p-4"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 border border-border bg-background p-5 shadow-lg md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex flex-col gap-2">
          <h2 id="cookie-consent-title" className="font-serif text-xl text-foreground">
            Pliki cookies
          </h2>
          <p id="cookie-consent-description" className="text-sm leading-relaxed text-muted-foreground">
            Używamy plików cookies niezbędnych do działania strony. Za Twoją zgodą włączymy też anonimowe statystyki odwiedzin. Więcej znajdziesz w{' '}
            <Link href="/polityka-prywatnosci" className="text-primary underline underline-offset-4">
              Polityce prywatności
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <Button variant="outline" onClick={() => handleChoice('rejected')}>
            Tylko niezbędne
          </Button>
          <Button onClick={() => handleChoice('accepted')}>Akceptuję</Button>
        </div>
      </div>
    </aside>
  )
}
