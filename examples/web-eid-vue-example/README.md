# Web eID Vue example

This example project demonstrates how to integrate Web eID with a modern Vue application.

## Development server

Install the dependencies and start the development server:

```shell
npm install
npm run dev
```

Open the URL printed by Vite (by default, `http://localhost:5173/`).

## Building

Type-check and build the project:

```shell
npm run build
```

The production build is written to `dist/`.

## Testing with production ID-cards

Configure an HTTPS proxy with a valid SSL certificate trusted by the browser, for
example ngrok:

```shell
ngrok http 4173
```

Obtain the external URL from the Forwarding section (for example,
`087a444b5747.ngrok-free.app`) and add it to `preview.allowedHosts` in
`vite.config.ts`:

```ts
preview: {
  allowedHosts: ['087a444b5747.ngrok-free.app'],
},
```

Build and start the preview server:

```shell
npm run build
npm run preview
```
