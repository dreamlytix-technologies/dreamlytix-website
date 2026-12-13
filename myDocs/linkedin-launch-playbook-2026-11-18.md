# Dreamlytix: LinkedIn Launch Playbook (first 10 posts)

*Prepared 2026-11-18 for the official Dreamlytix Technologies company page.*

---

## 0. What I learned from the website, and what to fix first

**What dreamlytix.com says today**
- Tagline: *"You Dream, We Build."* Hero: *"Turning Ideas Into Digital Reality."*
- Founder and CEO: Supratim Das. Origin: started as a small team of developers and grew into an agency.
- Five practices: School Management SaaS (live as **Dreamlytix School**), Custom SaaS (multi-tenant, billing, auth, admin, analytics), Enterprise Web Apps (internal tools, dashboards, ERP-style), Mobile Apps (Android and iOS, offline-first, push, secure auth), and **AI Automation & Assistants** (marked "New · 2026").
- Dreamlytix School has 8 modules: Attendance, Bus Tracking, Exams & Results, Notices, Teachers & Staff, Students & Parents, Daily Tasks, Achievements. It is white-label, with each school's own logo, colours and name on the Play Store and App Store.
- Portfolio: Dreamlytix (live), **Novacoat** (live: painting, waterproofing and specialised coatings, Murshidabad, West Bengal), **The Bengal Eye** (in development: Bengali news portal with a full newsroom admin panel).
- Brand colours from the site: blue `#2563EB`, sky gradient `#3B82F6 → #0891B2 → #14B8A6`, dark slate background `#0F172A`, light text `#E2E8F0`.

**Fix these before the LinkedIn traffic arrives** (every post sends people to the site):
1. **Numbers that contradict each other:** the site says "12+ websites digitized" and "150+ institutions digitized", "8 modules" and "6 core modules". It also shows 99.9% uptime, 24/7 support and an unexplained "80%". None of these posts uses a number. Put a number back only after you can verify it.
2. **"India's premier software development agency"** and badges like "100% Trusted" clash with the confident-not-arrogant voice. Replace them with plain descriptions.
3. **The Bengal Eye** is labelled both "Development" and live. Pick one. The posts below treat it as in development.
4. **Bus tracking:** in the `kidlytix-app` repo, the bus-tracking map is still local-only. If Dreamlytix School runs on that codebase, do not show live bus tracking in a screenshot or video until it works end to end. Post 4 lists it as a module, which is what the site says. Confirm it before you film a demo.
5. The Instagram and YouTube links point to personal handles (`hustle_with_supratim`). That's fine if it's intentional. If not, add company handles.
6. The AI stack lists "Antigravity" with a Gemini icon. Correct the label or the icon.

---

## 1. The story arc

The first 10 posts take a reader through four beliefs, in order:

| Phase | Posts | What the reader should think |
|---|---|---|
| **Awareness:** who we are and why | 1–3 | "These people are actually building software." |
| **Product:** our flagship product | 4–5 | "They understand a real problem deeply." |
| **Proof:** real work | 6–7 | "They have real projects and real engineering." |
| **Pull:** insight, then invitation | 8–10 | "I should talk to them if I need something like this." |

**One idea runs through all 10 posts: *connected systems*.** Most businesses and schools run on a website nobody updates, a spreadsheet, and a WhatsApp group holding it all together. Dreamlytix builds the website, the admin panel and the app as **one system**. Post 1 introduces the idea, Posts 3, 5 and 8 develop it, and Post 10 turns it into the vision. A recurring idea makes 10 posts read as one company with a point of view, not 10 ads.

**Changes from your suggested sequence:**
- **Post 6 uses Novacoat, not The Bengal Eye.** Novacoat is live, so it is real proof. The Bengal Eye is in development, which suits the behind-the-scenes post (Post 9).
- **Post 7 is about engineering principles, not a logo wall of the stack.** "We use React and Node" says nothing that sets you apart. *Why* you choose things does.
- **AI gets a deliberately honest treatment** (Posts 9 and 10). The site marks it as "New · 2026", so the posts talk about direction and approach, never shipped AI features you haven't built.
- **Post 2 is the founder's story, reshared from Supratim's personal profile.** Company pages get much less organic reach than people do. The founder's reshare is the biggest lever you have.

---

## 2. Visual system (use it on every post)

- **Two backgrounds that alternate:** *Dark* (`#0F172A` slate with a subtle blue→teal glow) for story, vision and engineering posts. *Light* (`#F8FAFC` off-white) for product, insight and educational posts. Alternating keeps the feed varied but recognisably yours.
- **Accent:** blue `#2563EB`, with the `#3B82F6 → #0891B2 → #14B8A6` gradient only on highlights, lines and glows. Never use it as a full background.
- **Type:** one geometric sans, ideally whatever the site uses (Inter or Plus Jakarta Sans if unsure). Bold headline, regular sub-line, nothing else.
- **Logo:** always bottom-left, small. Put `dreamlytix.com` bottom-right in muted text. The same positions every time.
- **A post number tag**, for example "01 / The Why", top-left in small caps. This signals a series and rewards people who follow it.
- **Rules for AI image tools:** (a) generate the visual **without text**, then add headlines in Figma or Canva, because image generators garble text. (b) **Never AI-generate a fake product screen.** Posts 4 and 5 must use real Dreamlytix School screenshots, which you can take from `kidlytix-app/screenshots` or the live app, placed inside device mockups.

**Sizes:** single image **1080×1350 (4:5)**, which takes up more of the mobile feed than a square. Carousel: upload a **PDF of 1080×1350 slides**. Video: **1080×1350** in the feed, or 1080×1920 if you also post it to Reels.

