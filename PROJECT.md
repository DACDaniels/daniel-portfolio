<!-- status-header -->
Status: Live at dev.danielchadambuka.com; nine projects, /clients, three Work doors, speed pass merged (2026-12-19); full redesign (Signal dark plus a light mode) in review
Priority: Active
Next step: Review the redesign pull request after round 3 (clean hero, drawn services, half-circle switch; both modes, phone and desktop). Then About for the ZIMDEF job when Daniel says; add Dynamic Restaurants to /clients when its site is live; retake the three Health & Longevity captures once that site has a real published article (Known issues in CLAUDE.md)
Money: None yet
Blockers: None
Last updated: 2026-12-19
<!-- /status-header -->

# Portfolio: one-page summary

## What it is
Daniel Chadambuka's personal developer portfolio at https://dev.danielchadambuka.com. It presents him as a Software Engineer, IT Solutions Specialist and Technology Innovator, a Computer Science graduate (National University of Science and Technology, Zimbabwe, 2026), and shows his real projects. CLAUDE.md is the canonical reference; there is no BIBLE.md for this repository.

## Who it is for
In order (CLAUDE.md): clients looking for software development; employers (remote-first global and regional African technology companies), since Daniel is open to full-time software engineering roles, remote or in Zimbabwe; and fellow developers.

## How it works (plain English)
- A Next.js site deployed on Vercel, dark by default with a designed light mode that follows the device on a first visit (a half-circle switch in the top bar). Home: a clean hero (name, title line, two buttons), services under the heading "I build software that runs in the real world." with drawn pictures, Selected work (three doors: client work, personal projects, all projects), achievements, Live right now (the six live systems), about, testimonials (built, hidden until a quote has permission), contact and footer, plus a "Hiring? Start here" page (/hire) and a command palette (Ctrl K).
- Eight projects, each with its own page: the FishTech Precision Feeding System (Iris, the flagship, with a simulation of how Iris thinks), Health & Longevity, The Endoscopy Suite, FishTech Sales Agent & Ops, FishTech Consultancy, FishTech Feeder, Steadyhands Catering and this portfolio.
- Live status lights on project cards from a cached server check of each live site.
- Achievements: Presidential Innovation Awards (21 July 2026, Iris presented) and the Zimbabwe Agricultural Show (August 2026, FishTech Feeder exhibited).
- A résumé built from scripts/resume/resume.html into public/resume.pdf.
- Strict copy rules: only facts written in the repository, no invented numbers, no model vendor named, no chief executive or founder label, no em-dashes.

## Parts and costs
| Part | What it is | Cost |
|---|---|---|
| Next.js, TypeScript, Tailwind CSS, Motion, GSAP | The site | Free |
| Vercel | Hosting | To fill (second pass): free or paid plan |
| danielchadambuka.com | Daniel's own domain, Domain Name System records at Namecheap | Paid (price to fill, second pass) |
| Resend | Contact form email | To fill (second pass) |
| GitHub contributions graph | Server-side call with a token, cached for a day | Free |
| Google Search Console | Domain verified on 2026-10-09 | Free |
| Puppeteer | Screenshot checks and the résumé PDF | Free |

## Current state
- Built from April to May 2026, hardened and deployed on 2026-05-16 at dev.danielchadambuka.com.
- Updated on 2026-10-01 for graduation and job seeking; search identity, professional title and Achievements on 2026-10-09; phone-first rework, a page for every project, /hire and the command palette on 2026-11-01; real Iris dashboard screenshots on 2026-11-21.
- Live (checked 2026-12-08).
- Speed pass 2026-12-19: phone score 54 to 58 → 89 to 90 under real throttling, 70 → 84 simulated (docs/perf/2026-12-19-speed-pass.md).
- Known issue: a hydration warning in development when reduced motion is on (CLAUDE.md, Known issues).

## Next steps
1. Retake the Health & Longevity Home and Articles captures from the live site once a real article is published.
2. Fix the reduced-motion hydration warning (a separate task).
3. Publish a testimonial once a client gives permission.

## Key files
PROJECT.md (this), JOURNEY.md (what was tried and lessons), IDEAS.md (ideas, Free or Paid). CLAUDE.md (canonical: design system, sections, rules), DECISIONS.md (dated decisions with reasons).
