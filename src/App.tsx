import type { CSSProperties } from 'react'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-hidden bg-[#10021f] text-white selection:bg-violet-200 selection:text-[#140322]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_8%,rgba(109,40,217,.34),transparent_34%),radial-gradient(ellipse_at_88%_38%,rgba(126,34,206,.24),transparent_30%),radial-gradient(ellipse_at_48%_90%,rgba(76,29,149,.32),transparent_42%),linear-gradient(180deg,#140326_0%,#0b0315_52%,#130323_100%)]" />
        <div className="absolute -left-48 top-24 h-[34rem] w-[34rem] rounded-full bg-fuchsia-500/10 blur-[130px]" />
        <div className="absolute -right-40 top-[35rem] h-[32rem] w-[32rem] rounded-full bg-violet-400/10 blur-[150px]" />
        <div className="absolute inset-0 opacity-55 [background-image:radial-gradient(circle_at_12%_18%,rgba(255,255,255,.9)_0_1px,transparent_1.5px),radial-gradient(circle_at_72%_28%,rgba(221,214,254,.8)_0_1px,transparent_1.4px),radial-gradient(circle_at_38%_74%,rgba(255,255,255,.75)_0_1px,transparent_1.3px),radial-gradient(circle_at_88%_84%,rgba(196,181,253,.8)_0_1px,transparent_1.5px)] [background-size:190px_170px,240px_210px,170px_230px,260px_190px]" />
        <div className="absolute left-1/2 top-72 h-[52rem] w-[52rem] -translate-x-1/2 rounded-full border border-violet-300/[0.06]" />
        <div className="absolute left-1/2 top-[25rem] h-[34rem] w-[72rem] -translate-x-1/2 rotate-[-12deg] rounded-[50%] border border-fuchsia-100/[0.055]" />
        <div className="absolute inset-0 opacity-[0.028] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:80px_80px]" />
      </div>

      <header className="relative z-10 border-b border-violet-200/15 bg-[#10021f]/60 shadow-[0_1px_35px_rgba(109,40,217,.12)] backdrop-blur-2xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <a
            href="#calendar"
            className="group flex items-center gap-3"
            aria-label="The Daily Orbit home"
          >
            <span>
              <span className="block text-[0.6rem] font-medium uppercase tracking-[0.34em] text-violet-200/55">
                December 12 — January 16
              </span>
              <span className="block text-sm font-semibold tracking-[0.2em] text-white/95">
                8 Minute Confession
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-3 rounded-full border border-violet-200/15 bg-violet-200/[0.04] px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-violet-100/60 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-200 opacity-60 shadow-[0_0_12px_rgba(165,243,252,.85)]" />
              <span className="relative m-auto h-1 w-1 rounded-full bg-white" />
            </span>
            Reveals daily at 8:00 AM PST
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        <section id="calendar" className="mx-auto w-full max-w-7xl px-5 pb-24 pt-12 sm:px-8 lg:px-12 lg:pt-16">
          <div className="relative mb-6 flex flex-wrap items-center justify-between gap-4 overflow-hidden border-y border-violet-200/15 bg-violet-200/[0.025] px-1 py-4">
            <span className="absolute left-0 top-0 h-px w-24 bg-gradient-to-r from-violet-300/80 to-transparent shadow-[0_0_10px_rgba(196,181,253,.6)]" />
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-violet-100/55">
              <span className="text-violet-300/80">⌖</span>
              Choose a date
            </p>
            <aside
              aria-label="Calendar status key"
              className="flex items-center gap-5 text-[0.62rem] uppercase tracking-[0.2em] text-violet-100/60"
            >
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rotate-45 border border-cyan-100 bg-cyan-100 shadow-[0_0_9px_rgba(165,243,252,.9)]" />
                Revealed
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rotate-45 border border-violet-200/35" />
                Unrevealed
              </span>
            </aside>
          </div>

          <div className="pb-8">
            <div className="grid grid-cols-7 gap-1.5 sm:gap-3">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((weekday) => (
                <div
                  key={weekday}
                  className="pb-1 text-center text-[0.5rem] font-medium tracking-[0.08em] text-violet-100/35 sm:text-[0.58rem] sm:tracking-[0.24em]"
                >
                  {weekday}
                </div>
              ))}
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={`opening-space-${index}`}
                  className="min-h-24 rounded-lg border border-dashed border-violet-200/[0.045] bg-violet-200/[0.012] sm:min-h-40 sm:rounded-[0.85rem]"
                  aria-hidden="true"
                />
              ))}
            {[
              ['DEC', '12', 'SAT', true],
              ['DEC', '13', 'SUN', true],
              ['DEC', '14', 'MON', true],
              ['DEC', '15', 'TUE', true],
              ['DEC', '16', 'WED', true],
              ['DEC', '17', 'THU', true],
              ['DEC', '18', 'FRI', false],
              ['DEC', '19', 'SAT', false],
              ['DEC', '20', 'SUN', false],
              ['DEC', '21', 'MON', false],
              ['DEC', '22', 'TUE', false],
              ['DEC', '23', 'WED', false],
              ['DEC', '24', 'THU', false],
              ['DEC', '25', 'FRI', false],
              ['DEC', '26', 'SAT', false],
              ['DEC', '27', 'SUN', false],
              ['DEC', '28', 'MON', false],
              ['DEC', '29', 'TUE', false],
              ['DEC', '30', 'WED', false],
              ['DEC', '31', 'THU', false],
              ['JAN', '01', 'FRI', false],
              ['JAN', '02', 'SAT', false],
              ['JAN', '03', 'SUN', false],
              ['JAN', '04', 'MON', false],
              ['JAN', '05', 'TUE', false],
              ['JAN', '06', 'WED', false],
              ['JAN', '07', 'THU', false],
              ['JAN', '08', 'FRI', false],
              ['JAN', '09', 'SAT', false],
              ['JAN', '10', 'SUN', false],
              ['JAN', '11', 'MON', false],
              ['JAN', '12', 'TUE', false],
              ['JAN', '13', 'WED', false],
              ['JAN', '14', 'THU', false],
              ['JAN', '15', 'FRI', false],
              ['JAN', '16', 'SAT', false],
            ].map(([month, day, weekday, revealed], index) => (
              <a
                key={`${month}-${day}`}
                href={revealed ? '#daily-preview' : undefined}
                aria-disabled={!revealed}
                className={`group relative min-h-24 overflow-visible rounded-lg border p-2 transition-all duration-500 hover:z-20 sm:min-h-40 sm:rounded-[0.85rem] sm:p-4 ${
                  revealed
                    ? 'date-card-shine border-violet-200/30 bg-[linear-gradient(145deg,rgba(139,92,246,.13),rgba(255,255,255,.025))] shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_12px_35px_rgba(5,0,14,.25)] hover:-translate-y-1 hover:border-cyan-100/55 hover:bg-violet-200/[0.1] hover:shadow-[0_0_0_1px_rgba(165,243,252,.08),0_0_38px_rgba(139,92,246,.28)]'
                    : 'cursor-default border-violet-200/10 bg-[#170728]/45 text-violet-100/30 grayscale-[.65]'
                }`}
              >
                {revealed && (
                  <>
                <span
                  className="date-orbit pointer-events-none absolute -inset-x-[12%] -inset-y-[18%] z-10 rounded-[50%] border border-cyan-100/0 opacity-0 transition-opacity duration-300 group-hover:border-cyan-100/10 group-hover:opacity-100"
                  aria-hidden="true"
                  style={{ '--orbit-delay': `${Math.random() * -9}s` } as CSSProperties}
                >
                  <span className="date-electron-track absolute inset-0">
                    <span className="date-electron absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-cyan-100 shadow-[0_0_8px_2px_rgba(165,243,252,.85)]" />
                  </span>
                  <span className="date-electron-track-opposite absolute inset-0">
                    <span className="date-electron-opposite absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet-100 shadow-[0_0_8px_2px_rgba(221,214,254,.7)]" />
                  </span>
                </span>
                <span
                  className="date-orbit-reverse pointer-events-none absolute -inset-x-[8%] -inset-y-[13%] z-10 rounded-[50%] border border-violet-200/0 opacity-0 transition-opacity duration-300 group-hover:border-violet-200/[0.08] group-hover:opacity-100"
                  aria-hidden="true"
                  style={{ '--orbit-delay': `${Math.random() * -12}s` } as CSSProperties}
                >
                  <span className="date-electron-track-slow absolute inset-0">
                    <span className="date-electron-slow absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-white shadow-[0_0_7px_2px_rgba(255,255,255,.75)]" />
                  </span>
                  <span className="date-electron-track-slow-opposite absolute inset-0">
                    <span className="date-electron-slow-opposite absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-fuchsia-100 shadow-[0_0_6px_2px_rgba(250,232,255,.65)]" />
                  </span>
                </span>
                  </>
                )}
                <span className="absolute right-3 top-10 h-10 w-10 rounded-full border border-violet-200/[0.06]" />
                <span className="absolute right-6 top-[3.25rem] h-4 w-4 rounded-full border border-violet-200/[0.08]" />
                <div className="flex items-start justify-between">
                  <span className="text-[0.5rem] font-medium tracking-[0.08em] text-violet-100/65 sm:text-[0.62rem] sm:tracking-[0.26em]">{month}</span>
                  {revealed ? (
                    <span className="h-1.5 w-1.5 rotate-45 bg-cyan-100 shadow-[0_0_9px_rgba(165,243,252,.9)]" />
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <rect x="5" y="10" width="14" height="10" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>
                  )}
                </div>
                <span className="relative mt-4 block text-2xl font-light tracking-[-0.04em] text-white/95 sm:mt-6 sm:text-4xl">{day}</span>
                <div className="absolute inset-x-2 bottom-2 flex items-end justify-between sm:inset-x-4 sm:bottom-4">
                  <span className="hidden text-[0.58rem] tracking-[0.22em] text-violet-100/35 sm:inline">{weekday}</span>
                  {revealed && (
                    <span className="translate-x-2 text-lg text-cyan-100/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-cyan-100/90">
                      →
                    </span>
                  )}
                </div>
                {revealed && (
                  <span className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-violet-300/0 blur-2xl transition-colors duration-500 group-hover:bg-violet-300/25" />
                )}
                <span className="sr-only">Day {index + 1}</span>
              </a>
            ))}
            </div>
          </div>
        </section>

        <section
          id="daily-preview"
          className="relative border-y border-violet-200/10 bg-[#09010f]/35 px-5 py-24 shadow-[inset_0_30px_80px_rgba(7,0,14,.3)] sm:px-8 lg:px-12 lg:py-32"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_30%,rgba(255,255,255,.8)_0_1px,transparent_1.5px),radial-gradient(circle_at_75%_72%,rgba(196,181,253,.8)_0_1px,transparent_1.4px)] [background-size:220px_190px,280px_240px]"
            aria-hidden="true"
          />
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-10 flex justify-end">
              <a
                href="#calendar"
                className="w-fit rounded-full border border-violet-200/25 bg-violet-200/[0.035] px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.2em] text-violet-100/60 backdrop-blur-md transition-all duration-300 hover:border-cyan-100/60 hover:text-white hover:shadow-[0_0_26px_rgba(139,92,246,.3)]"
              >
                Back to calendar
              </a>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]">
              <article className="group overflow-hidden rounded-2xl border border-violet-200/20 bg-violet-200/[0.04] p-3 shadow-[0_24px_80px_rgba(5,0,14,.4)] backdrop-blur-sm">
                <div className="relative grid min-h-[25rem] place-items-center overflow-hidden rounded-xl border border-violet-200/10 bg-[radial-gradient(circle_at_50%_42%,rgba(139,92,246,.32),transparent_23%),radial-gradient(circle_at_50%_42%,rgba(192,132,252,.12),transparent_44%),linear-gradient(145deg,#20062f,#090111)]">
                  <div className="absolute h-56 w-56 rounded-full border border-violet-200/10 shadow-[inset_-30px_-20px_70px_rgba(5,0,14,.8),0_0_70px_rgba(139,92,246,.16)]" />
                  <div className="absolute h-24 w-80 rotate-[-18deg] rounded-[50%] border border-violet-200/15" />
                  <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(120deg,transparent_20%,rgba(255,255,255,.12)_50%,transparent_80%)]" />
                  <button
                    type="button"
                    aria-label="Play featured video"
                    className="relative grid h-20 w-20 place-items-center rounded-full border border-cyan-100/50 bg-[#130521]/60 text-cyan-50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-cyan-100/80 hover:bg-violet-100/10 hover:shadow-[0_0_38px_rgba(165,243,252,.25)]"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6" aria-hidden="true">
                      <path d="m9 7 8 5-8 5V7Z" />
                    </svg>
                  </button>
                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between border-t border-white/15 pt-4">
                    <div>
                      <p className="text-[0.6rem] uppercase tracking-[0.22em] text-white/40">Watch</p>
                      <p className="mt-1 text-sm text-white/75">The featured story</p>
                    </div>
                    <span className="text-xs text-white/35">08:42</span>
                  </div>
                </div>
              </article>

              <div className="grid gap-4">
                <article className="rounded-2xl border border-violet-200/20 bg-violet-200/[0.04] p-6 shadow-[0_18px_55px_rgba(5,0,14,.28)] backdrop-blur-sm">
                  <div className="mb-7 flex items-center justify-between">
                    <p className="text-[0.65rem] uppercase tracking-[0.22em] text-white/45">Listen</p>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#1ed760] text-[#08150c]">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.45a.63.63 0 0 1-.86.21c-2.36-1.44-5.34-1.77-8.84-.97a.625.625 0 1 1-.28-1.22c3.83-.88 7.12-.5 9.77 1.12.3.18.4.57.21.86Zm1.23-2.73a.78.78 0 0 1-1.08.26c-2.7-1.66-6.82-2.14-10.02-1.17a.78.78 0 1 1-.46-1.5c3.66-1.1 8.2-.57 11.3 1.34.36.22.48.7.26 1.07Zm.1-2.84C14.67 8.96 9.33 8.78 6.24 9.72a.94.94 0 1 1-.54-1.8c3.55-1.08 9.46-.86 13.18 1.35a.94.94 0 0 1-.96 1.61Z" />
                      </svg>
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-lg border border-violet-100/20 bg-[radial-gradient(circle_at_38%_35%,#ddd6fe,#7c3aed_35%,#21043b_72%)] shadow-[0_0_25px_rgba(139,92,246,.22)]">
                      <span className="h-8 w-8 rounded-full border border-white/50 shadow-[0_0_14px_rgba(255,255,255,.22)]" />
                      <span className="absolute h-6 w-24 rotate-[-18deg] rounded-[50%] border border-white/20" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-lg font-medium">A song for the stars</p>
                      <p className="mt-1 text-sm text-white/45">The Daily Orbit</p>
                      <div className="mt-4 flex items-center gap-3">
                        <button
                          type="button"
                          aria-label="Play song"
                          className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#18032b] transition-shadow hover:shadow-[0_0_20px_rgba(255,255,255,.45)]"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-3.5 w-3.5" aria-hidden="true">
                            <path d="m9 7 8 5-8 5V7Z" />
                          </svg>
                        </button>
                        <div className="h-px flex-1 bg-white/15">
                          <div className="h-px w-1/3 bg-white/70" />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="group relative min-h-56 overflow-hidden rounded-2xl border border-violet-200/20 bg-violet-200/[0.04] p-6 shadow-[0_18px_55px_rgba(5,0,14,.28)] backdrop-blur-sm">
                  <p className="text-[0.65rem] uppercase tracking-[0.22em] text-white/45">
                    Question of the day
                  </p>
                  <div className="absolute inset-x-6 bottom-6 top-14 grid place-items-center rounded-xl border border-dashed border-violet-200/20 bg-[#0b0214]/30 text-center transition-all duration-500 group-hover:border-cyan-100/35 group-hover:bg-violet-200/[0.04] group-hover:shadow-[0_0_32px_rgba(139,92,246,.18)]">
                    <div>
                      <span className="mx-auto mb-3 grid h-9 w-9 place-items-center rounded-full border border-white/25 text-white/55 transition-colors group-hover:border-white/50 group-hover:text-white">
                        ?
                      </span>
                      <p className="text-sm text-white/55 group-hover:text-white/80">Click to reveal</p>
                      <p className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-white/25">
                        Take a moment first
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-9 text-[0.65rem] uppercase tracking-[0.2em] text-violet-100/30 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>8 Minute Confession · A 36-day transmission</span>
        <span>Made for moments of wonder</span>
      </footer>
    </div>
  )
}
