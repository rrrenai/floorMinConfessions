import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase, type DailyEntry } from "./lib/supabase";

const calendarDates = [
  ["DEC", "12", "SAT"],
  ["DEC", "13", "SUN"],
  ["DEC", "14", "MON"],
  ["DEC", "15", "TUE"],
  ["DEC", "16", "WED"],
  ["DEC", "17", "THU"],
  ["DEC", "18", "FRI"],
  ["DEC", "19", "SAT"],
  ["DEC", "20", "SUN"],
  ["DEC", "21", "MON"],
  ["DEC", "22", "TUE"],
  ["DEC", "23", "WED"],
  ["DEC", "24", "THU"],
  ["DEC", "25", "FRI"],
  ["DEC", "26", "SAT"],
  ["DEC", "27", "SUN"],
  ["DEC", "28", "MON"],
  ["DEC", "29", "TUE"],
  ["DEC", "30", "WED"],
  ["DEC", "31", "THU"],
  ["JAN", "01", "FRI"],
  ["JAN", "02", "SAT"],
  ["JAN", "03", "SUN"],
  ["JAN", "04", "MON"],
  ["JAN", "05", "TUE"],
  ["JAN", "06", "WED"],
  ["JAN", "07", "THU"],
  ["JAN", "08", "FRI"],
  ["JAN", "09", "SAT"],
  ["JAN", "10", "SUN"],
  ["JAN", "11", "MON"],
  ["JAN", "12", "TUE"],
  ["JAN", "13", "WED"],
  ["JAN", "14", "THU"],
  ["JAN", "15", "FRI"],
  ["JAN", "16", "SAT"],
] as const;

type CalendarDate = (typeof calendarDates)[number];

function getDateSlug([month, day]: CalendarDate) {
  return `${month.toLowerCase()}-${day}`;
}

