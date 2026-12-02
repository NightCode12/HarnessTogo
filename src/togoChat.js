// Togo support chat, added to every page of the site.
//
// Live site: uses the "Harness TOGO" Togo project. Togo only shows the chat on
// harness-togo.vercel.app, so the live key is used on that domain only.
// Anywhere else (local, Vercel previews): the chat loads only if
// VITE_TOGO_LOADER_URL and VITE_TOGO_PROJECT_KEY are set (e.g. a test project
// in .env.local). Otherwise it stays off.
const LIVE = {
  host: 'harness-togo.vercel.app',
  src: 'https://togo-widget.vercel.app/loader.js',
  projectKey: 'pk_5304d218a3a745d08ff748a7d10c4d17',
}

export function loadTogoChat() {
  const onLive = window.location.hostname === LIVE.host
  const src = onLive ? LIVE.src : import.meta.env.VITE_TOGO_LOADER_URL
  const projectKey = onLive ? LIVE.projectKey : import.meta.env.VITE_TOGO_PROJECT_KEY
  if (!src || !projectKey) return
  if (document.querySelector('script[data-project-key]')) return

  const script = document.createElement('script')
  script.src = src
  script.async = true
  script.dataset.projectKey = projectKey
  document.body.appendChild(script)
}
