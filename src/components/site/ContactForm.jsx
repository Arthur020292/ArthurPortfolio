import { useEffect, useRef, useState } from 'react';

const labelClass = 'text-[0.8rem] font-medium text-muted';
const fieldClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-[0.95rem] text-fg outline-none transition-colors placeholder:text-subtle focus:border-fg';

export function ContactForm() {
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim();
  const [formState, setFormState] = useState({
    company: '',
    email: '',
    message: '',
    name: '',
  });
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitState, setSubmitState] = useState({
    message: '',
    status: 'idle',
  });
  const turnstileContainerRef = useRef(null);
  const turnstileWidgetIdRef = useRef(null);
  const isSubmitting = submitState.status === 'submitting';
  const requiresTurnstile = Boolean(turnstileSiteKey);
  const isSubmitDisabled = isSubmitting || (requiresTurnstile && !turnstileToken);

  useEffect(() => {
    if (
      !turnstileSiteKey ||
      typeof window === 'undefined' ||
      !turnstileContainerRef.current
    ) {
      return undefined;
    }

    const renderWidget = () => {
      if (
        !window.turnstile ||
        !turnstileContainerRef.current ||
        turnstileWidgetIdRef.current !== null
      ) {
        return;
      }

      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        callback: (token) => setTurnstileToken(token),
        'error-callback': () => setTurnstileToken(''),
        'expired-callback': () => setTurnstileToken(''),
        sitekey: turnstileSiteKey,
      });
    };

    const existingScript = document.querySelector(
      'script[data-portfolio-turnstile="true"]'
    );

    if (existingScript) {
      if (window.turnstile) {
        renderWidget();
      } else {
        existingScript.addEventListener('load', renderWidget, { once: true });
      }
    } else {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.defer = true;
      script.dataset.portfolioTurnstile = 'true';
      script.addEventListener('load', renderWidget, { once: true });
      document.head.appendChild(script);
    }

    return () => {
      setTurnstileToken('');

      if (turnstileWidgetIdRef.current !== null && window.turnstile?.remove) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [turnstileSiteKey]);

  function resetTurnstile() {
    setTurnstileToken('');

    if (turnstileWidgetIdRef.current !== null && window.turnstile?.reset) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitState({
      message: '',
      status: 'submitting',
    });

    try {
      const response = await fetch('/api/contact', {
        body: JSON.stringify({
          ...formState,
          turnstileToken,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'POST',
      });

      const result = await response.json();

      if (!response.ok) {
        if (requiresTurnstile) {
          resetTurnstile();
        }

        setSubmitState({
          message: result.message || 'I could not send your message right now.',
          status: 'error',
        });
        return;
      }

      setFormState({
        company: '',
        email: '',
        message: '',
        name: '',
      });
      if (requiresTurnstile) {
        resetTurnstile();
      }
      setSubmitState({
        message: result.message || 'Thanks, your message has been sent.',
        status: 'success',
      });
    } catch {
      if (requiresTurnstile) {
        resetTurnstile();
      }

      setSubmitState({
        message: 'I could not send your message right now. Please try again later.',
        status: 'error',
      });
    }
  }

  return (
        <form aria-busy={isSubmitting} className="grid gap-4" onSubmit={handleSubmit}>
          <div aria-hidden="true" className="hidden">
            <label className="block">
              Company
              <input
                autoComplete="off"
                name="company"
                onChange={(event) =>
                  setFormState((current) => ({
                    ...current,
                    company: event.target.value,
                  }))
                }
                tabIndex={-1}
                type="text"
                value={formState.company}
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
          <label className="grid gap-2">
            <span className={labelClass}>Name</span>
            <input
              autoComplete="name"
              className={fieldClass}
              name="name"
              onChange={(event) =>
                setFormState((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
              placeholder="Your name"
              required
              type="text"
              value={formState.name}
            />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Email</span>
            <input
              autoComplete="email"
              className={fieldClass}
              name="email"
              onChange={(event) =>
                setFormState((current) => ({
                  ...current,
                  email: event.target.value,
                }))
              }
              placeholder="you@company.com"
              required
              type="email"
              value={formState.email}
            />
          </label>
          </div>
          <label className="grid gap-2">
            <span className={labelClass}>Message</span>
            <textarea
              className={`${fieldClass} min-h-36 resize-y`}
              name="message"
              onChange={(event) =>
                setFormState((current) => ({
                  ...current,
                  message: event.target.value,
                }))
              }
              placeholder="A quick overview of what you're building, where you need help, and what timeline you're working with."
              required
              value={formState.message}
            />
          </label>

          {requiresTurnstile ? (
            <div className="mt-1">
              <div ref={turnstileContainerRef} />
            </div>
          ) : null}

          <div className="mt-1">
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-fg px-5 py-3 text-[0.92rem] font-semibold text-bg transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60 max-[560px]:w-full"
              disabled={isSubmitDisabled}
              type="submit"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>

            {requiresTurnstile && !turnstileToken ? (
              <p className="mt-3 text-[0.88rem] text-muted">
                Complete the security check before sending your message.
              </p>
            ) : null}

            <p
              aria-atomic="true"
              aria-live="polite"
              className={`mt-3 text-[0.9rem] ${
                submitState.status === 'error' ? 'text-red-600 dark:text-red-400' : 'text-muted'
              }`}
              role={submitState.status === 'error' ? 'alert' : 'status'}
            >
              {submitState.message}
            </p>
          </div>
        </form>
  );
}