---

## 3. The 10 posts

> In each post's copy, the text in `[brackets]` is for you to fill or verify. Don't publish placeholders.
> **Put links in the first comment, not the post body.** LinkedIn shows posts with external links to fewer people.

---

### POST 1: "The website, the spreadsheet and the WhatsApp group"

1. **Post number:** 1
2. **Headline / hook:** *Almost every organisation we talk to runs on the same three things: a website nobody updates, a spreadsheet nobody trusts, and a WhatsApp group holding it all together.*
3. **Main objective:** Introduce Dreamlytix through a problem the reader recognises, before saying who we are.
4. **Why now:** A first post has to earn attention from strangers. Opening on their problem rather than our logo makes them read on, and it sets up the "connected systems" idea the rest of the series builds on.
5. **Post copy:**

```
Almost every organisation we talk to runs on the same three things:

→ a website nobody has updated in a year
→ a spreadsheet only one person understands
→ a WhatsApp group holding everything together

Schools. Contractors. Clinics. Growing businesses.
Different industries, same setup.

None of these tools is the problem on its own.
The problem is that they don't talk to each other, so people do the connecting by hand: copying, forwarding, re-typing, reminding.

That's why Dreamlytix exists.

We're a software company from India that builds the website, the admin panel behind it and the mobile app on top of it as one connected system, not three separate projects.

Our own flagship product, Dreamlytix School, is built exactly this way. More on that soon.

Over the next few weeks, we'll share what we build, how we build it, and what we're learning along the way.

You dream. We build.

Which of the three runs your organisation today?
```

