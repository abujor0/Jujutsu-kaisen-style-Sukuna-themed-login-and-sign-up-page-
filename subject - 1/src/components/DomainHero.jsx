import { SealEmblem } from './Icons'
import { RANK_THEMES } from '../ranks'
import heianShrineBg from '../assets/heian-shrine.jpg'
import heianFugaBg from '../assets/heian-fuga.jpg'

const LOGIN_CONTENT = {
  kanji: '伏魔御廚子',
  romaji: 'FUKUMA MIZUSHI',
  title: 'Malevolent Shrine',
  eraPill: '平安時代 // SHRINE DOMAIN',
  quote: '“Stand proud. You are strong.”',
  gradeLabel: 'ERA',
  gradeValue: 'Heian (794–1185)',
  techniqueLabel: 'TECHNIQUE',
  techniqueValue: 'Shrine · Cleave',
  statusLabel: 'THREAT',
  statusValue: 'King of Curses',
  sealNumber: '巻壱 // HEIAN COURT ARCHIVE',
  artwork: 'shrine',
}

export function DomainHero({ mode, rank }) {
  const isLogin = mode === 'login'
  const rankInfo = RANK_THEMES[rank] || RANK_THEMES.Heian

  const info = isLogin
    ? LOGIN_CONTENT
    : {
        kanji: rankInfo.kanji,
        romaji: rankInfo.romaji,
        title: rankInfo.title,
        eraPill: rankInfo.eraPill,
        quote: rankInfo.quote,
        gradeLabel: 'VESSEL',
        gradeValue: rank,
        techniqueLabel: 'TECHNIQUE',
        techniqueValue: rankInfo.techniqueValue,
        statusLabel: 'STATUS',
        statusValue: rankInfo.statusValue,
        sealNumber: rankInfo.serial,
        artwork: rankInfo.artwork,
      }

  const transitionKey = isLogin ? 'login' : `signup-${rankInfo.slug}`

  return (
    <aside
      className="relative hidden min-h-[290px] flex-col overflow-hidden border-b border-[var(--gold-border)] bg-[#050203] transition-[border-color] duration-500 sm:flex lg:min-h-svh lg:border-r lg:border-b-0"
      aria-label="Heian era shrine showcase"
    >
      {/* Crossfading background artwork stack */}
      <div className="absolute inset-0">
        <img
          src={heianShrineBg}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-[center_40%] transition-[opacity,transform,filter] duration-[800ms] ease-out motion-reduce:transition-none ${
            info.artwork === 'shrine'
              ? 'scale-[1.01] opacity-100'
              : 'scale-[1.06] opacity-0'
          }`}
          style={{ filter: 'var(--art-filter)' }}
        />
        <img
          src={heianFugaBg}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-[center_40%] transition-[opacity,transform,filter] duration-[800ms] ease-out motion-reduce:transition-none ${
            info.artwork === 'fuga'
              ? 'scale-[1.01] opacity-100'
              : 'scale-[1.06] opacity-0'
          }`}
          style={{ filter: 'var(--art-filter)' }}
        />
      </div>

      {/* Dynamic rank color glaze */}
      <div
        className="pointer-events-none absolute inset-0 opacity-72 mix-blend-screen transition-[background] duration-700"
        style={{ background: 'var(--hero-glaze)' }}
        aria-hidden="true"
      />

      {/* Dramatic vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,2,3,0.72) 0%, rgba(6,2,3,0.12) 26%, rgba(6,2,3,0.16) 60%, rgba(6,2,3,0.94) 100%), linear-gradient(90deg, rgba(6,2,3,0.36) 0%, transparent 42%, rgba(6,2,3,0.62) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Shoji lattice & washi ink grain */}
      <div className="hero-lattice pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.055]" aria-hidden="true" />

      {/* Rotating geometric seal ring */}
      <div
        className="pointer-events-none absolute top-[46%] left-1/2 aspect-square w-[min(74%,440px)] -translate-x-1/2 -translate-y-1/2 text-[var(--gold-bright)] opacity-34 transition-colors duration-500"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 320 320"
          fill="none"
          className="h-full w-full animate-slow-spin motion-reduce:animate-none"
        >
          <circle
            cx="160"
            cy="160"
            r="148"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="6 10"
            opacity="0.45"
          />
          <circle
            cx="160"
            cy="160"
            r="122"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.28"
          />
          <polygon
            points="160,26 276,160 160,294 44,160"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.24"
          />
          <line
            x1="56"
            y1="56"
            x2="264"
            y2="264"
            stroke="currentColor"
            strokeWidth="0.55"
            opacity="0.18"
          />
          <line
            x1="264"
            y1="56"
            x2="56"
            y2="264"
            stroke="currentColor"
            strokeWidth="0.55"
            opacity="0.18"
          />
        </svg>
      </div>

      {/* Double inset antique gold scroll frame */}
      <div
        className="pointer-events-none absolute inset-2.5 z-[2] border border-[rgba(212,166,87,0.22)] lg:inset-3.5"
        aria-hidden="true"
      >
        <div className="absolute inset-1 border border-[var(--accent-soft)]" />
      </div>

      <div className="relative z-[3] flex flex-1 flex-col justify-between p-6 lg:px-10 lg:pt-9 lg:pb-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 rotate-45 place-items-center border border-[var(--gold-border)] bg-[rgba(12,5,6,0.84)] shadow-[0_0_22px_var(--accent-glow),inset_0_0_10px_rgba(212,166,87,0.14)] transition-[border-color,box-shadow] duration-500">
              <SealEmblem className="h-[26px] w-[26px] -rotate-45 text-[var(--gold-bright)] transition-colors duration-500" />
            </span>
            <div className="flex flex-col pl-1">
              <span className="font-display text-base font-black tracking-[0.16em] text-[#fbf3e6] [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
                RYŌMEN SUKUNA
              </span>
              <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[var(--gold-bright)] opacity-88">
                HEIAN ERA · KING OF CURSES
              </span>
            </div>
          </div>

          <span className="hidden border border-[var(--gold-border)] bg-[rgba(10,4,5,0.68)] px-3 py-1.5 font-mono text-[0.63rem] tracking-[0.14em] text-[var(--gold-bright)] backdrop-blur-md lg:inline-flex">
            {info.sealNumber}
          </span>
        </header>

        {/* Vertical Japanese calligraphy */}
        <div className="mt-6 mb-auto hidden justify-end pr-1.5 lg:flex">
          <div
            className="flex animate-fade-rise flex-col items-center gap-3"
            key={transitionKey}
          >
            <span
              className="font-display text-[clamp(2.1rem,3.2vw,3.05rem)] font-black tracking-[0.22em] text-[#fdf4e7] [writing-mode:vertical-rl]"
              style={{
                textShadow:
                  '0 0 28px var(--accent-glow), 0 0 8px rgba(212,166,87,0.35), 0 4px 20px rgba(0,0,0,0.92)',
              }}
            >
              {info.kanji}
            </span>
            <span className="font-mono text-[0.62rem] tracking-[0.3em] text-[var(--gold-bright)] opacity-92 [writing-mode:vertical-rl]">
              {info.romaji}
            </span>
          </div>
        </div>

        {/* Hero quote + telemetry bar */}
        <footer className="flex flex-col gap-5">
          <div className="max-w-[450px] animate-fade-rise" key={`q-${transitionKey}`}>
            <span className="mb-2 inline-block border border-[var(--gold-border)] border-l-[3px] border-l-[var(--accent)] bg-[rgba(12,4,5,0.7)] px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.18em] text-[var(--gold-bright)]">
              {info.eraPill}
            </span>
            <p className="mb-1.5 font-display text-[clamp(1.7rem,2.5vw,2.28rem)] font-black tracking-[0.03em] text-[#fff6ea] [text-shadow:0_2px_20px_rgba(0,0,0,0.85)]">
              {info.title}
            </p>
            <p className="font-display text-[0.92rem] leading-relaxed text-[#f6e8d4]/86 italic">
              {info.quote}
            </p>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-4 border border-[var(--gold-border)] border-t-2 border-t-[var(--accent)] bg-[rgba(12,5,6,0.78)] px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-[border-color] duration-500 lg:px-5 lg:py-4">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[0.59rem] tracking-[0.18em] text-[#7d6d64]">
                {info.gradeLabel}
              </span>
              <span className="text-[0.86rem] font-semibold text-[#fbf3e6]">
                {info.gradeValue}
              </span>
            </div>

            <div className="h-7 w-px bg-[var(--gold-border)] opacity-55" aria-hidden="true" />

            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[0.59rem] tracking-[0.18em] text-[#7d6d64]">
                {info.techniqueLabel}
              </span>
              <span className="text-[0.86rem] font-semibold text-[#fbf3e6]">
                {info.techniqueValue}
              </span>
            </div>

            <div className="h-7 w-px bg-[var(--gold-border)] opacity-55" aria-hidden="true" />

            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[0.59rem] tracking-[0.18em] text-[#7d6d64]">
                {info.statusLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-[var(--gold-bright)]">
                <span
                  className="h-[7px] w-[7px] animate-pulse-dot rounded-full bg-[var(--accent-bright)] shadow-[0_0_10px_var(--accent)] motion-reduce:animate-none"
                  aria-hidden="true"
                />
                {info.statusValue}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </aside>
  )
}
