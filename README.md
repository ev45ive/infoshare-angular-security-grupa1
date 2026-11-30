# Angular Security Labs

## Uruchomienie

Wymagany Node.js zgodny z Angular 22.

```bash
npm install
npm run lab:xss
npm run lab:idor
npm run lab:g1-sessions
npm run lab:g1-api
npm run lab:delivery-review
npm run lab:site
npm run lab:messaging
npm run lab:navigation
npm run lab:framing
npm run lab:integration
npm run lab:content-policy
npm run experiments
npm run experiment:pkce
```

Laby XSS, IDOR i site korzystają z portu 4200, więc uruchamiaj je osobno. Messaging działa pod http://app.localhost:4212, a PKCE pod http://localhost:4201/pkce. Zatrzymaj procesy przez Ctrl+C.

Laby nawigacji, framingu i integracji używają części wspólnych portów 4221–4226 i należy uruchamiać je osobno. Content policy używa portów 4305–4306; port 4305 jest też używany przez eksperyment PKCE. G3 używa portów 4307–4308.

Lab G1 API i IDOR używają portu API 4301, więc uruchamiaj je osobno. Sesje G1 korzystają z portów 4310–4312.

Szybkie eksperymenty działają osobno na http://localhost:4201. Opis: [eksperymenty](projects/__experiments/README.md).

## Laby

- **XSS i DOM** — porównanie renderowania treści CMS, bezpośredniego zapisu do `innerHTML` i `bypassSecurityTrustHtml`. Instrukcja: [XSS](projects/xss/README.md).
- **IDOR** — dostęp do dokumentu przez API oraz kontrola własności po stronie serwera. Szczegóły i dane testowe: [IDOR](projects/idor/README.md).
- **Origin, site i SameSite** — trzy API, dwa hosty i cookies. Instrukcja: [site](projects/site/README.md).
- **postMessage** — portal, widget i obcy origin, kontrola nadawcy i danych. Instrukcja: [messaging](projects/browser-integration/README.md).
- **PKCE** — przekierowanie i wymiana jednorazowego kodu z verifierem. Instrukcja: [eksperyment PKCE](projects/__experiments/README.md#authorization-code--pkce).
- **Sesje, CORS i CSRF** — [L1.1–L1.2](projects/g1-sessions/README.md), http://localhost:4310.
- **JWT i kontrakt API** — [L1.3 i L1.5](projects/g1-api/README.md), http://127.0.0.1:4300.
- **HTTP, storage i cache** — automatyczne próby `/http-boundary`, `/storage` i `/http-cache` opisane w [eksperymentach](projects/__experiments/README.md).
- **Secure development i delivery** — [G3](projects/delivery-review/README.md), http://127.0.0.1:4307.
- **CSP, Trusted Types, nonce i SRI** — [content policy](projects/content-policy/README.md), http://127.0.0.1:4305.
- **Nawigacja i popup** — [L2.1](projects/browser-integration/l2-1/README.md), http://portal-l21.localhost:4221.
- **Iframe, sandbox i CSP framing** — [L2.2 i E2.2](projects/browser-integration/l2-2/README.md), http://portal-l22.localhost:4223.
- **Sesja, CORS i macierz integracji** — [L2.4–L2.5](projects/browser-integration/G2-L2.4-L2.5.md), http://app.localhost:4222/l2-4.

API IDOR przechowuje sesje i dane w pamięci; restart serwera usuwa sesje. Cookie przeglądarki można usunąć w DevTools lub przez wylogowanie.

```bash
npm run build
```

Przykłady są celowo podatne i przeznaczone wyłącznie do uruchamiania lokalnie.
