import { useMemo, useState } from 'react'
import {
  ArrowRightIcon,
  BoltIcon,
  CheckIcon,
  DiscordIcon,
  EyeIcon,
  EyeOffIcon,
  GitHubIcon,
  GoogleIcon,
  LockIcon,
  MailIcon,
  SealEmblem,
  ShieldCheckIcon,
  UserIcon,
} from './Icons'
import { RANK_THEMES, VESSEL_RANKS } from '../ranks'

function getPasswordStrength(password) {
  if (!password) return { score: 0, label: 'Dormant' }
  let score = 0
  if (password.length >= 6) score += 1
  if (password.length >= 10) score += 1
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1
  const clamped = Math.min(score, 4)
  const labels = ['Ember', 'Dismantle', 'Cleave', 'Black Flash', 'World Slash']
  return { score: clamped, label: labels[clamped] }
}

const INPUT_SHELL_BASE =
  'relative flex items-center border bg-[rgba(7,3,4,0.92)] transition-[border-color,box-shadow,background] duration-200 focus-within:bg-[rgba(11,5,6,0.96)]'
const INPUT_SHELL_OK =
  'border-[var(--gold-border)]/45 hover:border-[var(--gold-border)] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_1px_var(--accent),0_0_18px_var(--accent-soft)]'
const INPUT_SHELL_ERR =
  'border-[#fb7185] shadow-[0_0_0_1px_rgba(251,113,133,0.38)]'
const INPUT_ICON =
  'pointer-events-none absolute left-3.5 h-[17px] w-[17px] text-[var(--gold)] opacity-65 transition-[color,opacity] duration-200 group-focus-within:text-[var(--gold-bright)] group-focus-within:opacity-100'
const INPUT_FIELD =
  'w-full border-0 bg-transparent py-3 pr-4 pl-[2.6rem] text-[0.92rem] text-[#fff6ea] outline-none placeholder:text-[#b8a89d]/40'

