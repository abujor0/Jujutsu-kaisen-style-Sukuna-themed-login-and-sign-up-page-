import { useEffect, useState } from 'react'
import { AuthForm } from './components/AuthForm'
import { CursedEnergyCanvas } from './components/CursedEnergyCanvas'
import { DomainHero } from './components/DomainHero'
import { ArrowRightIcon, SealEmblem } from './components/Icons'
import { RANK_THEMES } from './ranks'

const FAVICON_PALETTES = {
  shrine: { core: '#dc2626', fill: '#7f1d1d', stroke: '#ff6b6b', ring: '#f0cf88', eye: '#fff4d6' },
  'grade-4': { core: '#64748b', fill: '#334155', stroke: '#cbd5e1', ring: '#e2e8f0', eye: '#f8fafc' },
  'grade-3': { core: '#10b981', fill: '#065f46', stroke: '#6ee7b7', ring: '#c8e6b4', eye: '#ecfdf5' },
  'grade-2': { core: '#3b82f6', fill: '#1e3a8a', stroke: '#93c5fd', ring: '#cfe2ff', eye: '#eff6ff' },
  'grade-1': { core: '#9333ea', fill: '#581c87', stroke: '#d8b4fe', ring: '#e9d5ff', eye: '#faf5ff' },
  special: { core: '#dc2626', fill: '#7f1d1d', stroke: '#ff6e6e', ring: '#f0cf88', eye: '#fff4d6' },
  heian: { core: '#ea580c', fill: '#9a3412', stroke: '#fbbf24', ring: '#fde09b', eye: '#fffbeb' },
}

function buildFaviconDataUri(palette) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${palette.core}" stop-opacity="0.6"/><stop offset="70%" stop-color="#140709" stop-opacity="0.94"/><stop offset="100%" stop-color="#050304"/></radialGradient></defs><circle cx="32" cy="32" r="30" fill="url(#g)"/><circle cx="32" cy="32" r="28" stroke="${palette.ring}" stroke-width="2.6"/><circle cx="32" cy="32" r="23" stroke="${palette.ring}" stroke-width="1.2" opacity="0.5"/><path d="M32 6 L38.5 21.5 L55 15 L44 32 L55 49 L38.5 42.5 L32 58 L25.5 42.5 L9 49 L20 32 L9 15 L25.5 21.5 Z" fill="${palette.fill}" stroke="${palette.stroke}" stroke-width="1.6" stroke-linejoin="round"/><path d="M32 15.5 L35.2 21.5 L32 26.5 L28.8 21.5 Z" fill="${palette.ring}"/><path d="M18.5 29.5 Q24.5 24 30 29.5 Q24.5 34.5 18.5 29.5 Z" fill="${palette.eye}"/><path d="M45.5 29.5 Q39.5 24 34 29.5 Q39.5 34.5 45.5 29.5 Z" fill="${palette.eye}"/><path d="M21 38.5 Q25.5 35.5 29.5 39 Q25.5 42.5 21 38.5 Z" fill="${palette.ring}"/><path d="M43 38.5 Q38.5 35.5 34.5 39 Q38.5 42.5 43 38.5 Z" fill="${palette.ring}"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function getInitialMode() {
  const hash = window.location.hash.toLowerCase()
  if (hash === '#signup') return 'signup'
  return 'login'
}

