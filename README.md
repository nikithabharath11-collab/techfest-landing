# The Codex of the Thirtieth · a landing page concept for techfest.org


**Live site:** https://nikithabharath11-collab.github.io/techfest-landing/
**Techfest IIT Bombay College Ambassador task:** *Ideate Landing Page*
**Made by:** B Nikitha (B.Tech CSE, VIT Vellore)

## The idea
The current techfest.org is dark, cinematic and fantasy-heavy. This concept takes the *"Aetherial Renaissance"* theme literally and turns the homepage into a **Renaissance inventor's notebook**: warm paper, sepia ink, red-chalk annotations, and machines sketched in the margins. It shows that Techfest is where art and engineering meet. It's meant to feel hand-made, and very different from the usual neon tech-fest template.

## What's on the page
- **Hero:** a winged flying machine that draws itself in ink when the page loads, with a gear that keeps turning once the drawing is done. A note in the corner is written in mirror script, like Leonardo's notebooks. Hover or tap it to read it. There's also a live countdown to opening day (16 Dec 2026, IST).
- **Ribbon:** a marquee listing the fest's verticals that pauses when you hover over it.
- **At a glance:** counters that animate up to the real numbers (30th edition, 1.8 lakh+ footfall in 2025, ₹10 lakh Robowars prize pool, 3 days).
- **Six folios:** Robowars, TechExpo, MUN, Hackathons, Keynotes and Workshops. Each card has an icon that inks itself in as you scroll and tilts slightly in 2D when you hover over it.
- **The ledger:** real competitions and prize pools as listed on techfest.org/competitions.
- **Plan your three days:** a keyboard-accessible tabbed planner. *The itinerary is clearly labelled as a placeholder.*
- **Visit:** dates, on-campus stay window, and a hand-drawn sketch map (labelled "not to scale").
- **CA call-to-action, FAQ** (native `<details>`), and a footer with Techfest's social links.

No 3D assets are used. Everything is 2D SVG and CSS, as the brief asked.

## Tech
Plain HTML, CSS and JavaScript with no dependencies. The paper grain is an inline SVG `feTurbulence` noise tile. Animations use CSS keyframes, `IntersectionObserver` and `stroke-dashoffset`. The page respects `prefers-reduced-motion`.

## Run locally
```bash
cd landing
python3 -m http.server 8000   # open http://localhost:8000
```

## Placeholder content
- **Keynote speakers:** marked as a placeholder (not announced here).
- **Day-by-day plan:** a sample route, not the official schedule.

## Credits
Fonts: Fraunces, Caveat and IBM Plex Mono (Google Fonts, OFL). Every illustration is original hand-written SVG. This is a concept for the CA programme, **not** the official Techfest website.

## Live demo & recording

- Live site: https://nikithabharath11-collab.github.io/techfest-landing/
- Demo recording: https://drive.google.com/file/d/1C9-JI_pXDXZK1fTLU_cGwSJ4_khrQumu/view

Built by B Nikitha (VIT Vellore), Techfest IIT Bombay College Ambassador.
