# Facebook + Instagram posts, version 3 (2026-11-19)

The earlier plans (launch playbook, visual playbook) were rejected. This version replaces them.

## What was made
- `facebook/` : 6 square images (2160x2160) + `Facebook_Post.html` (captions, hashtags, posting order).
- `instagram/` : 6 portrait images (2160x2700) + `Instagram_Post.html`.
- Style: dark, futuristic, real product screens in tilted device frames. No stock or generated photos.

## Posts (posting order, Sat/Mon/Wed from 21 Nov)
1. You dream. We build. (what is on our desk; pin it)
2. Roll call. No register. (real teacher attendance screen)
3. The school day. One screen. (real student home screen)
4. One code. Your school. (real school-code screen)
5. Before they call, they search. (live novacoat.co.in screenshot)
6. The office is closed. The questions aren't. (AI help desk, in development)

## Honesty notes
- All screens are real, with demo data. No metrics, clients or results claimed.
- Product is called Kidlytix in captions, matching the app and the brochure.
- Post 5 names Novacoat: get their OK first. Post 1 names The Bengal Eye: same.
- Post 6 says "in development"; no release date promised.

## How it was built
HTML/CSS rendered with headless Edge. Generator is in the session scratchpad (not kept in the repo).
Novacoat screenshot needs `--force-prefers-reduced-motion`, or the hero text is missing.

## Left in place
`facebook-instagram/` (41 old slides) and the two older playbooks were not deleted.

---

## Version 4, same day: 3D / AI-tech look (replaces the dark flat set above)

The flat dark set was rejected: no people, weak wording. User chose the "3D / AI-tech" look.

- Images in `facebook/` and `instagram/` were replaced (old 12 PNGs deleted, new 12 rendered). Same two HTML content files, rewritten.
- Look: neon grid floor, glowing rings, real screens as floating holographic panels, violet + cyan.
- People: only the founder's real photo (from `supimione.com/public/supratim-das.jpg`) in post 5. No generated people; this tool cannot make photoreal people.
- New headlines: The paper register just retired / Your child's school. In your pocket. / One code unlocks your school. / Your shop front is now a search bar. / Tell me the dream. We'll build it. / School websites that answer back.
- Posting order: founder post first (pin), then 1, 2, 3, 4, 6.
- Post 4 also uses a mobile screenshot of novacoat.co.in.
