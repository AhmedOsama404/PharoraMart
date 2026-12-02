export const environment = {
  production: true,
  apiBaseUrl: 'https://localhost:44389/api/v1',
  useMockApi: false,
  // Public business identity (all frontend-bundled values are public by
  // definition — never put secrets here). The future dashboard owns the real
  // values; these defaults keep the storefront coherent until then.
  appName: 'Pharora',
  defaultLang: 'en' as const,
  defaultCurrency: 'USD' as const,
  supportEmail: 'support@pharora.example.com',
  whatsappNumber: '201001234567',
  contactMode: 'both' as 'whatsapp' | 'email' | 'both',
  businessHours: 'Daily 9:00 – 22:00 (Egypt time)',
  // Mock-era pricing policy: per-hotel fees come from the hotel directory and
  // are quoted via DeliveryService; free shipping above the threshold below.
  freeShippingThreshold: 75,
  pageSize: 12,
  // Self-hosted LibreTranslate (free, unlimited, no API keys).
  // Deploy with: docker compose -f docker-compose.libretranslate.yml up -d
  libreTranslateUrl: 'http://localhost:5000',
  // Resilience: hard per-attempt timeout (ms) and retry budget for idempotent GETs.
  // 20 s gives serverless PostgreSQL (Neon) headroom to wake from auto-suspend
  // after idle periods without tripping the client circuit breaker.
  requestTimeoutMs: 20000,
  getRetryAttempts: 2,
  // Ceiling for the background /health/live check. Deliberately its own knob:
  // the probe is the only unsolicited recovery signal, so it must not be
  // stricter than the data requests whose breaker it clears.
  livenessProbeTimeoutMs: 8000,
};
