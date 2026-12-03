# Animation analysis of the reference reel

The reel is 24 s long, filmed at 720×1280. It shows a vertical, single-page invite being scrolled on a tablet.
Each animation below is described from the frames, then matched to how this project rebuilds it.
Timings are estimates read from frames sampled at 3 fps.

| # | Section | What happens in the reel | Rebuilt with (Framer Motion) |
|---|---------|--------------------------|------------------------------|
| 1 | Loader | A small round monogram shows in the centre, then fades out to reveal the page (≈0.5 s). | `components/Loader.tsx`: `AnimatePresence`. The monogram scales in and the overlay fades out. Scrolling is locked until it's gone. |
| 2 | Hero text | Lines appear one after another, about 0.3–0.4 s apart: "Save the Date" (script), first name, "and", second name, "are getting married", the date row, the weekday, the time, a pin icon, then the venue lines. Each line fades in and sharpens from a slight blur. | `Hero.tsx`: a parent with `staggerChildren: 0.32`. Each child goes `opacity 0→1`, `y 18→0`, `blur(8px)→0`. |
| 3 | Hero decor | Garlands hang down both sides and banana leaves sit in the bottom corners. The top illustration is already in place when the text starts. | `Garland.tsx` drops in from above (`y -100%→0`), then sways forever (`rotate ±1.2°`, origin at the top). `BananaLeaves.tsx` grows out of its corner (`scale 0→1`, origin bottom). `Torana.tsx` leaves unfold one by one (`scaleY 0→1`, staggered). |
| 4 | Hero → scroll | On scroll, the top illustration and garlands move up faster than the text (parallax). The text fades out and the leaves stay at the bottom. | `useScroll({ offset: ["start start","end start"] })`. Garlands and torana use `y` at about 1.6× scroll speed. The text block uses `opacity 1→0` and `scale 1→0.96`. |
| 5 | Section headings | Each section opens with a small script line, a tiny ornament and an all-caps title, all fading up. | `SectionHeading.tsx`: a staggered fade and blur-in, triggered on `whileInView` (once). |
| 6 | Our Moments | Polaroid photos stay pinned while you scroll. The next polaroid slides up from below the screen, tilted, and settles on top of the stack. Cards behind it shrink a little and stay slightly visible underneath. Sequence: photo 1 → photo 2 → photo 3. | `Moments.tsx`: a tall section with a `position: sticky` stage. Each card maps its slice of `scrollYProgress` to `y 110vh→0` and `rotate ±10°→±3°`. The card under it maps the next slice to `scale 1→0.92`. |
| 7 | Welcome | A temple pillar and a banana plant slide in from the right. A brass lamp rises at the bottom with a flower plate. "Welcome" (script) and "Dear Friends & Family" fade in with blur, then the paragraph. | `Welcome.tsx`: the pillar uses `x 140→0` and the plant uses `rotate -20→0` from its base. The lamp uses `y 80→0` and its flame flickers on an infinite keyframe loop. The text is staggered. The pillar also has a slight scroll parallax. |
| 8 | Venue | "Our Venue" heading, venue name, address, QR code and a "Get directions" pill. An aerial landscape sits at the bottom and scrolls more slowly than the content. | `Venue.tsx`: the text is staggered, the QR pops in with a spring (`scale 0.6→1`) and the button lifts on hover and tap. `Landscape.tsx` has 3 SVG layers moving at different `y` speeds. |
| 9 | Wedding Schedule | A vertical centre line with dots. Event cards sit on alternating sides (time chip and title) and slide in from their own side as they enter. | `Schedule.tsx`: the line uses `scaleY` driven by scroll (origin top), so it "draws". Each card goes `x ±60→0` with fade, and each dot pops (`scale 0→1`, spring). |
| 10 | Countdown | A full-width illustration (joined hands, bangles) slides in from the bottom while the page darkens to warm red tones. Below it, "Count Down" with days : hours : minutes : seconds, updating live (seconds went 31→28). | `Countdown.tsx`: two original silk drapes slide in from the left and right and knot in the centre. The drape colours are mine. A ticking countdown where each digit rolls (`AnimatePresence mode="popLayout"`, `y -100%→0`, old digit exits `y 100%`). |
| 11 | Footer | The designer's credit and links fade in at the end. | `Footer.tsx`: the couple's names and a thank-you line fade in. |

## Not copied

The reel's illustrations (the feet, the joined hands, the photos), its copy and its branding belong to that designer. This project has the same structure and motion, but all artwork is original SVG drawn in code. All names and details are sample data you replace in `lib/invite.ts`.
