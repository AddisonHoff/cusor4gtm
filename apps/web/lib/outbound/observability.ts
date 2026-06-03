export function captureException(error: unknown, context?: Record<string, unknown>) {
  if (process.env.SENTRY_DSN) {
    console.error("[Sentry]", error, context);
  }
}

export function trackEvent(
  event: string,
  properties?: Record<string, unknown>
) {
  if (process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    console.info("[PostHog]", event, properties);
  }
}
