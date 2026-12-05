import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/state';
import { categories } from '../data/categories';
import { categoryById } from '../data/categories';
import { formatShortDate } from '../lib/utils';
import type { Difficulty, Theme } from '../types';
import { CheckIcon, InfoIcon, MoonIcon, SparkIcon, SunIcon, UserIcon, ZapIcon } from '../components/Icons';

const positions = ['Goalkeeper', 'Centre-back', 'Full-back', 'Defensive midfielder', 'Central midfielder', 'Attacking midfielder', 'Winger', 'Striker'];
const levels: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

export function Profile() {
  const { state, savedEntries, savedLessons, recentAnalyses, updateProfile, updatePreferences, resetDemo } = useApp();
  const [form, setForm] = useState(state.profile);
  const [confirmReset, setConfirmReset] = useState(false);

  const categoryCounts = categories
    .map((c) => ({
      ...c,
      count: savedLessons.filter(({ lesson }) => lesson.category === c.id).length,
    }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);

  const topCategory = categoryCounts[0] ?? categoryById('dribbling');

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <h1 className="h1">Profile & settings</h1>
          <p className="lede" style={{ marginTop: 8 }}>
            Your player profile shapes how TekAI frames lessons. Everything here is stored in this browser.
          </p>
        </div>
      </div>

      <section className="card profile-head">
        <span className="avatar avatar-lg">{initials(state.profile.name)}</span>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h2 className="h2" style={{ fontSize: 22 }}>
            {state.profile.name}
          </h2>
          <p className="tiny muted">
            @{state.profile.username} · {state.profile.position} · {state.profile.level}
          </p>
          <div className="chip-row" style={{ marginTop: 10 }}>
            <span className="badge badge-outline">{state.profile.club}</span>
            <span className="badge badge-accent">{savedEntries.length} saved lessons</span>
            <span className="badge badge-outline">{recentAnalyses.length} analyses</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="tiny muted">Member since</span>
          <p style={{ fontWeight: 600, marginTop: 4 }}>{formatShortDate(new Date().toISOString())}</p>
          <p className="tiny muted">Demo workspace</p>
        </div>
      </section>

      <div className="lesson-detail-grid" style={{ marginTop: 22 }}>
        <div className="stack" style={{ gap: 18 }}>
          <section className="card">
            <div className="row" style={{ gap: 8, marginBottom: 16 }}>
              <UserIcon size={16} style={{ color: 'var(--accent)' }} />
              <h2 className="h3">Player information</h2>
            </div>
            <form
              className="profile-form"
              onSubmit={(e) => {
                e.preventDefault();
                updateProfile(form);
              }}
            >
              <div className="field">
                <label className="field-label" htmlFor="name">
                  Full name
                </label>
                <input
                  id="name"
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  maxLength={60}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="username">
                  Username
                </label>
                <input
                  id="username"
                  className="input"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value.replace(/[^a-zA-Z0-9_]/g, '') })}
                  maxLength={24}
                />
                <span className="field-hint">Letters, numbers and underscores.</span>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="position">
                  Position
                </label>
                <select
                  id="position"
                  className="select"
                  value={form.position}
                  onChange={(e) => setForm({ ...form, position: e.target.value })}
                >
                  {positions.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="level">
                  Current level
                </label>
                <select
                  id="level"
                  className="select"
                  value={form.level}
                  onChange={(e) => setForm({ ...form, level: e.target.value as Difficulty })}
                >
                  {levels.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="club">
                  Team or club
                </label>
                <input
                  id="club"
                  className="input"
                  value={form.club}
                  onChange={(e) => setForm({ ...form, club: e.target.value })}
                  maxLength={40}
                  placeholder="Optional"
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="goal">
                  Development goal
                </label>
                <input
                  id="goal"
                  className="input"
                  value={form.goal}
                  onChange={(e) => setForm({ ...form, goal: e.target.value })}
                  maxLength={90}
                  placeholder="e.g. Beat my marker consistently in 1v1s"
                />
              </div>
              <div className="row" style={{ gridColumn: '1 / -1' }}>
                <button type="submit" className="btn btn-primary">
                  Save changes
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setForm(state.profile)}>
                  Reset
                </button>
              </div>
            </form>
          </section>

          <section className="card">
            <div className="row" style={{ gap: 8, marginBottom: 6 }}>
              <SparkIcon size={16} style={{ color: 'var(--accent)' }} />
              <h2 className="h3">Preferences</h2>
            </div>

            <div className="switch-row">
              <div>
                <h4>Appearance</h4>
                <p>TekAI is designed dark. Light mode is available for bright environments.</p>
              </div>
              <div className="segmented">
                {(['dark', 'light'] as Theme[]).map((t) => (
                  <button
                    key={t}
                    className={state.preferences.theme === t ? 'active' : ''}
                    onClick={() => updatePreferences({ theme: t })}
                  >
                    {t === 'dark' ? <MoonIcon size={13} /> : <SunIcon size={13} />} {t === 'dark' ? 'Dark' : 'Light'}
                  </button>
                ))}
              </div>
            </div>

            <div className="switch-row">
              <div>
                <h4>Weekly lesson target</h4>
                <p>Used for the activity bar on your dashboard.</p>
              </div>
              <div className="row" style={{ gap: 6 }}>
                {[2, 3, 5].map((n) => (
                  <button
                    key={n}
                    className={`chip${state.preferences.weeklyTarget === n ? ' active' : ''}`}
                    onClick={() => updatePreferences({ weeklyTarget: n })}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="switch-row">
              <div>
                <h4>Auto-save new analyses</h4>
                <p>Add every completed lesson straight into your library.</p>
              </div>
              <button
                className={`switch${state.preferences.autoSave ? ' on' : ''}`}
                role="switch"
                aria-checked={state.preferences.autoSave}
                aria-label="Auto-save new analyses"
                onClick={() => updatePreferences({ autoSave: !state.preferences.autoSave })}
              />
            </div>

            <div className="switch-row">
              <div>
                <h4>Reduce motion</h4>
                <p>Turns off page transitions and scanning animations.</p>
              </div>
              <button
                className={`switch${state.preferences.reducedMotion ? ' on' : ''}`}
                role="switch"
                aria-checked={state.preferences.reducedMotion}
                aria-label="Reduce motion"
                onClick={() => updatePreferences({ reducedMotion: !state.preferences.reducedMotion })}
              />
            </div>
          </section>
        </div>

        <aside className="side-panel">
          <div className="card">
            <h2 className="h3" style={{ fontSize: 15 }}>
              Learning activity
            </h2>
            <div className="kv" style={{ marginTop: 8 }}>
              <span>Lessons saved</span>
              <span>{savedEntries.length}</span>
            </div>
            <div className="kv">
              <span>Favourites</span>
              <span>{savedEntries.filter((s) => s.favourite).length}</span>
            </div>
            <div className="kv">
              <span>Analyses run</span>
              <span>{recentAnalyses.length}</span>
            </div>
            <div className="kv">
              <span>Main focus</span>
              <span>{topCategory?.name}</span>
            </div>
            <div style={{ marginTop: 14 }}>
              <span className="field-label">This week</span>
              <div className="chip-row" style={{ marginTop: 8 }}>
                {weekdays.map((d, i) => {
                  const active = (new Date().getDay() + 6) % 7 >= i;
                  return (
                    <span
                      key={d}
                      className="badge"
                      style={{
                        background: active ? 'var(--accent-soft)' : 'var(--surface-3)',
                        color: active ? 'var(--accent)' : 'var(--muted-2)',
                      }}
                    >
                      {active ? <CheckIcon size={10} /> : d[0]}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="row" style={{ gap: 8, marginBottom: 8 }}>
              <ZapIcon size={15} style={{ color: 'var(--accent)' }} />
              <h2 className="h3" style={{ fontSize: 15 }}>
                AI connection
              </h2>
            </div>
            <p className="tiny" style={{ color: 'var(--text-soft)', lineHeight: 1.65 }}>
              The demonstration engine is active: lessons come from reviewed coaching templates. To connect a real
              video model, implement the analysis provider and supply keys through server-side environment variables
              — never in the client bundle.
            </p>
            <div className="badge badge-demo" style={{ marginTop: 10 }}>
              Demo provider
            </div>
          </div>

          <div className="card">
            <h2 className="h3" style={{ fontSize: 15 }}>
              Data
            </h2>
            <p className="tiny muted" style={{ marginTop: 8, lineHeight: 1.6 }}>
              Your profile, saved lessons and analyses live in this browser&apos;s local storage. Clearing it resets
              the sample workspace.
            </p>
            {confirmReset ? (
              <div className="stack" style={{ marginTop: 12, gap: 8 }}>
                <p className="tiny" style={{ color: 'var(--danger)' }}>
                  Reset the workspace and remove your saved lessons?
                </p>
                <div className="row">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      resetDemo();
                      setForm(state.profile);
                      setConfirmReset(false);
                    }}
                  >
                    Yes, reset
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button className="btn btn-subtle btn-sm" style={{ marginTop: 12 }} onClick={() => setConfirmReset(true)}>
                Reset workspace
              </button>
            )}
          </div>

          <div className="card" style={{ background: 'var(--surface-2)' }}>
            <div className="row" style={{ gap: 8 }}>
              <InfoIcon size={14} style={{ color: 'var(--muted)' }} />
              <span className="tiny muted">Signed in as {state.profile.username}</span>
            </div>
            <Link to="/library" className="btn btn-ghost btn-sm btn-block" style={{ marginTop: 12 }}>
              Go to my library
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
