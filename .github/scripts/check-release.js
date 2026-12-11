(() => {
  const loadedRelease = document.currentScript.dataset.release;
  const releaseParam = '__ev_art_release';

  // Check on navigation and when the browser restores a page from its back-forward cache.
  window.addEventListener('pageshow', async () => {
    try {
      const manifest = new URL('release.json', location.href);
      manifest.searchParams.set('check', Date.now());
      const response = await fetch(manifest, {
        cache: 'no-store',
        signal: AbortSignal.timeout(4000),
      });
      if (!response.ok) return;
      const { release } = await response.json();
      if (release === loadedRelease || !/^[a-f0-9]{40}-\d+-\d+$/.test(release)) return;

      const next = new URL(location.href);
      if (next.searchParams.get(releaseParam) === release) return;
      next.searchParams.set(releaseParam, release);
      location.replace(next.href);
    } catch {
      // The site can still run if the release check is unavailable.
    }
  });

  const current = new URL(location.href);
  if (current.searchParams.get(releaseParam) === loadedRelease) {
    current.searchParams.delete(releaseParam);
    history.replaceState(history.state, '', current.href);
  }
})();
