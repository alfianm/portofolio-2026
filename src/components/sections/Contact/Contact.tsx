import { useState } from 'react'
import { Container } from '~/components/shared/Container'
import { SectionMarker } from '~/components/shared/SectionMarker'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Textarea } from '~/components/ui/textarea'
import { Label } from '~/components/ui/label'
import { Card } from '~/components/ui/card'
import { profile } from '~/data/profile'
import {
  CheckIcon,
  LinkedinIcon,
  MailIcon,
  SpinnerIcon,
  WhatsappIcon,
} from '~/components/shared/Icons'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const notConfigured = profile.formEndpoint.includes('your-form-id')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Honeypot: kalau terisi, kemungkinan bot — pura-pura sukses.
    if ((data.get('_gotcha') as string)?.length) {
      setStatus('success')
      form.reset()
      return
    }

    setStatus('submitting')
    setError('')
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        const json = await res.json().catch(() => null)
        setStatus('error')
        setError(json?.errors?.[0]?.message ?? 'Gagal mengirim pesan. Coba lagi sebentar.')
      }
    } catch {
      setStatus('error')
      setError('Koneksi bermasalah. Periksa jaringan lalu coba lagi.')
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-20 py-24 sm:py-28" aria-label="Kontak">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Kiri: ajakan */}
          <div>
            <SectionMarker label="~/contact" tone="signal" />
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Yuk, ngobrol soal proyekmu.
            </h2>
            <p className="mt-4 text-lg text-muted">
              Terbuka untuk peran fullstack, proyek freelance/kontrak, atau sekadar
              diskusi teknis. Biasanya saya balas dalam 1–2 hari kerja.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 text-foreground"
              >
                <span className="grid h-10 w-10 place-items-center rounded-md border border-border text-signal transition-colors group-hover:border-signal">
                  <MailIcon />
                </span>
                <span className="font-mono text-sm">{profile.email}</span>
              </a>
              <div className="mt-2 flex items-center gap-2">
                <a
                  href={profile.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="WhatsApp"
                  className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted transition-colors hover:border-flux hover:text-flux"
                >
                  <WhatsappIcon />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="grid h-10 w-10 place-items-center rounded-md border border-border text-muted transition-colors hover:border-signal hover:text-signal"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          </div>

          {/* Kanan: form */}
          <Card className="p-6 sm:p-8">
            {status === 'success' ? (
              <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-flux/15 text-flux">
                  <CheckIcon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">Pesan terkirim!</h3>
                <p className="mt-2 max-w-sm text-muted">
                  Terima kasih sudah menghubungi. Saya akan segera membalas ke emailmu.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setStatus('idle')}
                >
                  Kirim pesan lain
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* honeypot (disembunyikan dari user & screen reader) */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div>
                  <Label htmlFor="name">Nama</Label>
                  <Input id="name" name="name" required autoComplete="name" placeholder="Nama kamu" />
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="nama@email.com"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Pesan</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Ceritakan singkat proyek atau kebutuhanmu…"
                  />
                </div>

                <Button type="submit" size="lg" disabled={status === 'submitting'}>
                  {status === 'submitting' ? (
                    <>
                      <SpinnerIcon className="h-4 w-4" /> Mengirim…
                    </>
                  ) : (
                    'Kirim pesan'
                  )}
                </Button>

                <div aria-live="polite" className="min-h-5 text-sm">
                  {status === 'error' && <p className="text-ember">{error}</p>}
                  {notConfigured && (
                    <p className="font-mono text-xs text-muted">
                      Catatan: set <code>VITE_FORMSPREE_ENDPOINT</code> (atau edit{' '}
                      <code>src/data/profile.ts</code>) dengan form ID Formspree-mu.
                    </p>
                  )}
                </div>
              </form>
            )}
          </Card>
        </div>
      </Container>
    </section>
  )
}
