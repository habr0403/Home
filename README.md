# MN Resource & Recovery Hub

A single static Minnesota support website combining three uploaded tools:

- **Housing & Treatment Navigator** — 317 records across housing, residential treatment, IOP/outpatient, recovery housing, reentry, and access points.
- **Minnesota Benefits Navigator** — 27 benefit/support programs, matcher, saved programs, and document checklist.
- **55+ Recovery & Housing** — 53 age-focused and general-adult recovery, sober living, supportive housing, senior apartment, disability and referral resources; searchable directory, funding guide and placement checklist.
- **Recovery Meeting Finder** — 37 fellowships/pathways with filters, saved options, and official meeting-finder links.

## Open locally

Open `index.html` in a browser. No build step is required.

## Deploy

Upload this entire folder to Cloudflare Pages, Netlify, GitHub Pages, or Vercel. The included `netlify.toml` publishes the project root.

## Main files

- `index.html` — unified hub homepage with whole-site search
- `resources.html` — housing/treatment navigator
- `senior-recovery.html` — 55+ recovery, housing and discharge-planning directory
- `senior-recovery-data.js`, `senior-recovery.js`, `senior-recovery.css` — senior resource search, filtering and styling
- `benefits.html` — benefits navigator
- `meetings.html` — recovery meeting finder
- `portal-nav.css` — shared cross-site navigation
- `portal.css`, `portal.js`, `portal-search-data.js` — hub homepage
- `resource-*` — housing/treatment assets
- `meeting-*` — meeting finder assets

## Notes

The site is static. Existing browser-storage features remain local to the device. Availability, schedules, eligibility, funding, insurance, costs, and referral rules can change; verify directly with official sources before relying on a listing.


## Minnesota photography

The meeting and hub pages include locally bundled Minnesota landscape photos. They are representative context, not depictions of meeting groups or service locations. Keep the included `images/` folder with the HTML pages; footer credits identify each source and license.

## Resource accuracy review — December 27, 2026

All eight active portal pages now include current official source links with practical next steps. See [RESOURCE_REVIEW.md](RESOURCE_REVIEW.md) for scope, corrections, and ongoing verification guidance. The existing employment Excel file is retained as its December 15 snapshot; the web directory includes targeted Dec. 27 additions. The older housing/treatment workbook baseline was August 1, 2026; individual availability has not been independently confirmed.
