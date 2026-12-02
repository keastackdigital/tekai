import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkVideoUrl } from '../lib/utils';
import { ArrowRight, LinkIcon, UploadIcon, WarningIcon } from './Icons';

export function VideoImport() {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  function submit(e: FormEvent) {
    e.preventDefault();
    const check = checkVideoUrl(url);
    if (!check.ok) {
      setError(check.message ?? 'That link is not valid.');
      return;
    }
    setError(null);
    navigate(`/analyze?url=${encodeURIComponent(url.trim())}`);
  }

  return (
    <section className="import-hero" aria-labelledby="import-heading">
      <div className="import-hero-inner">
        <span className="eyebrow" style={{ color: 'var(--accent)' }}>
          Video → Lesson
        </span>
        <h1 id="import-heading">
          Turn what you watch into <em>what you learn.</em>
        </h1>
        <p className="lede">
          Share a football video. Let TekAI break it down. Take your game further.
        </p>

        <form className="import-form" onSubmit={submit} noValidate>
          <div className="input-wrap">
            <span className="input-icon">
              <LinkIcon size={16} />
            </span>
            <label htmlFor="import-url" className="sr-only">
              Video link
            </label>
            <input
              id="import-url"
              className={`input${error ? ' invalid' : ''}`}
              placeholder="Paste a TikTok, Instagram or YouTube link"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              inputMode="url"
              autoComplete="off"
            />
          </div>
          <button className="btn btn-primary" type="submit">
            Analyse video <ArrowRight size={16} />
          </button>
        </form>

        {error && (
          <p className="field-error" role="alert">
            <WarningIcon size={13} /> {error}
          </p>
        )}

        <div className="import-meta">
          <span className="trust">
            <UploadIcon size={13} /> or{' '}
            <button
              type="button"
              style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: 3 }}
              onClick={() => navigate('/analyze?mode=upload')}
            >
              upload a video file
            </button>
          </span>
          <span className="trust">
            <span className="dot" /> Demonstration engine — no real footage is analysed
          </span>
        </div>
      </div>
    </section>
  );
}
