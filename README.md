# StreamFlare

Find popular TV shows and see where they stream in your country. The home page loads popular shows by default; search finds both movies and TV shows. Streaming options are grouped into subscription, free, and free with ads. Logins and saved favorites are deferred. View the live site [here](https://streamflarefree.netlify.app/)

## Data provider setup
StreamFlare uses the TMDB API for show details and country-specific provider availability. The provider feed is powered by JustWatch. The API credential stays on the server.

1. Create a TMDB account and request an API Read Access Token from the API section of your account settings.
2. Copy `server/.env.example` to `server/.env` if you don’t already have a local environment file.
3. Set `TMDB_ACCESS_TOKEN` in `server/.env` to your token. Never put it in the client or commit `.env`.

TMDB’s developer API is free for non-commercial use with required attribution. Commercial use requires a separate license. StreamFlare displays TMDB and JustWatch attribution in the page credits.

## Run locally

Use Node.js 18 or newer.

In one terminal, start the API server:

```bash
cd server
npm install
npm start
```

In a second terminal, start the React client:

```bash
cd client
npm install
npm start
```

Open `http://localhost:3000`. The API runs on port 5001. MongoDB is not required for show browsing; it is only used by the deferred account routes.

You can change the region in the header. The initial region is the United States. Current choices are the United States, Canada, United Kingdom, and Australia.

## Deploy on Netlify

The site and API deploy together. The root `netlify.toml` builds the React app from `client/`, publishes `client/build`, and maps `/api/shows` to a Netlify Function that uses the existing TMDB service.

1. Connect this repository to Netlify and leave the base directory at the repository root.
2. In the Netlify site settings, add `TMDB_ACCESS_TOKEN` as an environment variable. If your plan offers scope controls, restrict it to Functions. Do not use a `REACT_APP_` prefix; that would expose the token in the browser bundle.
3. Trigger a deploy. Leave `REACT_APP_API_URL` unset so the frontend calls the same-site `/api/shows` function.

`FRONTEND_ORIGIN` is only needed when hosting the Express API on a separate origin. Local development can continue using the Express server and the CRA proxy.
