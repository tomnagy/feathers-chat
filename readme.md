# feathers-chat

> A chat app

## About

This project uses [Feathers](http://feathersjs.com). An open source framework for building APIs and real-time applications.

## Getting Started

1. Make sure you have [NodeJS](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed.
2. Install your dependencies

    ```
    cd path/to/feathers-chat
    npm install
    ```

3. Create your `.env` file (see [Environment variables](#environment-variables))

    ```
    cp .env.example .env
    ```

4. Start your app

    ```
    npm run compile # Compile TypeScript source
    npm start
    ```

    For development with auto-reload use `npm run dev`.

## Docker

Build the image:

```
docker build -t feathers-chat .
```

Run it with your `.env` (e.g. pointing at MongoDB Atlas):

```
docker run --env-file .env -p 3030:3030 feathers-chat
```

Or run the app together with a local MongoDB using Docker Compose:

```
docker compose up --build
```

Note: `docker run --env-file` does not strip quotes from values, so write `MONGODB_URI=mongodb+srv://...` without surrounding quotes in your `.env`.

With Compose the app is published on port 80 (`80:3030`), so it is available at http://localhost (with plain `docker run -p 3030:3030` it is http://localhost:3030). The `.env` file is never baked into the image; pass variables at runtime. Before deploying to a real domain, update `origins` and the JWT `audience` in `config/default.json`.

## Environment variables

Secrets and database connection strings are read from a `.env` file in the project root. It is git-ignored, so never commit it. Copy `.env.example` to `.env` and fill in the values:

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string, e.g. your [MongoDB Atlas](https://www.mongodb.com/atlas) URI. Falls back to `mongodb://localhost:27017/feathers_chat` if unset. |
| `MONGODB_TEST_URI` | Connection string for a **separate** test database (e.g. ending in `/feathers_chat_test`). Used instead of `MONGODB_URI` when running tests. |
| `FEATHERS_SECRET` | Secret used to sign JWTs. Required. Generate one with `node -e "console.log(require('crypto').randomBytes(24).toString('base64'))"`. |
| `GITHUB_KEY` / `GITHUB_SECRET` | GitHub OAuth app credentials, needed for "Login with GitHub". |
| `OAUTH_ORIGIN` | Public URL of the app, including scheme (and port if not 80/443), e.g. `http://52.201.240.246` or `https://chat.example.com`. Used to build the OAuth callback (`<OAUTH_ORIGIN>/oauth/github/callback`). Required when deployed; without it the callback is built from the server host. |
| `OAUTH_REDIRECT` | Where users are sent after logging in, usually `OAUTH_ORIGIN` plus a trailing `/`. |

### GitHub login when deployed

In your GitHub OAuth app settings, set the **Authorization callback URL** to `<OAUTH_ORIGIN>/oauth/github/callback`. Do not set the `HOSTNAME` variable to the public IP: the server binds to `host` (`0.0.0.0` in production), and on AWS the public IP is not on the instance's network interface. Make sure the public port matches your `OAUTH_ORIGIN` (e.g. map `80:3030` or add a reverse proxy).

Variables already set in your shell take precedence over `.env`. For tests you can also use a `.env.test` file, which is loaded when `NODE_ENV=test`.

## Testing

Set `MONGODB_TEST_URI` in your `.env` (or `.env.test`) so tests don't touch your development data, then run `npm test`. All tests in the `test/` directory will be run.

## Scaffolding

This app comes with a powerful command line interface for Feathers. Here are a few things it can do:

```
$ npx feathers help                           # Show all commands
$ npx feathers generate service               # Generate a new Service
```

## Help

For more information on all the things you can do with Feathers visit [docs.feathersjs.com](http://docs.feathersjs.com).