function getDateFromHash(): CalendarDate | null {
  const match = window.location.hash.match(/^#\/date\/(dec|jan)-(\d{2})$/);
  if (!match) return null;

  return (
    calendarDates.find((date) => getDateSlug(date) === `${match[1]}-${match[2]}`) ?? null
  );
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(getDateFromHash);
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signInPending, setSignInPending] = useState(false);
  const [dailyEntries, setDailyEntries] = useState<Record<string, DailyEntry>>({});
  const [entriesLoading, setEntriesLoading] = useState(false);
  const [entriesError, setEntriesError] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => setSelectedDate(getDateFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setAuthError(error.message);
        setSession(data.session);
        setAuthLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setAuthError(error instanceof Error ? error.message : "Could not check your login.");
        setAuthLoading(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client || !session) {
      setDailyEntries({});
      setEntriesLoading(false);
      setEntriesError(null);
      return;
    }

    let active = true;
    const loadEntries = async (showLoading = false) => {
      if (showLoading) setEntriesLoading(true);
      const { data, error } = await client
        .from("daily_entries")
        .select("date_slug, video_path, spotify_url, daily_question, revealed_at, owner_id");

      if (!active) return;
      if (error) {
        setEntriesError(error.message);
      } else {
        setEntriesError(null);
        setDailyEntries(Object.fromEntries(data.map((entry) => [entry.date_slug, entry])));
      }
      if (showLoading) setEntriesLoading(false);
    };

    void loadEntries(true).catch((error: unknown) => {
      if (!active) return;
      setEntriesError(error instanceof Error ? error.message : "Could not load daily entries.");
      setEntriesLoading(false);
    });
    const refreshTimer = window.setInterval(() => {
      void loadEntries().catch((error: unknown) => {
        if (!active) return;
        setEntriesError(error instanceof Error ? error.message : "Could not load daily entries.");
      });
    }, 60_000);

    return () => {
      active = false;
      window.clearInterval(refreshTimer);
    };
  }, [session]);

  const selectedEntry = selectedDate ? dailyEntries[getDateSlug(selectedDate)] : undefined;
  const selectedVideoPath = selectedEntry?.video_path;

  useEffect(() => {
    if (!supabase || !session || !selectedVideoPath) {
      setVideoUrl(null);
      setVideoError(null);
      return;
    }

    let active = true;
    setVideoUrl(null);
    setVideoError(null);
    supabase.storage
      .from("daily-videos")
      .createSignedUrl(selectedVideoPath, 3600)
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setVideoError(error.message);
          return;
        }
        setVideoUrl(data.signedUrl);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setVideoError(error instanceof Error ? error.message : "Could not load this video.");
      });

    return () => {
      active = false;
    };
  }, [selectedVideoPath, session]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedDate]);

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;

    setSignInPending(true);
    setAuthError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setAuthError(error.message);
      else setPassword("");
    } catch (error: unknown) {
      setAuthError(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setSignInPending(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    setAuthError(null);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setAuthError(error.message);
    } catch (error: unknown) {
      setAuthError(error instanceof Error ? error.message : "Could not sign out.");
    }
  };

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
          {session && (
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full border border-violet-200/20 px-4 py-2 text-[0.65rem] uppercase tracking-[0.16em] text-violet-100/65 transition-colors hover:border-cyan-100/50 hover:text-white"
            >
              Sign out
            </button>
          )}
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {!isSupabaseConfigured && (
          <section className="mx-auto max-w-xl px-5 py-24 text-center">
            <h1 className="text-2xl font-light">Supabase setup needed</h1>
            <p className="mt-4 text-sm leading-6 text-violet-100/60">
              Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your local environment and GitHub
              Actions variables to enable sign-in.
            </p>
          </section>
        )}

        {isSupabaseConfigured && authLoading && (
          <p className="px-5 py-24 text-center text-sm text-violet-100/60">Checking your login…</p>
        )}

        {isSupabaseConfigured && !authLoading && !session && (
          <section className="mx-auto max-w-md px-5 py-24">
            <form
              onSubmit={handleSignIn}
              className="rounded-2xl border border-violet-200/20 bg-violet-200/[0.04] p-7 shadow-[0_24px_80px_rgba(5,0,14,.4)]"
            >
              <p className="text-[0.65rem] uppercase tracking-[0.24em] text-violet-100/50">
                Private access
              </p>
              <h1 className="mt-3 text-3xl font-light">Sign in</h1>
              <label className="mt-8 block text-sm text-violet-100/70" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-lg border border-violet-200/20 bg-[#0b0315] px-4 py-3 text-white outline-none focus:border-cyan-100/60"
              />
              <label className="mt-5 block text-sm text-violet-100/70" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-lg border border-violet-200/20 bg-[#0b0315] px-4 py-3 text-white outline-none focus:border-cyan-100/60"
              />
              {authError && (
                <p className="mt-4 text-sm text-rose-200" role="alert">
                  {authError}
                </p>
              )}
              <button
                type="submit"
                disabled={signInPending}
                className="mt-7 w-full rounded-lg border border-cyan-100/40 bg-violet-200/[0.08] px-4 py-3 text-sm text-white transition-colors hover:bg-violet-200/[0.14] disabled:cursor-wait disabled:opacity-60"
              >
                {signInPending ? "Signing in…" : "Sign in"}
              </button>
            </form>
          </section>
        )}

        {session && (
          <>
            {authError && (
              <p className="mx-auto max-w-7xl px-5 pt-6 text-sm text-rose-200" role="alert">
                {authError}
              </p>
            )}
            {entriesError && (
              <p className="mx-auto max-w-7xl px-5 pt-6 text-sm text-rose-200" role="alert">
                Could not load the reveal schedule: {entriesError}
              </p>
            )}
            {entriesLoading && (
              <p className="mx-auto max-w-7xl px-5 pt-6 text-sm text-violet-100/50">
                Checking the reveal schedule…
              </p>
            )}
        {!selectedDate && (
          <section
            id="calendar"
            className="mx-auto w-full max-w-7xl px-5 pb-24 pt-12 sm:px-8 lg:px-12 lg:pt-16"
          >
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
                {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((weekday) => (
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
                {calendarDates.map((date, index) => {
                  const [month, day, weekday] = date;
                  const dateSlug = getDateSlug(date);
                  const revealed = Boolean(dailyEntries[dateSlug]);
                  return (
                    <a
                      key={dateSlug}
                      href={revealed ? `#/date/${dateSlug}` : undefined}
                      aria-disabled={!revealed}
                      className={`group relative min-h-24 overflow-visible rounded-lg border p-2 transition-all duration-500 hover:z-20 sm:min-h-40 sm:rounded-[0.85rem] sm:p-4 ${
                        revealed
                          ? "date-card-shine border-violet-200/30 bg-[linear-gradient(145deg,rgba(139,92,246,.13),rgba(255,255,255,.025))] shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_12px_35px_rgba(5,0,14,.25)] hover:-translate-y-1 hover:border-cyan-100/55 hover:bg-violet-200/[0.1] hover:shadow-[0_0_0_1px_rgba(165,243,252,.08),0_0_38px_rgba(139,92,246,.28)]"
                          : "cursor-default border-violet-200/10 bg-[#170728]/45 text-violet-100/30 grayscale-[.65]"
                      }`}
                    >
                    {revealed && (
                      <>
                        <span
                          className="date-orbit pointer-events-none absolute -inset-x-[12%] -inset-y-[18%] z-10 rounded-[50%] border border-cyan-100/0 opacity-0 transition-opacity duration-300 group-hover:border-cyan-100/10 group-hover:opacity-100"
                          aria-hidden="true"
                          style={{ "--orbit-delay": `${Math.random() * -9}s` } as CSSProperties}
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
                          style={{ "--orbit-delay": `${Math.random() * -12}s` } as CSSProperties}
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
                      <span className="text-[0.5rem] font-medium tracking-[0.08em] text-violet-100/65 sm:text-[0.62rem] sm:tracking-[0.26em]">
                        {month}
                      </span>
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
                    <span className="relative mt-4 block text-2xl font-light tracking-[-0.04em] text-white/95 sm:mt-6 sm:text-4xl">
                      {day}
                    </span>
                    <div className="absolute inset-x-2 bottom-2 flex items-end justify-between sm:inset-x-4 sm:bottom-4">
                      <span className="hidden text-[0.58rem] tracking-[0.22em] text-violet-100/35 sm:inline">
                        {weekday}
                      </span>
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
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {selectedDate && (
          <section
            id="daily-page"
            className="relative border-y border-violet-200/10 bg-[#09010f]/35 px-5 py-24 shadow-[inset_0_30px_80px_rgba(7,0,14,.3)] sm:px-8 lg:px-12 lg:py-32"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_30%,rgba(255,255,255,.8)_0_1px,transparent_1.5px),radial-gradient(circle_at_75%_72%,rgba(196,181,253,.8)_0_1px,transparent_1.4px)] [background-size:220px_190px,280px_240px]"
              aria-hidden="true"
            />
            <div className="mx-auto w-full max-w-7xl">
              <div className="mb-10">
                <p className="text-[0.65rem] uppercase tracking-[0.24em] text-cyan-100/60">
                  {selectedDate[2]} · {selectedDate[0]}
                </p>
                <h1 className="mt-3 text-3xl font-light tracking-wide text-white sm:text-5xl">
                  {selectedDate[0] === "DEC" ? "December" : "January"} {Number(selectedDate[1])}
                </h1>
              </div>
              <div className="mb-10 flex justify-end">
                <a
                  href="#calendar"
                  className="w-fit rounded-full border border-violet-200/25 bg-violet-200/[0.035] px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.2em] text-violet-100/60 backdrop-blur-md transition-all duration-300 hover:border-cyan-100/60 hover:text-white hover:shadow-[0_0_26px_rgba(139,92,246,.3)]"
                >
                  Back to calendar
                </a>
              </div>

              {entriesError ? (
                <p
                  className="rounded-xl border border-rose-200/20 bg-rose-200/[0.04] p-6 text-sm text-rose-100"
                  role="alert"
                >
                  Could not load this date: {entriesError}
                </p>
              ) : entriesLoading ? (
                <p className="rounded-xl border border-violet-200/15 bg-violet-200/[0.03] p-6 text-sm text-violet-100/60">
                  Checking this day’s reveal status…
                </p>
              ) : !selectedEntry ? (
                <p className="rounded-xl border border-violet-200/15 bg-violet-200/[0.03] p-6 text-sm text-violet-100/60">
                  This day has not been revealed yet. Come back at its scheduled time.
                </p>
              ) : (
                <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]">
                  <article className="overflow-hidden rounded-2xl border border-violet-200/20 bg-violet-200/[0.04] p-3 shadow-[0_24px_80px_rgba(5,0,14,.4)] backdrop-blur-sm">
                    <div className="overflow-hidden rounded-xl border border-violet-200/10 bg-[#090111]">
                      {videoError ? (
                        <p className="p-8 text-sm text-rose-100" role="alert">
                          Could not load this video: {videoError}
                        </p>
                      ) : videoUrl ? (
                        <video
                          className="aspect-video w-full"
                          controls
                          playsInline
                          preload="metadata"
                          src={videoUrl}
                        >
                          Your browser does not support video playback.
                        </video>
                      ) : (
                        <p className="p-8 text-sm text-violet-100/60">Loading video…</p>
                      )}
                    </div>
                  </article>

                  <div className="grid gap-4">
                    <article className="rounded-2xl border border-violet-200/20 bg-violet-200/[0.04] p-6 shadow-[0_18px_55px_rgba(5,0,14,.28)]">
                      <p className="text-[0.65rem] uppercase tracking-[0.22em] text-white/45">
                        Listen
                      </p>
                      {selectedEntry.spotify_url ? (
                        <a
                          href={selectedEntry.spotify_url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex rounded-full border border-emerald-300/30 px-5 py-3 text-sm text-emerald-100 transition-colors hover:border-emerald-200/70 hover:text-white"
                        >
                          Open Spotify
                        </a>
                      ) : (
                        <p className="mt-5 text-sm text-white/45">No song added for this date.</p>
                      )}
                    </article>

                    <article className="rounded-2xl border border-violet-200/20 bg-violet-200/[0.04] p-6 shadow-[0_18px_55px_rgba(5,0,14,.28)]">
                      <p className="text-[0.65rem] uppercase tracking-[0.22em] text-white/45">
                        Question of the day
                      </p>
                      <p className="mt-5 whitespace-pre-wrap text-lg leading-relaxed text-white/85">
                        {selectedEntry.daily_question}
                      </p>
                    </article>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
          </>
        )}
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-9 text-[0.65rem] uppercase tracking-[0.2em] text-violet-100/30 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>8 Minute Confession · A 36-day transmission</span>
        <span>Made for moments of wonder</span>
      </footer>
    </div>
  );
}