6. **CTA:** "Which of the three runs your organisation today?" (a low-effort question to get comments)
7. **Hashtags:** #Dreamlytix #SoftwareDevelopment #DigitalTransformation #MadeInIndia #SaaS
8. **Creative concept:** Three loose, disconnected cards (a browser window, a spreadsheet grid, a chat bubble) on the left. An arrow leads to the same three elements on the right, snapped together into one glowing connected unit. Headline: *"Three tools. Zero connection."*
9. **AI image prompt:**
   > Minimal 3D isometric illustration for a SaaS company social post, 4:5 portrait. Left half: three floating, slightly tilted, disconnected glassmorphism cards in muted grey: a simple browser window wireframe, a spreadsheet grid, and a chat-message bubble. Faint dashed lines between them that are broken. Right half: the same three cards aligned and locked together into one clean unit, joined by glowing lines in a blue-to-teal gradient (#2563EB → #0891B2 → #14B8A6). Background: deep slate navy #0F172A with a soft radial blue glow behind the right-hand unit. Soft, diffused studio lighting with subtle rim light on card edges. No people, no text, no logos. Leave empty space across the top 20% for a headline and a clear strip along the bottom for the logo. Premium, modern SaaS aesthetic in the style of Linear or Vercel marketing visuals. Crisp and uncluttered.

   *Overlay in Figma: headline top-center, "01 / The Why" top-left, logo bottom-left, dreamlytix.com bottom-right.*
10. **Dimensions:** 1080×1350
11. **Format:** Single image
12. **Target audience:** Business owners, school administrators, founders, and the first followers (friends, network)
13. **Reader action:** Comment with their answer, and follow the page.
14. **Long-term contribution:** Plants the "connected systems" positioning that sets Dreamlytix apart from generic "we build websites" agencies.

---

### POST 2: "Why we started building"

1. **Post number:** 2
2. **Headline / hook:** *Dreamlytix didn't start as a company. It started as a small group of developers who kept seeing the same problem.*
3. **Main objective:** Humanise the brand. Show the founder and the origin story.
4. **Why now:** Post 1 created curiosity ("who are these people?"). Post 2 answers it with a person and a story. People trust people before logos.
5. **Post copy:**

```
Dreamlytix didn't start as a company.

It started as a small team of developers, led by our founder Supratim Das, building software for people around us.

[One real sentence about the first project or moment, e.g. "Our first real project was ____ for ____." Keep it true and specific.]

Again and again, we saw the same pattern.
Organisations didn't need "more software". They needed software that fit how they actually work, and that kept working after the launch-day photos.

Schools were the clearest example.
Parents asking the same questions every day. Teachers re-entering the same data in three places. Administrators running everything through registers and group chats.

So we started building for that, and Dreamlytix School became our flagship product.

Today, Dreamlytix builds websites, admin panels, mobile apps and SaaS platforms for businesses and institutions. The idea hasn't changed since day one:

Understand the problem first. Then build the system around it.

We're early in this journey, and we'd rather show our work than make big claims. That's what this page will be for.
```

6. **CTA:** Follow the page to follow the journey. Ask Supratim to reshare from his personal profile, adding a line of his own.
7. **Hashtags:** #FounderStory #BuildInPublic #Dreamlytix #IndianStartups #EdTech
8. **Creative concept:** A real photo of Supratim (with the team, if there is one) at work: a laptop and a whiteboard sketch of an architecture. Authentic beats polished. Brand overlay: a thin gradient bar along the bottom.
9. **AI image prompt** (only for a background or frame. **Use a real photo of the founder.** Never generate a fake founder.):
   > Clean branded photo frame template for a LinkedIn founder post, 4:5 portrait. A central rectangular photo area with softly rounded corners (leave it as a neutral grey placeholder), occupying the top 75% of the canvas. Below it, an off-white #F8FAFC panel with generous padding for a two-line quote. A thin horizontal accent line in a blue-to-teal gradient (#2563EB → #14B8A6) separates the photo from the panel. Subtle grain texture, soft natural light, minimal and editorial, like a modern tech-company "about us" page. No text, no people generated. Leave the bottom-left corner clear for the logo.

   *Quote overlay: "Understand the problem first. Then build the system around it." — Supratim Das, Founder & CEO*
10. **Dimensions:** 1080×1350
11. **Format:** Founder/team photo
12. **Target audience:** The founder's network, the Indian startup community, potential hires, early clients
13. **Reader action:** Follow, and react to the founder's reshare.
14. **Long-term contribution:** Puts a face to the brand and seeds founder-led distribution, which will drive most early reach.

---

### POST 3: "One system, three surfaces"

1. **Post number:** 3
2. **Headline / hook:** *When a client asks us for "a website", we usually ask three questions back.*
3. **Main objective:** Show clearly what Dreamlytix builds (websites, admin panels, mobile apps, SaaS) and how they fit together.
4. **Why now:** The reader now knows why we exist and who we are. Next comes "what exactly do you do?", answered in a way that reinforces the connected-system idea.
5. **Post copy:**

```
When a client asks us for "a website", we usually ask three questions back:

1. Who updates it after launch?
2. Where does the data from your enquiry form actually go?
3. Do your customers, students or staff need it on their phones?

The answers usually show they need more than a website. They need a system.

Here's how we think about it at Dreamlytix:

🌐 Website: the public face. Services, updates, galleries, enquiries. Fast, responsive, found on Google.

🛠 Admin panel: the control room. Your team updates content, manages records and handles enquiries without calling a developer.

📱 Mobile app: the daily touchpoint. Android and iOS, with notifications that reach people where they are.

☁️ SaaS and enterprise apps: when the system itself becomes the product, or runs the business internally. Multi-tenant platforms, dashboards, internal tools.

Built together, all of them read from and write to the same backend. Update something once, and it's current everywhere.

That's the difference between owning three products and owning one system.

Swipe through to see how the pieces connect →
```

6. **CTA:** "Swipe through" (carousels get more time spent on the post). In the first comment: "Building something that needs one of these? Our solutions are at dreamlytix.com."
7. **Hashtags:** #WebDevelopment #MobileAppDevelopment #SaaSDevelopment #AdminPanel #Dreamlytix
8. **Creative concept:** A 6-slide carousel. (1) Hook: "You don't need a website. You need a system." (2) Website. (3) Admin panel. (4) Mobile app. (5) Architecture: all three connected to one backend and database. (6) "One system, not three projects", with the logo.
9. **AI image prompt** (cover slide):
   > Isometric 3D illustration, 4:5 portrait, for a software company carousel cover. Three device objects arranged in a gentle triangle: a laptop showing an abstract website layout, a desktop monitor showing an abstract dashboard with charts and tables (admin panel), and a smartphone showing an abstract app interface. Fine glowing connection lines in a blue-to-teal gradient (#2563EB → #14B8A6) run from each device down to a single glowing cube at the bottom center labelled with no text (it represents a shared backend). Light off-white background #F8FAFC with very soft shadows. Screens show abstract UI blocks only, no readable text. Bright, clean, even lighting. Leave the top 25% empty for a bold headline. Clear bottom-left corner for the logo. Professional SaaS illustration style, minimal, premium.

   *Inner slides: the same style, one device highlighted per slide. Slide 5 is a flat architecture diagram (Website / Admin / App → API → Database → Cloud) that you can draw in Figma.*
10. **Dimensions:** 1080×1350 per slide (PDF)
11. **Format:** Carousel
12. **Target audience:** SME owners, founders, institutions planning a digital presence
13. **Reader action:** Swipe through, save the post, and visit the site from the first comment.
14. **Long-term contribution:** Sets out the service lines in a memorable framework, so every future project post slots into it.

---

### POST 4: "Introducing Dreamlytix School"

1. **Post number:** 4
2. **Headline / hook:** *"Did my child reach school?" Parents ask this every day. Most schools still answer it with a phone call.*
3. **Main objective:** Launch the flagship product through the parent's and the school's problem.
4. **Why now:** Posts 1–3 built context and trust. The reader now understands our philosophy, so the flagship lands as proof of it rather than as an ad.
5. **Post copy:**

```
"Did my child reach school?"
"When will the bus arrive?"
"What's today's homework?"
"When are the results out?"

Parents ask these questions every day.
In most schools, the answers live in registers, notice boards, diaries and WhatsApp forwards, and the school office spends hours relaying them.

We built Dreamlytix School to fix that.

It's a white-label school management platform, which means every school gets its own branded app, with its own name, logo and colours, on Android and iOS.

What's inside:
✓ Attendance, with daily alerts to parents
✓ Bus tracking: routes and pickup alerts
✓ Exams & results, from scheduling to publishing
✓ Notices that reach every parent instantly
✓ Teachers & staff management
✓ Students & parents, with records linked to parent accounts
✓ Daily tasks and homework
✓ Achievements, so good news gets shared too

One platform for the school office, the teachers and the parents.

It's the product we're most proud of, and the clearest example of how we build: start with the problem, then connect everything around it.

If you run or work with a school, we'd love to show you a demo.
```

6. **CTA:** "Comment 'DEMO' or message us to see it in action." Put the link to the Dreamlytix School section in the first comment.
7. **Hashtags:** #EdTech #SchoolManagementSoftware #DreamlytixSchool #DigitalEducation #ParentApp #Education
8. **Creative concept:** A hero product shot. Two or three **real** app screenshots in phone mockups (parent home screen, attendance alert, notice), fanned out on a light background, with eight small module icons in a row underneath.
9. **AI image prompt** (scene and mockup only. **Place real screenshots in the phones afterwards.**):
   > Premium product hero scene, 4:5 portrait. Three modern smartphones (no brand logos) floating at slight angles in a fan arrangement, center-right of the frame. Screens are solid flat placeholder rectangles in light grey for compositing real app screenshots later. Soft off-white background #F8FAFC with a large, very soft blue-to-teal gradient glow (#3B82F6 → #14B8A6) behind the phones. A subtle reflective floor surface with soft shadows. Bright, clean studio lighting from the top-left. Bottom 20%: an empty band reserved for a row of 8 small icons. Top-left: space for a two-line headline. Apple-keynote-style product photography, minimal, high-end SaaS aesthetic. No text.

   *Headline: "Every school deserves its own app." Sub-line: "Dreamlytix School · Android & iOS · White-label"*
10. **Dimensions:** 1080×1350
11. **Format:** Product screenshot (in mockups). Optionally a second version as a 20–30 second screen recording.
12. **Target audience:** School owners, principals, trustees, school administrators, education entrepreneurs
13. **Reader action:** Comment "DEMO", or message the page to book a demo.
14. **Long-term contribution:** Establishes Dreamlytix as a product company with an owned SaaS product, not only a services agency. This is the strongest credibility signal you have.

---

### POST 5: "A school day, before and after"

1. **Post number:** 5
2. **Headline / hook:** *7:40 AM. A school bus is running late. Here's what happens next, in two different schools.*
3. **Main objective:** Show the transformation concretely, through a day in the life rather than a feature list.
4. **Why now:** Post 4 said what the product is. Post 5 shows what changes for the people using it. That's what convinces decision-makers.
5. **Post copy:**

```
7:40 AM. A school bus is running 20 minutes late.

School A (the traditional way):
The office phone starts ringing. Parents call the driver, the class teacher, each other. Someone posts in a WhatsApp group. Half the parents never see it.

School B (on Dreamlytix School):
Parents check the app.

That small difference repeats all day:

🕘 9:00 AM — Attendance
A: Paper register, summarised later by hand.
B: Teachers mark it in the app. Parents get an alert.

🕐 1:00 PM — Notice about tomorrow's holiday
A: Printed circular, diary note, group forwards.
B: Published once, delivered to every parent.

🕓 4:00 PM — Homework
A: Written in diaries, sometimes copied incorrectly.
B: Posted as a daily task, visible to parents at home.

📊 Exam week — Results
A: Marks compiled in spreadsheets, report cards printed.
B: Marks entered and results published to parents.

Digital transformation in a school doesn't mean replacing teachers with technology.
It means giving the school back the hours it spends relaying information.

Swipe through the full day →

What's the most time-consuming communication task in your school?
```

6. **CTA:** A question in the post, plus "Book a demo" in the first comment.
7. **Hashtags:** #DigitalTransformation #EdTech #SchoolLeadership #DreamlytixSchool #FutureOfEducation
8. **Creative concept:** A carousel built as a split-screen timeline. Each slide is one time of day: left side "Before" (muted, grey, paper icons), right side "With Dreamlytix School" (bright, a **real** app screenshot in a phone frame). The last slide: "Give your school its hours back", with the logo and "Book a demo".
9. **AI image prompt** (cover and template):
   > Split-screen editorial illustration, 4:5 portrait, for an education-technology carousel cover. Left half: desaturated warm-grey tones showing a cluttered school office desk from above, with a paper attendance register, a landline phone, sticky notes and a printed circular, in a flat minimal vector style. Right half: bright, clean off-white #F8FAFC showing a single modern smartphone on a tidy desk, its screen a blank placeholder rectangle, with soft blue-to-teal glow accents (#2563EB → #14B8A6). A thin vertical divider line down the center. Top band: empty space for a time label and headline. Soft, even lighting. Flat vector illustration with subtle depth, professional SaaS aesthetic, no text, no faces.
10. **Dimensions:** 1080×1350 per slide (PDF, 7 slides)
11. **Format:** Carousel (mixed: illustration plus real screenshots)
12. **Target audience:** Principals, school owners, administrators, and parents (who often share posts like this with their school)
13. **Reader action:** Comment with their biggest pain point, share it with a school they know, and book a demo.
14. **Long-term contribution:** Creates a reusable sales asset. The same carousel works in WhatsApp pitches, demo decks and school meetings.

---

### POST 6: "Novacoat: building trust for a business that works with its hands"

1. **Post number:** 6
2. **Headline / hook:** *A painting and waterproofing business wins work on trust. But before a customer calls, they Google you.*
3. **Main objective:** Show a real, live client project as problem → solution → outcome.
4. **Why now:** The reader has seen our philosophy and our product. Next they ask, "Do they do this for other businesses?" Novacoat is live, outside education, and shows range.
5. **Post copy:**

```
A painting and waterproofing business wins work on trust: referrals, past projects, the quality of the finish.

But today, before a customer calls, they search.
And for a lot of businesses like this, what they find is a phone number, a few photos, or nothing at all.

That was the challenge with Novacoat, a painting, waterproofing and specialised-coatings business from Murshidabad, West Bengal, serving clients across India.

The problem
Their work was strong, but nothing online showed it: not their range of services, not their commercial work, not why a customer should pick them.

What we built
→ A fast, modern website that presents each service clearly, from interior and exterior painting to waterproofing and specialised coatings
→ Dedicated pages for residential and commercial work, so each type of customer finds what's relevant
→ Content structured so the business can grow its services and projects over time
→ Clear contact paths, so a visitor becomes an enquiry

The outcome
[Fill in ONLY with something true and approved by the client, e.g. "Novacoat now shares one link instead of a dozen photos," or a quote from the owner. If you have nothing verified, delete this section and end on the line below.]

The lesson for us: small and mid-sized businesses don't need a flashy website. They need one that does their talking before the first phone call.

You can see it live; link in the comments.
```

6. **CTA:** "See it live (link in comments)." Tag Novacoat's LinkedIn page if they have one, and ask the client's permission before publishing.
7. **Hashtags:** #WebDesign #SmallBusiness #CaseStudy #WestBengal #Dreamlytix
8. **Creative concept:** A real screenshot of novacoat.co.in in a laptop mockup, with a mobile view beside it. A small "Case study" tag top-left. Three slim captions underneath: Problem · Solution · Live.
9. **AI image prompt** (scene only. **Composite the real Novacoat screenshots.**):
   > Clean device-mockup scene, 4:5 portrait. A modern silver laptop (no brand logo) open at a slight three-quarter angle, center-left, with a smartphone standing upright to its right, overlapping slightly. Both screens are flat light-grey placeholder rectangles for compositing real website screenshots. Background: warm off-white with a subtle texture suggesting a freshly painted wall and soft natural window light from the left, casting gentle shadows. A faint swatch strip of paint colours in the far background corner, slightly out of focus. Top 20% clear for a headline. Bottom band clear for three small labels and the logo. Professional architectural-photography mood, premium, minimal, no text.
10. **Dimensions:** 1080×1350
11. **Format:** Product screenshot (a project screenshot in a mockup). Optionally a 3-slide carousel: Problem / Solution / Live.
12. **Target audience:** SME owners, contractors, service businesses, local entrepreneurs
13. **Reader action:** Click through to the live site, and think about their own business's web presence.
14. **Long-term contribution:** The first portfolio proof, and a template for every future case study (problem → solution → outcome).

---

### POST 7: "How we make engineering decisions"

1. **Post number:** 7
2. **Headline / hook:** *Clients rarely ask what technology we use. They ask, "Will this still work in two years?" Our engineering choices start from that question.*
3. **Main objective:** Show technical depth and engineering maturity in language non-engineers can follow.
4. **Why now:** By now the reader has seen real products and projects. Showing how we build them comes next, and it reassures technical buyers (CTOs, founders) evaluating us.
5. **Post copy:**

```
Clients rarely ask what technology we use.
They ask: "Will this still work in two years?"

That question drives most of our engineering decisions at Dreamlytix. A few principles we follow:

1. Proven tools for the parts that can't fail.
React, Next.js and React Native on the front. Node.js with MongoDB or PostgreSQL behind. AWS and modern cloud infrastructure underneath. Not because they're trendy, but because they're well understood, well supported, and easy for any good team to maintain.

2. TypeScript by default.
Typed code catches whole categories of bugs before users ever see them, and makes a codebase readable for the next developer.

3. Security from the start, not added at the end.
Authentication, security headers and role-based access go into the first version, not a later "security phase".

4. One backend, many surfaces.
Website, admin panel and mobile app share the same API and data, so a change made once shows up everywhere.

5. Design for change.
A school adds a module. A business adds a branch. A good system grows without being rewritten.

6. AI where it earns its place.
We work with models like OpenAI and Claude, but we only add AI where it removes real work, not to add a buzzword.

Good engineering is mostly invisible. You notice it when nothing breaks.

Engineers reading this: what's one principle you'd add?
```

6. **CTA:** An engineering question (invites developers to comment, which spreads the post into their networks).
7. **Hashtags:** #SoftwareEngineering #TypeScript #NextJS #ReactNative #NodeJS #CloudArchitecture
8. **Creative concept:** A dark-mode, clean, layered architecture diagram. Top layer: three surfaces (Web, Admin, Mobile). Middle: an API layer. Bottom: data (MongoDB / PostgreSQL) and cloud (AWS). A side rail: "AI services". Small monochrome tech logos sit inside their layers, not as a logo wall.
9. **AI image prompt:**
   > Elegant dark-mode technical architecture visual, 4:5 portrait. A layered stack of three translucent glass horizontal panels floating in perspective, stacked vertically with even spacing, on a deep slate background #0F172A. Top panel: three small glowing device icons (browser, dashboard, phone). Middle panel: a network of fine connecting nodes representing an API layer. Bottom panel: cylinder database shapes and a cloud form. Thin vertical light beams in a blue-to-teal gradient (#2563EB → #0891B2 → #14B8A6) connect the layers. A subtle grid floor fading into darkness. Cool, cinematic rim lighting, soft bloom on the glow lines. Leave the left 30% or the top band clear for headline text. Premium developer-tool marketing aesthetic, like Vercel or Supabase visuals. No text, no logos.

   *Add layer labels and small monochrome tech logos in Figma. Headline: "Good engineering is invisible."*
10. **Dimensions:** 1080×1350
11. **Format:** Infographic (architecture diagram)
12. **Target audience:** CTOs, technical founders, developers, technically minded decision-makers, potential hires
13. **Reader action:** Comment with a principle of their own, and save or share it.
14. **Long-term contribution:** Builds technical credibility, attracts engineering talent, and gives developers a reason to engage, which widens reach.

---

### POST 8: "The hidden cost of disconnected systems"

1. **Post number:** 8
2. **Headline / hook:** *Your website, admin panel and app might each work perfectly, and your business can still be losing hours every week.*
3. **Main objective:** Thought leadership. Teach something useful and position Dreamlytix as the people who solve it.
4. **Why now:** After proof (Posts 4–7), an insight post turns "they're capable" into "they understand my business". It also brings back the theme from Post 1, which closes the loop.
5. **Post copy:**

```
Your website works.
Your admin panel works.
Your app works.

And your business can still be losing hours every week, because they don't work together.

We call it the copy-paste tax. It shows up like this:

→ An enquiry arrives on the website and gets typed into a spreadsheet by hand.
→ A price changes in the admin panel, but the website still shows the old one.
→ The app has its own login, its own database, its own version of the truth.
→ Every report means exporting from three places and merging in Excel.
→ Three different vendors, and when something breaks, each one points to the other two.

None of these looks like a crisis. Together, they're a constant drain.

How to tell if you're paying it:
1. Does anyone on your team re-type data that already exists somewhere?
2. Do you have two places that can show different numbers for the same thing?
3. Would adding a feature require coordinating more than one vendor?

If you answered yes to any of them, the fix usually isn't another tool. It's connecting the ones you have, or rebuilding them on one shared foundation.

That's the work we do at Dreamlytix: one backend, one source of truth, every surface in sync.

Save this checklist for your next tech review.
```

6. **CTA:** "Save this checklist." In the first comment: "Want us to look at your current setup? Message us."
7. **Hashtags:** #DigitalTransformation #BusinessSystems #Automation #SMB #ProductThinking
8. **Creative concept:** A light infographic with two side-by-side diagrams. "Disconnected" shows three boxes, each with its own database, joined by tangled red-orange dashed "manual" arrows and small person icons doing copy-paste. "Connected" shows the three boxes linked to a single shared database with clean blue lines. Underneath sits the three-question checklist.
9. **AI image prompt:**
   > Clean flat-vector infographic illustration, 4:5 portrait, light off-white background #F8FAFC. Top half, left side: three separate rounded rectangles (browser window, dashboard, phone) each sitting on its own small database cylinder, linked by tangled, dashed, muted coral-orange arrows, with tiny minimal person silhouettes carrying documents between them, suggesting manual work. Top half, right side: the same three rectangles connected by straight, clean blue lines (#2563EB) to one single larger database cylinder with a soft teal glow (#14B8A6). A thin divider between the two halves. Bottom 40%: an empty clean panel for a checklist. Even, bright lighting, subtle soft shadows. Modern SaaS explainer style, generous whitespace, no text.

   *Labels in Figma: "Disconnected" / "Connected". Checklist panel: the three questions.*
10. **Dimensions:** 1080×1350
11. **Format:** Infographic
12. **Target audience:** Operations heads, SME owners, school administrators, founders scaling past their first tools
13. **Reader action:** Save, self-diagnose, and message for a review.
14. **Long-term contribution:** Gives Dreamlytix a named concept ("the copy-paste tax") that you can return to in future posts, sales calls and website copy.

---

### POST 9: "Behind the build: a newsroom in Bengali"

1. **Post number:** 9
2. **Headline / hook:** *Building a news website is easy. Building a newsroom is not. Here's what we're working on right now.*
3. **Main objective:** Behind the scenes. Show active work, real engineering problems, and momentum.
4. **Why now:** Before the closing invitation, the reader should see that Dreamlytix is actively building right now, not just showing finished work. Work in progress also feels more human.
5. **Post copy:**

```
Building a news website is easy.
Building a newsroom is not.

One of the projects on our desk right now is The Bengal Eye (দ্য বেঙ্গল আই), a Bengali-language regional news portal. It's still in development, and it's been one of our most interesting builds.

A few problems we're solving:

📰 Bengali-first, done properly
The public site is fully in Bengali, while the admin panel for staff is in English. Typography, search and URLs all have to work well with Bengali script.

⚡ Speed and freshness at the same time
Readers expect pages to load fast. Editors expect corrections to appear instantly. We cache public pages for speed, and every edit from the newsroom refreshes the affected content right away.

🗂 A real newsroom workflow
The admin panel lets staff manage stories and categories, with logins kept separate from the public site.

🔒 Safe by default
Environments are separated, so test content never gets indexed by search engines, and security headers are in place from day one.

It's the same pattern behind everything we build: a public face, a control room behind it, and one source of truth.

We'll share more when it goes live.

[Optional: add one honest line about a challenge or something you learned on this build.]
```

6. **CTA:** "Follow along, and we'll share more when it launches." Ask for comments: "Have you built for regional languages? What surprised you?"
7. **Hashtags:** #BuildInPublic #BehindTheScenes #NextJS #RegionalLanguage #Bengali #Dreamlytix
8. **Creative concept:** A short screen-recording video (20–40 seconds). An editor updates a headline in the admin panel, then cut to the public Bengali site showing the update. If video isn't possible, use a carousel: a desk or workspace photo, an admin panel screenshot, and the public site screenshot.
9. **AI image prompt** (thumbnail or cover frame):
   > Behind-the-scenes developer workspace scene, 4:5 portrait, moody but clean. A wide monitor on a minimal desk shows a split view: on the left an abstract admin dashboard with a list of article rows, on the right an abstract news homepage layout with headline blocks. Both screens are placeholder UI shapes with no readable text. Evening lighting: a warm desk lamp on one side, cool blue screen glow (#2563EB) on the other, the deep slate background #0F172A softly visible. A notebook with hand-drawn wireframe sketches and a cup of chai on the desk add a subtle Indian touch. Shallow depth of field, cinematic, authentic, not stock-like. Top 20% darker for a headline overlay. Clear bottom-left for the logo. No people's faces, no text.
10. **Dimensions:** 1080×1350 (video or cover)
11. **Format:** Short video (preferred), or a carousel of real screenshots
12. **Target audience:** Media and publishing businesses, regional-language founders, developers, existing followers
13. **Reader action:** Watch, follow for the launch, and comment.
14. **Long-term contribution:** Shows range beyond education (media, CMS, regional languages) and sets up a future "launch" post once The Bengal Eye goes live.

> **Before posting:** confirm the client is happy for the project to be shown while it's in development, and only show demo content in screenshots.

---

### POST 10: "What we're building toward"

1. **Post number:** 10
2. **Headline / hook:** *Ten posts ago, we said most organisations run on a website, a spreadsheet and a WhatsApp group. Here's what we think comes next.*
3. **Main objective:** Share the vision (connected systems, education technology, practical AI) and give an open invitation to work together.
4. **Why now:** The reader has seen the why, the who, the what, the product, real projects, engineering and insight. They now have the context to answer an invitation. Referring back to Post 1 rewards the people who followed the whole series.
5. **Post copy:**

```
Ten posts ago, we said most organisations run on a website nobody updates, a spreadsheet nobody trusts, and a WhatsApp group holding it together.

Here's what we're building toward instead.

1. Every institution with its own connected system.
A school, a clinic or a growing business shouldn't need ten disconnected tools. One system: a public website, an admin panel for the team, an app for the people they serve.

2. Education technology that schools can actually adopt.
Dreamlytix School is our commitment to this: white-label, mobile-first, designed for how Indian schools really run. We'll keep building it with schools, not just for them.

3. AI that removes work instead of adding noise.
We're now building AI automations and assistants. The question we ask isn't "where can we add AI?" but "which repetitive task can we take off someone's plate?"

4. Built in India, built to global standards.
Modern stacks, secure by default, products that can scale beyond their first market.

We're early. We'd rather say that honestly and let the work speak.

If you're:
→ a school that wants its own app
→ a founder with a SaaS idea
→ a business that has outgrown its spreadsheets
→ an organisation that wants to see what AI can realistically do for it

we'd like to hear what you're building.

You dream. We build.
```

6. **CTA:** "Message us or book a call (link in comments)." Pin this post to the top of the page for a few weeks.
7. **Hashtags:** #Dreamlytix #FutureOfWork #AIAutomation #EdTech #BuildWithUs #MadeInIndia
8. **Creative concept:** A dark, cinematic visual: a horizon of connected light nodes (schools, businesses, devices) forming one network, with the tagline "You Dream, We Build." Optionally a 30–45 second founder-to-camera video of Supratim saying the four points in his own words, which is the strongest option.
9. **AI image prompt:**
   > Cinematic, minimal vision visual for a technology company, 4:5 portrait. A wide, dark horizon at night, deep slate #0F172A fading to near-black at the top. Across the lower third, a gently curving landscape made of a fine glowing network: small luminous nodes (some shaped subtly like a school building, a shopfront, a smartphone) connected by thin light lines in a blue-to-teal gradient (#2563EB → #0891B2 → #14B8A6), converging toward a soft bright point at the center of the horizon, like sunrise. Subtle atmospheric haze, soft bloom, sense of scale and optimism. Upper half: clean dark negative space reserved for a large headline and tagline. Bottom-left clear for the logo, bottom-right for the website URL. Premium, restrained, futuristic but not sci-fi; no people, no text.

   *Headline: "One connected system for every institution." Tagline beneath: "You Dream, We Build."*
10. **Dimensions:** 1080×1350
11. **Format:** Single image, or a short founder video (recommended)
12. **Target audience:** Everyone in the funnel: schools, founders, SMEs, enterprises exploring AI, and potential partners and hires
13. **Reader action:** Message the page, book a call, or share it with someone who needs it.
14. **Long-term contribution:** Closes the launch arc, sets the north star for all future content, and opens the lead pipeline.

---

## 4. Content calendar

Schedule: **2 posts per week (Tuesday and Thursday)** for 5 weeks. Post between **9:00 and 10:30 AM IST** (if you target Gulf or UK clients later, test 2:00–3:00 PM IST).

| Post | Topic | Content Type | Visual Type | Primary Goal | CTA | Target Audience |
|---|---|---|---|---|---|---|
| 1 | The website, the spreadsheet and the WhatsApp group | Company story / industry problem | Single image (illustration) | Awareness | "Which of the three runs your organisation?" | Business owners, schools, founders, network |
| 2 | Why we started building | Founder journey | Founder/team photo | Humanise the brand | Follow and reshare | Founder's network, startup community |
| 3 | One system, three surfaces | Services / product philosophy | Carousel | Explain the offering | Swipe and visit the site | SMEs, founders, institutions |
| 4 | Introducing Dreamlytix School | Product showcase | Product screenshots (mockups) | Product awareness | Comment "DEMO" | School owners, principals, admins |
| 5 | A school day, before and after | EdTech / transformation | Carousel | Product desire | Share a pain point and book a demo | Principals, admins, parents |
| 6 | Novacoat case study | Real project showcase | Project screenshot (mockup) | Credibility | See it live | SMEs, service businesses |
| 7 | How we make engineering decisions | Technology insight | Infographic (architecture) | Technical credibility | "What principle would you add?" | CTOs, developers, founders |
| 8 | The copy-paste tax | Educational / thought leadership | Infographic (checklist) | Expertise | Save and message for a review | Ops heads, SMEs, school admins |
| 9 | Behind the build: The Bengal Eye | Behind the scenes | Short video or carousel | Momentum and range | Follow for the launch | Media, developers, followers |
| 10 | What we're building toward | Vision and invitation | Single image or founder video | Leads | Message us or book a call | Everyone: schools, founders, SMEs |

---

## 5. Posting frequency

- **Weeks 1–5: 2 posts per week.** For a new page, consistency matters more than volume. Two strong posts a week is sustainable and keeps the story arc moving without overwhelming new followers.
- **After Post 10: move to 3 per week**, rotating content pillars: product (Dreamlytix School), proof (projects, builds), insight (education, systems, AI), and people (team, behind the scenes).
- **Never post twice in 24 hours** from the page. The second post takes reach from the first.
- **Batch-create:** design all the visuals for a week's posts on one day. Consistency comes from having posts ready in advance, not from writing them on the day.

---

## 6. What to do after every post (organic reach checklist)

**Before posting**
- [ ] Ask Supratim and 3–5 team members or friends to be ready to engage in the first hour.
- [ ] Have the first comment written (the link plus one extra line of value).

**First 60 minutes (the most important window)**
1. **Post the first comment yourself** straight away: the link, or an extra insight.
2. **Founder reshare:** Supratim reshares from his personal profile **with his own 2–3 line take**, never a blank reshare. Personal profiles reach roughly 5–10× more people than new company pages. This is your single biggest lever.
3. **Reply to every comment** within the first hour with a real reply (a question back, not just "Thanks!"). Replies count as engagement and keep the post circulating.
4. **Notify employees:** use the page's "Notify employees" option, and ask everyone to set Dreamlytix as their current employer so they're linked to the page.

**First 24–48 hours**
5. **Comment thoughtfully** (as Supratim, and as the page) on 5–10 posts by schools, edtech leaders, Indian SaaS founders and potential clients. Engagement from others brings people back to the page.
6. **Invite connections to follow the page.** Admins can send a limited number of page invites each month, so prioritise principals, business owners and founders in the founder's network.
7. **Share privately:** send product posts (4, 5) and case-study posts (6) directly to relevant schools and businesses on WhatsApp or by email. That's a natural, non-salesy way to start a conversation.

**Weekly**
8. Check page analytics: impressions, follower growth, and which posts got **saves and comments** (those matter more than likes).
9. Note which topics and formats performed best, and do more of them in the next cycle.
10. Turn good comments into future posts ("Someone asked us X, here's our answer").

**Ongoing habits**
- Never edit a post in its first hour.
- Avoid external links in the post body. Put them in the first comment.
- Use 3–6 relevant hashtags, not 15.
- Tag Novacoat and other clients only with their permission.
- Keep a "claims register": before any metric appears in a post, you must be able to prove it.

---

## 7. Ideas for posts 11–20 (next cycle)

1. **Dreamlytix School module deep-dive series:** one module per post (attendance alerts, exams and results publishing).
2. **"What white-label actually means":** why a school's own branded app matters for trust and parent adoption.
3. **The Bengal Eye launch post**, once it's live.
4. **A practical AI post:** one real automation you've built (only once it exists), shown as before and after.
5. **"Questions to ask before hiring a software agency"**: an educational carousel that builds trust and attracts leads.
6. **Meet the team:** one person per post (role, what they're building).
7. **A myth-buster:** "A mobile app is too expensive for a small school."
8. **Client voice:** a real testimonial or video from Novacoat or a school, once you have one with permission.
9. **A lessons-learned post:** a mistake made on a build and what changed afterwards.
10. **A milestone post:** only real, verifiable milestones (first school live, an app approved on the Play Store or App Store, and so on).

---

## Work log

- **2026-11-18:** Researched dreamlytix.com (live site), plus the local repos `dreamlytix.com`, `novacoat.co.in`, `the-bengal-eye` and `kidlytix-app`, to keep every post factual. Wrote this 10-post LinkedIn launch playbook covering the story arc, full copy, creative briefs, AI image prompts, calendar, posting cadence and engagement checklist. Flagged inconsistencies on the website (metrics, module count, The Bengal Eye's status, bus-tracking readiness) to resolve before launch.
- **2026-11-18:** Designed the Post 1 creative as HTML (`myDocs/linkedin/dreamlytix-post-01-why-we-exist-2026-11-18.html`, using the site logo and brand colours) and rendered it with headless Edge to `myDocs/linkedin/dreamlytix-post-01-why-we-exist-2026-11-18.png`. It is square, 2160×2160 (a 2× render of 1080×1080), because the 4:5 version felt too tall. The top tag reads "Why Dreamlytix exists" instead of "01 / The Why". To change the text, edit the HTML and re-render it. Post 1 went live on the company page on 2026-11-18 with the earlier 4:5 image, which the user chose to keep.
- **2026-11-18:** Prepared Post 2 (founder story): the copy, first comment and founder reshare are in `myDocs/linkedin/dreamlytix-post-02-founder-story-2026-11-18.md`. The image is `myDocs/linkedin/dreamlytix-post-02-founder-story-2026-11-18.png`, a square card with Supratim's real photo (from `supimione.com/public/supratim-das.jpg`), the quote, a career timeline and a "what we build today" strip. The career facts come from the supimione.com Experience section.

### 2026-11-18 — All 10 posts consolidated into Linkedin_Post.html
- New: `myDocs/linkedin/Linkedin_Post.html` holds every post's copy, first comment, founder reshare (Post 2), objective, audience, CTA, notes and the calendar, with Copy buttons. Images are separate PNGs in the same folder (2160×2160), shown next to each post.
- Rendered images for posts 3–10 (single square images). Post 4/5 use real app screenshots with demo data; Post 6 uses live novacoat.co.in screenshots; Post 9 is a workflow diagram because The Bengal Eye has no live deployment (404).
- Copy changes vs the playbook: Post 4 module list limited to real screens (no live bus tracking); Post 5 opener now about attendance; Post 6 has no outcome claims and needs Novacoat's permission; Post 9 has no link.
- Removed: the per-post HTML image sources for posts 1–2 and `dreamlytix-post-02-founder-story-2026-11-18.md` (its content lives in Linkedin_Post.html).
