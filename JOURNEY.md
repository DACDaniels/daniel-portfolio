# Journey

First draft from code and history, 2026-12-08. Reasons and lessons from past chats are added in a second pass.

Upgrades, what was tried, and lessons. Newest at the top. Sources: DECISIONS.md, CLAUDE.md and the commit history.

## 2026-12-19: less text on the first screen
- Problem: after round 2 the first screen stacked seven blocks of text, and Services repeated the same screenshots as Selected work.
- Tried: a page with three first-screen options (name only, statement first, statement on the photo), drawn service pictures, three theme switches.
- Worked: Daniel picked the cleanest: name, title line, two buttons. Drawn pictures in the style of the IT one replaced every screenshot in Services. A half-filled circle replaced the sun switch.
- Lesson: show options side by side on a phone frame before building; the phone exposes clutter a desktop hides.

## 2026-12-19: the redesign, dark with a light mode

**What happened.** Daniel called the site untidy and wanted a full redesign backed by research, with speed first.
**What was tried.** Three directions on a design canvas (Signal dark, Paper light, Msasa bold). Daniel liked Paper but preferred Signal, and asked for a light mode made from Paper, with a premium sun and moon switch. Services were rewritten twice: the first copy listed narrow jobs, and Daniel said it made him look small.
**What worked.** Every colour became a theme variable (a script swapped them in 63 files), so one design serves both modes. Photos and dark mock-ups keep their dark colours through one class. Services and Live right now are server components with a CSS reveal, which made the phone faster: 91 to 93 under real throttling, main picture at 1.8 s.
**Lessons.** Sell broad and use projects as examples, never as the offer. A light mode needs its own accent shades: the canvas teal and amber looked right but failed contrast on paper until darkened.

## 2026-12-19: speed pass and a new cursor

**What happened.** Daniel said the site felt slow and the name animation was not smooth, and he did not like the cursor.
**What was tried.** Measured first: phone score 70 (54 to 58 under real throttling), main picture after about 8 s, under half the frames smooth while the name animated, every frame slow when the mouse moved. Then: the hero entry in CSS from the first paint, no blur anywhere in motion, gradient glows, CSS badges and border, a lighter dot grid, an operating-system cursor, and the contact form checks without zod.
**What worked.** Phone 89 to 90 under real throttling, picture at 2.5 s, 96 to 97% smooth frames on load and scroll. The dot grid's mask was the last cause of mouse stutter; a still overlay fixed it.
**Lessons.** The cheapest animation is the one that starts in CSS before JavaScript arrives. Blur is the most expensive effect on the web. And always kill the old server before measuring: a stale one served a broken page and gave false numbers.

## 2026-12-19: three doors instead of one long list

**What happened.** The home page listed every project, which would not scale and looked untidy to Daniel.
**What was tried.** Three equal doors on the home page (Client work, Personal projects, All projects), each opening its own page; the list and filters moved to /projects.
**What worked.** One Projects component with two variants, and one "personal" flag in projectSchema.ts that drives both /personal and its door's count.
**Lessons.** Show the shape of the work on the home page and let each audience open its own door.

## 2026-12-19: client work gets its own page

**What happened.** The first try put a full "Websites for businesses" section on the home page, which Daniel did not like, and the hero numbers (8 projects, 5 live systems) had gone stale again once Tichtrux went live.
**What was tried.** A page of its own, /clients, with websites and the FishTech Sales Agent as a system, and a short teaser on the home page. The hero counts are now worked out from the project data, and /hire's live list will not type-check until a new live site is listed.
**What worked.** Reusing one card component for /clients and the Tichtrux project card, and CSS-only entry motion on the new page.
**Lessons.** A number typed into copy goes stale; count it from the data. And check the Command Centre glossary before asking Daniel what a name means.

## 2026-12-19: websites for businesses

**What happened.** Business leads were sent to the portfolio, but client websites were mixed in with FishTech and research projects, and Tichtrux was not shown at all.
**What was tried.** A home page section with only recent, paid, live client sites, fed by one data file so a new client is one entry. Tichtrux's live site could not be reached from the build machine, so its screenshots came from its own repository's build of main and were checked against the live page.
**What worked.** Three cards (Endoscopy Suite, Health & Longevity, Tichtrux), each with Visit site, linked as /#clients for lead messages.
**Lessons.** Show the work a buyer is paying for in one place, and keep the list to work you are proud of.

