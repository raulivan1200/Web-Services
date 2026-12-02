# EventsHub Web

React and Vite frontend for browsing, creating, editing and deleting
activities. React Query manages API requests and caching. MobX manages the
global loading indicator and the counter demo. Axios reads the API URL from
the Vite environment.

## Run and check the frontend

Start the API using the [local quick start](../README.md#run-locally).
Vite serves the app at https://localhost:3000 and defaults to the API at
https://localhost:5001/api/v1.

Install Node.js 24 LTS and run these commands from `web/`.

```powershell
npm ci
npm run dev
npm run build
npm run lint
```

Use separate terminal sessions for the development server and the build or lint
commands. Set `VITE_API_URL` to override the API base URL and
`VITE_API_DELAY_MS=0` to skip the simulated loading delay. Vite reads these
settings at startup or build time.