export default function App() {
  const [mode, setMode] = useState(getInitialMode)
  const [rank, setRank] = useState('Heian')
  const [session, setSession] = useState(null)
  const [domainBurst, setDomainBurst] = useState(false)

  const activeRank = session?.mode === 'signup' ? session.rank : rank
  const rankTheme = RANK_THEMES[activeRank] || RANK_THEMES.Heian
  const isRankThemed = mode === 'signup' || session?.mode === 'signup'

  useEffect(() => {
    window.history.replaceState(null, '', mode === 'signup' ? '#signup' : '#login')
  }, [mode])

  useEffect(() => {
    const key = isRankThemed ? rankTheme.slug : 'shrine'
    const palette = FAVICON_PALETTES[key] || FAVICON_PALETTES.shrine
    const link = document.querySelector('#dynamic-favicon')
    if (link) {
      link.href = buildFaviconDataUri(palette)
    }
  }, [isRankThemed, rankTheme.slug])

  const handleAuthenticated = (payload) => {
    setDomainBurst(true)
    setSession(payload)
    window.setTimeout(() => setDomainBurst(false), 900)
  }

  const handleReturn = (targetMode) => {
    setSession(null)
    setMode(targetMode)
  }

  return (
    <main
      className={`theme-login ${
        isRankThemed ? `rank-${rankTheme.slug}` : ''
      } relative min-h-svh w-full overflow-hidden bg-[var(--bg-shell)] transition-[background] duration-700`}
      data-rank={isRankThemed ? rankTheme.slug : 'shrine'}
    >
      {/* Full-viewport dynamic ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-[background] duration-700"
        style={{
          background:
            'radial-gradient(62% 58% at 22% 38%, var(--bg-ambient-1), transparent 68%), radial-gradient(50% 48% at 80% 72%, var(--bg-ambient-2), transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Cleave / Fuga / Rank flash burst overlay on submit */}
      <div
        className={`pointer-events-none fixed inset-0 z-40 opacity-0 ${
          domainBurst ? 'animate-domain-expand motion-reduce:animate-none' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle at 65% 50%, #fff4df 0%, var(--gold-bright) 14%, var(--accent) 32%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-[1] grid min-h-svh w-full grid-cols-1 lg:grid-cols-[minmax(420px,1.08fr)_minmax(420px,1fr)]">
        <DomainHero mode={isRankThemed ? 'signup' : 'login'} rank={activeRank} />

        <section
          className="relative flex items-start justify-center overflow-y-auto px-4 pt-5 pb-8 sm:items-center sm:px-7 sm:py-8"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, var(--accent-soft), transparent 46%), radial-gradient(circle at 80% 95%, var(--gold-soft), transparent 42%), linear-gradient(180deg, rgba(10,4,5,0.96), rgba(5,2,3,0.99))',
          }}
          aria-label={mode === 'login' ? 'Shrine Login' : 'Covenant Sign Up'}
        >
          <CursedEnergyCanvas
            mode={isRankThemed ? 'signup' : 'login'}
            rank={activeRank}
          />

          {/* Faint Sukuna four-eyed crest watermark behind the card */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 text-[var(--accent)] opacity-[0.055] transition-colors duration-500"
            aria-hidden="true"
          >
            <SealEmblem className="h-full w-full" />
          </div>

          <div className="relative z-[2] w-full max-w-[458px]">
            {session ? (
              <div
                className="relative animate-fade-rise border border-[var(--gold-border)]/60 border-t-2 border-t-[var(--accent)] bg-[linear-gradient(180deg,rgba(19,9,10,0.9)_0%,rgba(10,4,5,0.95)_100%)] px-6 py-8 text-center shadow-[0_28px_68px_rgba(0,0,0,0.78),0_0_46px_rgba(153,27,27,0.14),inset_0_1px_0_rgba(240,207,136,0.12)] backdrop-blur-xl sm:px-8"
                role="status"
                aria-live="polite"
              >
                <div
                  className="pointer-events-none absolute inset-1.5 border border-[var(--gold-border)]/20"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[var(--gold-bright)] opacity-85"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-[var(--gold-bright)] opacity-85"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--gold-bright)] opacity-85"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2 border-[var(--gold-bright)] opacity-85"
                  aria-hidden="true"
                />

                <div className="mx-auto mb-5 grid h-[76px] w-[76px] place-items-center rounded-full border border-[var(--gold-bright)] bg-[radial-gradient(circle,var(--accent-soft),rgba(10,4,5,0.9))] shadow-[0_0_36px_var(--accent-glow),inset_0_0_18px_rgba(212,166,87,0.16)]">
                  <SealEmblem className="h-[50px] w-[50px] animate-seal-spin text-[var(--gold-bright)] motion-reduce:animate-none" />
                </div>

                <span className="mb-1.5 inline-block font-mono text-[0.65rem] tracking-[0.18em] text-[var(--gold-bright)]">
                  {session.mode === 'login'
                    ? '領域展開 // SHRINE OPENED'
                    : '開 // VOW SEALED IN ASH'}
                </span>

                <h1 className="mb-2 font-display text-[1.82rem] leading-tight font-black tracking-[0.02em] text-[#fff6ea]">
                  {session.mode === 'login'
                    ? `Stand Proud, ${session.name}`
                    : `Marked, ${session.name}`}
                </h1>

                <p className="text-[0.87rem] text-[#b8a89d]">
                  {session.mode === 'login'
                    ? 'Malevolent Shrine recognizes your cursed signature.'
                    : `Your name has been bound under ${session.rank} authority.`}
                </p>

                <div className="my-6 flex flex-col gap-2.5 border border-[var(--gold-border)]/50 border-l-[3px] border-l-[var(--accent)] bg-[rgba(7,3,4,0.9)] px-4 py-4 text-left">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.63rem] tracking-[0.15em] text-[#7d6d64]">
                      EPITHET
                    </span>
                    <span className="text-[0.85rem] font-semibold text-[#fff6ea]">
                      {session.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.63rem] tracking-[0.15em] text-[#7d6d64]">
                      SCROLL ID
                    </span>
                    <span className="font-mono text-[0.78rem] font-semibold text-[#fff6ea]">
                      {session.email}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.63rem] tracking-[0.15em] text-[#7d6d64]">
                      RANK
                    </span>
                    <span className="text-[0.85rem] font-semibold text-[var(--gold-bright)]">
                      {session.rank}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.63rem] tracking-[0.15em] text-[#7d6d64]">
                      SHRINE STATUS
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-[var(--gold-bright)]">
                      <span
                        className="h-[7px] w-[7px] animate-pulse-dot rounded-full bg-[var(--accent-bright)] shadow-[0_0_10px_var(--accent)] motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      Accepted
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleReturn('login')}
                    className="btn-slash group/btn relative w-full overflow-hidden border border-[var(--gold-bright)] bg-transparent px-5 py-3.5 font-display text-[0.88rem] font-bold tracking-[0.16em] text-[#fff8ed] uppercase shadow-[0_10px_28px_var(--accent-glow),inset_0_1px_0_rgba(255,240,200,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:shadow-[0_14px_36px_var(--accent-glow)]"
                  >
                    <span
                      className="absolute inset-0 z-0"
                      style={{ background: 'var(--btn-grad)' }}
                      aria-hidden="true"
                    />
                    <span className="relative z-[2] inline-flex items-center justify-center gap-2">
                      Return to Shrine
                      <ArrowRightIcon className="h-[17px] w-[17px] transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReturn('signup')}
                    className="w-full border border-[var(--gold-border)] bg-[rgba(212,166,87,0.05)] px-4 py-3 font-display text-[0.8rem] font-semibold tracking-[0.14em] text-[#f6efe6] uppercase transition-[border-color,background] duration-200 hover:border-[var(--gold-bright)] hover:bg-[var(--accent-soft)]"
                  >
                    Open Covenant Sign Up
                  </button>
                </div>
              </div>
            ) : (
              <AuthForm
                mode={mode}
                rank={rank}
                onRankChange={setRank}
                onModeChange={setMode}
                onAuthenticated={handleAuthenticated}
              />
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
