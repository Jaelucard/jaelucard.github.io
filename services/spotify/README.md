# Spotify account setup

Playback is public. CORS does not make it private. Deploying changes DNS and the live Worker. Authorizing publishes new credentials.

1. Register `http://127.0.0.1:8888/callback` in the Spotify developer dashboard.
2. Sign in with Wrangler. Verify the account with `wrangler whoami` and confirm the name and domain in [wrangler.jsonc](wrangler.jsonc) belong to this deployment.
3. From the repo root, set `CLOUDFLARE_ACCOUNT_ID` and run `wrangler deploy --config services/spotify/wrangler.jsonc`.
4. Run `node services/spotify/scripts/authorize.mjs` locally. Enter secrets only at the prompts. Repeat when reauthorization is needed.
5. Set the GitHub Actions variables `SPOTIFY_STATUS_URL` and `SPOTIFY_FALLBACK_URL` to the custom domain and workers.dev HTTPS endpoints, both ending in `/now-playing`. Verify playback after publishing.