## 2026-11-21: real Iris dashboard screenshots

**What happened.** The Iris flagship card used no real view of the dashboard.
**What was tried.** Screenshots from the demo tank, as a desktop and phone pair like the other client cards.
**What worked.** Real screenshots on the card and a "The dashboard" section in the case study, with copy stating accuracy is not yet validated against weighed fish.
**Lessons.** Show the real thing, and say plainly what it has not yet proved.

## 2026-11-01: Google Fonts failed three times; fonts self-hosted

**What happened.** Google Fonts downloads failed three times in one day, on Vercel and in a local build.
**What was tried.** To fill (second pass).
**What worked.** The same fonts self-hosted with next/font/local from @fontsource packages, with no build-time download.
**Lessons.** Remove outside downloads from the build when they can fail it.

## 2026-11-01: phone first, and a filter bug a test now catches

**What happened.** Choosing one filter chip and then another left returning project cards invisible. On phones, decorative labels and repeated events cost more than they added.
**What was tried.** Screenshot rounds on phone sizes.
**What worked.** The filter fixed, with a check that clicks every chip (check-filters, which at first did not actually run and was fixed). Short clickable cards, a page for every project, sticky filter chips, 44 pixel tap targets, readable secondary text, decorative labels hidden on small screens, and the event repeats removed from About.
**Lessons.** A check must be proven to run, not just written.

## 2026-11-01: built for hiring teams

**What happened.** Daniel is looking for a full-time job, and a hiring team needs the key facts in about a minute.
**What was tried.** A dedicated page and faster navigation.
**What worked.** /hire ("Hiring? Start here"), a Ctrl K command palette, a recently shipped strip, a GitHub activity graph, a résumé built from source with npm run resume, and live status lights on project cards that never show "Live" for a failed or stale check.
**Lessons.** To fill (second pass).

## 2026-10-31: two new projects and truth fixes

**What happened.** Health & Longevity and FishTech Sales Agent & Ops were live but not shown, and some copy was wrong (Flask instead of FastAPI, model vendors named).
**What was tried.** Screenshots from local previews with sample data, never real patients or real enquiries.
**What worked.** Two new case studies, masked sample phone numbers, no model vendor named, and the rule "say what is tested, never how many", because counts go stale.
**Lessons.** Privacy rules for screenshots come before the screenshots.

## 2026-10-09: findable by name on Google

**What happened.** The FishTech case study told Google it was a copy of the home page, page titles repeated the name, and an X handle that does not exist was listed.
**What was tried.** One consistent set of facts for search and AI answers.
**What worked.** Search Console verified by a record on the domain (at Namecheap, not Cloudflare), its own canonical link per page, the full name once in About, the three-part professional title, and a build check (check-seo) that fails if any of this breaks. The Achievements section went live.
**Lessons.** A build check keeps search facts from drifting.

## 2026-10-01: graduation and the job search

**What happened.** Daniel graduated and began looking for full-time work; some facts on the site were wrong (dates, years of experience, the FishTech backend).
**What was tried.** A content and correctness update with no redesign.
**What worked.** Correct degree wording, "2+ years" counted from the ZIMDEF attachment, ZIMDEF dates fixed, no chief executive or founder label, a FishTech Feeder card, achievements, real media and a working résumé link.
**Lessons.** Every number on the site needs a recorded basis.

## 2026-05-16: deployed and accessible

**What happened.** The site went to production at dev.danielchadambuka.com.
**What was tried.** A Lighthouse accessibility check on the live site.
**What worked.** Contrast raised on faint text and buttons to meet the accessibility standard (WCAG AA), plus production hardening, search data and image optimisation.
**Lessons.** To fill (second pass).

## 2026-04-18 to 2026-05-15: built section by section

**What happened.** A portfolio aiming for award-site quality, not a template.
**What was tried.** Each section built and checked with automatic screenshots at three screen sizes.
**What worked.** Hero, services, projects with a FishTech case study, about, WhatsApp-first contact with a form, and footer.
**Lessons.** To fill (second pass).
