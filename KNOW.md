# Know what you built: Daniel Chadambuka’s portfolio

## In one sentence
Clients and employers can explore eight projects, try a simulation of how Iris makes feeding decisions, download my résumé and contact me.

## The words to say
I built the site with Next.js and React, which let me reuse page sections across the portfolio.
Vercel hosts the pages and runs the private parts, like sending contact emails.
One request gets the latest checks for all five projects with status lights.
I hide results after 15 minutes so an old check can’t keep a site looking live.

## Tech stack, and why each part
| Part | What we use | Why this and not something else |
|---|---|---|
| Pages | Next.js 16 and React 19 | Keep pages, reusable sections and private server work in one project. |
| Code checks | TypeScript | Catches mistakes like passing text where a number belongs. |
| Design | Tailwind CSS for layout and Motion for animation | Reuse styles across phone and desktop screens and reduce movement on request. |
| Fonts | Font files bundled with the site | Preparing the site for release used to fail when Google Fonts was unreachable. |
| Contact | Zod checks the form and Resend sends email | Reject bad entries and deliver enquiries straight to my inbox. |
| Checks and résumé | Puppeteer controls a browser | Take repeatable screenshots and turn the résumé page into a PDF. |

## Architecture
1. Vercel serves the homepage, eight project pages and the hiring guide at `/hire`.
2. The browser asks `/api/status` once per page view. The server checks five sites together, allowing four seconds each.
3. The server caches results (keeps a copy for reuse) for five minutes. Cards get only the time and whether each site responded successfully.
4. The server caches GitHub activity for a day. Visitors see dates and activity levels. If the data is unavailable, the graph disappears.
5. The contact form sends details to `/api/contact`. The server checks them and filters spam.
6. Resend emails `chadambukadaniel@gmail.com`. Reply goes to the visitor. The site keeps no database of enquiries.

## How it runs
- **Hosting and address** — Vercel serves [dev.danielchadambuka.com](https://dev.danielchadambuka.com). Namecheap manages DNS, the records that direct visitors to the site.
- **Keep both records** — The `dev` alias points to Vercel. The text record on `danielchadambuka.com` proves ownership to Google Search Console.
- **Keep-awake service and scheduled site jobs** — None. Visits trigger status checks.
- **Document updates** — GitHub tells Command Centre when PROJECT.md, JOURNEY.md or IDEAS.md changes on the main branch. The hub also copies them nightly. Editing KNOW.md alone sends no notification.
- **Private access keys** — Set `RESEND_API_KEY` for mail and `GITHUB_CONTRIBUTIONS_TOKEN` for the graph in Vercel’s project settings and locally in `.env.local`. Store `HUB_PING_TOKEN` in GitHub’s repository secrets for hub updates.
- **Costs** — The site tools, GitHub graph and Search Console are free. The domain is paid. Two billing details need outside records to confirm.
  1. Vercel and Resend plans, monthly charges and any free usage limits.
  2. Namecheap’s domain renewal price, needed to calculate the full monthly cost.
- **Independent backups** — None. GitHub keeps file history. Failed contact emails have no saved copy on the site.
- **Portfolio uptime monitor and failure alerts** — None. The form tells the visitor if sending fails and the server records the error. Daniel gets no automatic warning.

## Terms to know
- **Server** means the computer at Vercel that uses private keys away from visitors’ browsers.
- **Rate limit** means the form allows one successful send per internet address per minute. Each running server copy counts separately and forgets on restart.
- **Honeypot** means a hidden company field. If a bot fills it in, the form reports success and sends nothing.

## Ten flash cards
1. **Who comes first?** Clients, then employers, then fellow developers.
2. **What builds the pages?** Next.js and React, with TypeScript checking the code.
3. **Where should a recruiter start?** At `/hire`.
4. **Who directs visitors and who hosts the site?** Namecheap directs them to Vercel.
5. **What do the lights check?** Five featured sites, on demand.
6. **How fresh are the lights?** Results are reused for five minutes and hidden after 15.
7. **What stays private on the graph?** The access key, project names and exact counts.
8. **Where do enquiries go?** Through Resend to my Gmail inbox.
9. **What slows spam?** A hidden field and a one-minute sending limit per address on each server copy.
10. **Who warns me if the portfolio goes down?** No automatic monitor is set up.

## Where the detail lives
- `PROJECT.md` covers current status. `CLAUDE.md` covers site rules and known issues. `DECISIONS.md` explains the choices.
- `src/app/api/` handles mail and checks. `src/lib/siteStatus.ts` lists the five sites. `src/lib/githubActivity.ts` builds the graph.
- `.env.example` lists site keys. `.github/workflows/notify-hub.yml` defines the hub notification.
