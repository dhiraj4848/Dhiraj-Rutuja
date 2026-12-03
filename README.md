# Wedding invite: Next.js + Framer Motion

```bash
npm install
npm run dev      # http://localhost:3000
```

- Edit names, date, venue, schedule and photos in `lib/invite.ts`.
- Put photos at `public/photos/1.jpg`, `2.jpg`, `3.jpg`. A soft placeholder shows until they exist.
- Optional: add a QR image (e.g. `public/qr.png`) and set `venue.qrImage: "/qr.png"`.
- `ANIMATIONS.md` breaks down every animation in the reference reel and names the component that rebuilds it.
- Visitors with "reduce motion" switched on get calmer animations (`components/MotionProvider.tsx`).