export function AuthForm({ mode, rank, onRankChange, onModeChange, onAuthenticated }) {
  const isLogin = mode === 'login'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [agreeVow, setAgreeVow] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const strength = useMemo(() => getPasswordStrength(password), [password])

  const resetFeedback = () => {
    setErrors({})
    setNotice('')
  }

  const switchMode = (nextMode) => {
    if (nextMode === mode) return
    resetFeedback()
    onModeChange(nextMode)
  }

  const validate = () => {
    const nextErrors = {}
    const trimmedEmail = email.trim()

    if (!isLogin && fullName.trim().length < 2) {
      nextErrors.fullName = 'Inscribe your true name or epithet.'
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Provide a valid Heian scroll address.'
    }

    if (!password) {
      nextErrors.password = 'Your cursed seal passphrase is required.'
    } else if (!isLogin && password.length < 8) {
      nextErrors.password = 'Use at least 8 characters to hold the vow.'
    }

    if (!isLogin) {
      if (confirmPassword !== password) {
        nextErrors.confirmPassword = 'The two seals do not match.'
      }
      if (!agreeVow) {
        nextErrors.agreeVow = 'Accept the Binding Vow to enter the court.'
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setNotice('')
    if (!validate()) return

    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      onAuthenticated({
        mode,
        name: isLogin ? email.trim().split('@')[0] : fullName.trim(),
        email: email.trim(),
        rank: isLogin ? 'Court Sovereign' : rank,
      })
    }, 680)
  }

  const handleQuickAuth = (provider) => {
    setErrors({})
    setNotice(
      `${provider} seal relay is a UI preview — use the scroll form below to open the shrine.`,
    )
  }

  const getStrengthBarClass = (level) => {
    if (strength.score < level) return 'bg-[rgba(212,166,87,0.14)]'
    if (strength.score === 1) return 'bg-[#b91c1c]'
    if (strength.score === 2) return 'bg-[#ea580c]'
    if (strength.score === 3) {
      return 'bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]'
    }
    return 'bg-[linear-gradient(90deg,var(--accent),var(--gold-bright))] shadow-[0_0_10px_var(--accent-glow)]'
  }

  return (
    <div className="relative border border-[var(--gold-border)]/60 border-t-2 border-t-[var(--accent)] bg-[linear-gradient(180deg,rgba(19,9,10,0.9)_0%,rgba(10,4,5,0.95)_100%)] px-5 pt-6 pb-5 shadow-[0_28px_68px_rgba(0,0,0,0.78),0_0_46px_rgba(153,27,27,0.14),inset_0_1px_0_rgba(240,207,136,0.12)] backdrop-blur-xl transition-[border-color] duration-500 sm:px-8 sm:pt-8 sm:pb-7">
      {/* Inner lacquer hairline border */}
      <div
        className="pointer-events-none absolute inset-1.5 border border-[var(--gold-border)]/20"
        aria-hidden="true"
      />

      {/* Antique gold talisman corners */}
      <span
        className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[var(--gold-bright)] opacity-85 transition-[border-color] duration-500"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-[var(--gold-bright)] opacity-85 transition-[border-color] duration-500"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--gold-bright)] opacity-85 transition-[border-color] duration-500"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2 border-[var(--gold-bright)] opacity-85 transition-[border-color] duration-500"
        aria-hidden="true"
      />

      {/* Mobile brand header */}
      <div className="mb-5 flex items-center justify-center gap-2 font-display text-[0.92rem] font-black tracking-[0.18em] text-[#fbf3e6] sm:hidden">
        <SealEmblem className="h-6 w-6 text-[var(--gold-bright)]" />
        <span>RYŌMEN SUKUNA</span>
      </div>

      {/* Mode tabs with sliding highlight */}
      <div
        className="relative mb-6 grid grid-cols-2 border border-[var(--gold-border)]/45 bg-[rgba(6,2,3,0.92)] p-1"
        role="tablist"
        aria-label="Authentication mode"
      >
        <span
          className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] border border-[var(--gold-border)] bg-[linear-gradient(180deg,var(--gold-soft),var(--accent-soft))] shadow-[0_0_18px_var(--accent-glow),inset_0_-1px_0_var(--accent)] transition-[transform,border-color,box-shadow,background] duration-300 ease-out motion-reduce:transition-none ${
            isLogin ? 'translate-x-0' : 'translate-x-full'
          }`}
          aria-hidden="true"
        />
        <button
          type="button"
          role="tab"
          aria-selected={isLogin}
          onClick={() => switchMode('login')}
          className={`relative z-10 py-2.5 font-display text-[0.82rem] font-bold tracking-[0.14em] uppercase transition-colors duration-200 ${
            isLogin ? 'text-[#fff6ea]' : 'text-[#7d6d64] hover:text-[var(--gold-bright)]'
          }`}
        >
          Log In
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isLogin}
          onClick={() => switchMode('signup')}
          className={`relative z-10 py-2.5 font-display text-[0.82rem] font-bold tracking-[0.14em] uppercase transition-colors duration-200 ${
            !isLogin ? 'text-[#fff6ea]' : 'text-[#7d6d64] hover:text-[var(--gold-bright)]'
          }`}
        >
          Sign Up
        </button>
      </div>

      {/* Form header */}
      <div className="mb-5 animate-fade-rise" key={mode}>
        <span className="mb-1.5 inline-block font-mono text-[0.65rem] tracking-[0.18em] text-[var(--gold-bright)] transition-colors duration-300">
          {isLogin
            ? '両面宿儺 // MALEVOLENT SHRINE'
            : '平安の契 // BINDING COVENANT'}
        </span>
        <h1 className="mb-1.5 font-display text-[1.82rem] leading-[1.18] font-black tracking-[0.02em] text-[#fff6ea] [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">
          {isLogin ? 'Enter the Shrine' : 'Swear the Covenant'}
        </h1>
        <p className="text-[0.87rem] leading-snug text-[#b8a89d]">
          {isLogin
            ? 'Present your cursed mark to stand before the King of Curses.'
            : 'Inscribe your name in the Heian registry and bind your flame.'}
        </p>
      </div>

      {notice && (
        <div
          className="mb-4 flex items-start gap-2 border border-[var(--gold-border)] border-l-[3px] border-l-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2.5 text-[0.8rem] leading-snug text-[#fbf3e6]"
          role="status"
        >
          <BoltIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-bright)]" />
          <span>{notice}</span>
        </div>
      )}

      <form className="flex flex-col gap-3.5" onSubmit={handleSubmit} noValidate>
        {!isLogin && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="fullName"
              className="text-[0.72rem] font-semibold tracking-[0.1em] text-[#d8c7b7] uppercase"
            >
              True Name / Epithet
            </label>
            <div
              className={`group ${INPUT_SHELL_BASE} ${
                errors.fullName ? INPUT_SHELL_ERR : INPUT_SHELL_OK
              }`}
            >
              <UserIcon className={INPUT_ICON} />
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="e.g. Uraume"
                value={fullName}
                className={INPUT_FIELD}
                onChange={(e) => {
                  setFullName(e.target.value)
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }))
                }}
              />
            </div>
            {errors.fullName && (
              <p className="text-[0.75rem] text-[#fb7185]">{errors.fullName}</p>
            )}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-[0.72rem] font-semibold tracking-[0.1em] text-[#d8c7b7] uppercase"
          >
            Scroll Address
          </label>
          <div
            className={`group ${INPUT_SHELL_BASE} ${
              errors.email ? INPUT_SHELL_ERR : INPUT_SHELL_OK
            }`}
          >
            <MailIcon className={INPUT_ICON} />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="vessel@heian.jp"
              value={email}
              className={INPUT_FIELD}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
              }}
            />
          </div>
          {errors.email && (
            <p className="text-[0.75rem] text-[#fb7185]">{errors.email}</p>
          )}
        </div>

        {!isLogin && (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.72rem] font-semibold tracking-[0.1em] text-[#d8c7b7] uppercase">
                Vessel Rank
              </span>
              <span className="font-mono text-[0.62rem] tracking-[0.09em] text-[var(--gold-bright)] uppercase transition-colors duration-300">
                {RANK_THEMES[rank]?.title}
              </span>
            </div>
            <div
              className="grid grid-cols-3 gap-1.5"
              role="radiogroup"
              aria-label="Vessel rank"
            >
              {VESSEL_RANKS.map((item) => {
                const meta = RANK_THEMES[item]
                const selected = rank === item
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    style={{ '--pill-color': meta.pillColor }}
                    onClick={() => onRankChange(item)}
                    className={`group/pill inline-flex items-center justify-center gap-1.5 border px-2 py-2 font-mono text-[0.67rem] font-medium tracking-[0.04em] transition-[color,border-color,background,box-shadow,transform] duration-200 hover:-translate-y-px hover:border-[var(--pill-color)] hover:text-[#fff6ea] ${
                      selected
                        ? 'border-[var(--pill-color)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--pill-color)_26%,transparent),rgba(10,6,8,0.92))] text-[#fff6ea] shadow-[0_0_14px_color-mix(in_srgb,var(--pill-color)_46%,transparent),inset_0_0_10px_color-mix(in_srgb,var(--pill-color)_18%,transparent)]'
                        : 'border-white/15 bg-[rgba(7,3,4,0.88)] text-[#b8a89d]'
                    }`}
                  >
                    <span
                      className={`h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--pill-color)] shadow-[0_0_8px_var(--pill-color)] transition-[opacity,transform] duration-200 group-hover/pill:scale-110 group-hover/pill:opacity-100 ${
                        selected ? 'scale-120 opacity-100' : 'opacity-78'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="password"
              className="text-[0.72rem] font-semibold tracking-[0.1em] text-[#d8c7b7] uppercase"
            >
              {isLogin ? 'Cursed Seal Password' : 'Forge Seal Password'}
            </label>
            {isLogin && (
              <button
                type="button"
                className="text-[0.72rem] tracking-[0.04em] text-[var(--gold-bright)] transition-colors hover:underline"
                onClick={() =>
                  setNotice(
                    'A crimson seal-reset talisman would be sent to your scroll address.',
                  )
                }
              >
                Broken seal?
              </button>
            )}
          </div>
          <div
            className={`group ${INPUT_SHELL_BASE} ${
              errors.password ? INPUT_SHELL_ERR : INPUT_SHELL_OK
            }`}
          >
            <LockIcon className={INPUT_ICON} />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              placeholder="••••••••••••"
              value={password}
              className={`${INPUT_FIELD} pr-11`}
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
              }}
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-1.5 grid h-8 w-8 place-items-center text-[#7d6d64] transition-colors hover:text-[var(--gold-bright)] focus-visible:text-[var(--gold-bright)] focus-visible:outline-none"
            >
              {showPassword ? (
                <EyeOffIcon className="h-[17px] w-[17px]" />
              ) : (
                <EyeIcon className="h-[17px] w-[17px]" />
              )}
            </button>
          </div>
          {!isLogin && password.length > 0 && (
            <div className="mt-0.5 flex items-center gap-2.5" aria-live="polite">
              <div className="grid flex-1 grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    className={`h-[3px] transition-[background,box-shadow] duration-200 ${getStrengthBarClass(
                      level,
                    )}`}
                  />
                ))}
              </div>
              <span className="min-w-[82px] text-right font-mono text-[0.62rem] tracking-[0.08em] text-[var(--gold-bright)] uppercase">
                {strength.label}
              </span>
            </div>
          )}
          {errors.password && (
            <p className="text-[0.75rem] text-[#fb7185]">{errors.password}</p>
          )}
        </div>

        {!isLogin && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="confirmPassword"
              className="text-[0.72rem] font-semibold tracking-[0.1em] text-[#d8c7b7] uppercase"
            >
              Confirm Seal Password
            </label>
            <div
              className={`group ${INPUT_SHELL_BASE} ${
                errors.confirmPassword ? INPUT_SHELL_ERR : INPUT_SHELL_OK
              }`}
            >
              <ShieldCheckIcon className={INPUT_ICON} />
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Repeat cursed seal"
                value={confirmPassword}
                className={`${INPUT_FIELD} pr-11`}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  if (errors.confirmPassword) {
                    setErrors((prev) => ({ ...prev, confirmPassword: '' }))
                  }
                }}
              />
              <button
                type="button"
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirmation password'
                    : 'Show confirmation password'
                }
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-1.5 grid h-8 w-8 place-items-center text-[#7d6d64] transition-colors hover:text-[var(--gold-bright)] focus-visible:text-[var(--gold-bright)] focus-visible:outline-none"
              >
                {showConfirmPassword ? (
                  <EyeOffIcon className="h-[17px] w-[17px]" />
                ) : (
                  <EyeIcon className="h-[17px] w-[17px]" />
                )}
              </button>
            </div>
            {confirmPassword && confirmPassword === password && (
              <p className="inline-flex items-center gap-1 text-[0.74rem] text-[var(--gold-bright)]">
                <CheckIcon className="h-3.5 w-3.5" /> Both seals resonate
              </p>
            )}
            {errors.confirmPassword && (
              <p className="text-[0.75rem] text-[#fb7185]">{errors.confirmPassword}</p>
            )}
          </div>
        )}

        <div className="mt-0.5">
          {isLogin ? (
            <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="peer sr-only"
              />
              <span
                className="grid h-4 w-4 shrink-0 place-items-center border border-[var(--gold-border)] bg-[rgba(7,3,4,0.92)] text-transparent transition-[background,border-color,box-shadow,color] duration-200 peer-checked:border-[var(--gold-bright)] peer-checked:bg-[var(--accent)] peer-checked:text-[#fff6ea] peer-checked:shadow-[0_0_10px_var(--accent-glow)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--gold-bright)]"
                aria-hidden="true"
              >
                <CheckIcon className="h-[11px] w-[11px]" />
              </span>
              <span className="text-[0.8rem] text-[#b8a89d]">
                Keep the shrine open on this vessel
              </span>
            </label>
          ) : (
            <div className="flex flex-col gap-1">
              <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
                <input
                  type="checkbox"
                  checked={agreeVow}
                  onChange={(e) => {
                    setAgreeVow(e.target.checked)
                    if (errors.agreeVow) {
                      setErrors((prev) => ({ ...prev, agreeVow: '' }))
                    }
                  }}
                  className="peer sr-only"
                />
                <span
                  className="grid h-4 w-4 shrink-0 place-items-center border border-[var(--gold-border)] bg-[rgba(7,3,4,0.92)] text-transparent transition-[background,border-color,box-shadow,color] duration-200 peer-checked:border-[var(--gold-bright)] peer-checked:bg-[var(--accent)] peer-checked:text-[#fff6ea] peer-checked:shadow-[0_0_10px_var(--accent-glow)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--gold-bright)]"
                  aria-hidden="true"
                >
                  <CheckIcon className="h-[11px] w-[11px]" />
                </span>
                <span className="text-[0.8rem] text-[#b8a89d]">
                  I submit to the{' '}
                  <span className="font-medium text-[var(--accent-bright)]">
                    Binding Vow
                  </span>{' '}
                  of the{' '}
                  <span className="font-semibold text-[var(--gold-bright)]">
                    King of Curses
                  </span>
                </span>
              </label>
              {errors.agreeVow && (
                <p className="text-[0.75rem] text-[#fb7185]">{errors.agreeVow}</p>
              )}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-slash group/btn relative mt-1.5 w-full overflow-hidden border border-[var(--gold-bright)] bg-transparent px-5 py-3.5 font-display text-[0.88rem] font-bold tracking-[0.16em] text-[#fff8ed] uppercase shadow-[0_10px_28px_var(--accent-glow),inset_0_1px_0_rgba(255,240,200,0.28)] transition-[transform,box-shadow,border-color] duration-200 hover:enabled:-translate-y-px hover:enabled:shadow-[0_14px_36px_var(--accent-glow),0_0_18px_rgba(212,166,87,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold-bright)] active:enabled:translate-y-0 disabled:cursor-wait disabled:opacity-78"
        >
          <span
            className="absolute inset-0 z-0 transition-[background] duration-500"
            style={{ background: 'var(--btn-grad)' }}
            aria-hidden="true"
          />
          <span className="relative z-[2] inline-flex items-center justify-center gap-2 [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
            {submitting ? (
              <>
                <span
                  className="h-[15px] w-[15px] animate-spin rounded-full border-2 border-[#fff4e0]/30 border-t-[var(--gold-bright)] motion-reduce:animate-none"
                  aria-hidden="true"
                />
                {isLogin ? 'Opening Shrine...' : 'Sealing in Ash...'}
              </>
            ) : (
              <>
                {isLogin ? 'Expand Shrine' : 'Seal the Covenant'}
                <ArrowRightIcon className="h-[17px] w-[17px] transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </>
            )}
          </span>
        </button>
      </form>

      {/* Divider */}
      <div className="my-5 flex items-center gap-3 font-mono text-[0.62rem] tracking-[0.18em] text-[#7d6d64]">
        <span className="h-px flex-1 bg-[linear-gradient(90deg,transparent,var(--gold-border),transparent)]" />
        <span>OR INVOKE WITH</span>
        <span className="h-px flex-1 bg-[linear-gradient(90deg,transparent,var(--gold-border),transparent)]" />
      </div>

      {/* Quick-auth buttons */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => handleQuickAuth('Google')}
          aria-label="Continue with Google"
          className="inline-flex items-center justify-center gap-1.5 border border-[var(--gold-border)]/45 bg-[rgba(212,166,87,0.04)] px-2 py-2.5 text-[0.78rem] font-medium text-[#e6d7c5] transition-[border-color,background,color,transform] duration-200 hover:-translate-y-px hover:border-[var(--gold-bright)] hover:bg-[var(--accent-soft)] hover:text-[#fff6ea]"
        >
          <GoogleIcon className="h-4 w-4" />
          <span>Google</span>
        </button>
        <button
          type="button"
          onClick={() => handleQuickAuth('GitHub')}
          aria-label="Continue with GitHub"
          className="inline-flex items-center justify-center gap-1.5 border border-[var(--gold-border)]/45 bg-[rgba(212,166,87,0.04)] px-2 py-2.5 text-[0.78rem] font-medium text-[#e6d7c5] transition-[border-color,background,color,transform] duration-200 hover:-translate-y-px hover:border-[var(--gold-bright)] hover:bg-[var(--accent-soft)] hover:text-[#fff6ea]"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>GitHub</span>
        </button>
        <button
          type="button"
          onClick={() => handleQuickAuth('Discord')}
          aria-label="Continue with Discord"
          className="inline-flex items-center justify-center gap-1.5 border border-[var(--gold-border)]/45 bg-[rgba(212,166,87,0.04)] px-2 py-2.5 text-[0.78rem] font-medium text-[#e6d7c5] transition-[border-color,background,color,transform] duration-200 hover:-translate-y-px hover:border-[var(--gold-bright)] hover:bg-[var(--accent-soft)] hover:text-[#fff6ea]"
        >
          <DiscordIcon className="h-4 w-4" />
          <span>Discord</span>
        </button>
      </div>

      <p className="mt-5 text-center text-[0.83rem] text-[#b8a89d]">
        {isLogin ? (
          <>
            No vow inscribed?{' '}
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className="font-semibold tracking-[0.02em] text-[var(--gold-bright)] hover:underline"
            >
              Swear Covenant
            </button>
          </>
        ) : (
          <>
            Already marked?{' '}
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="font-semibold tracking-[0.02em] text-[var(--gold-bright)] hover:underline"
            >
              Return to Shrine
            </button>
          </>
        )}
      </p>
    </div>
  )
}
