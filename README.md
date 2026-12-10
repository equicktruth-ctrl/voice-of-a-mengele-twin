# Voice of a Mengele Twin

A first draft of a small website for Sora, so her rabbis can read it with her and say what to keep and what to add. The pages are plain HTML. There is nothing to install and nothing to build.

The look follows the quiet therapy site already made for the family: a sand background, sage green, a soft terracotta line, Lora for the headings, and Inter for the text. Her name appears here as Sora only.

A thin bar at the top of every page says **Draft for review**. The site also asks search engines not to list it.

## Turn on GitHub Pages

Do this after the draft is merged into the main branch.

1. Open this project on GitHub.
2. Go to **Settings**.
3. Open **Pages** (in the left sidebar).
4. Under **Build and deployment**, set the source to **Deploy from a branch**.
5. Set the branch to **main**, and set the folder to **/(root)**.
6. Save.

GitHub will publish the site. The address should be:

https://equicktruth-ctrl.github.io/voice-of-a-mengele-twin/

The first time can take a minute or two. Until those settings are saved, that address will not show the site.

## The pages

- `index.html` — Home
- `story.html` — Her Story
- `talks.html` — Talks
- `testimonials.html` — What listeners say
- `host.html` — Host an Event
- `photos.html` — Photos
- `contact.html` — Contact

The menu at the top is repeated on each page. If you change a link, change it on all seven pages. The same is true of the footer.

## Where the placeholders are

Anything in square brackets is waiting for Sora and the family. Please do not read those lines aloud as if they were finished.

- **Her Story:** [Childhood before the war], [Liberation and after], [Life and family in America], [Why she speaks today].
- **Talks:** the length of a talk, campuses and communities in Virginia and Colorado, and testimony videos. She asks that talks not be recorded. A video belongs here only if she later chooses to share it.
- **Testimonials:** words from students and other people who heard her. Every card is empty. Use a first name or an initial only, plus audience member or student, and the event or city and year. Do not add full names or organizations unless that person has asked to be named. Do not write a quotation until the family sends the real words.
- **Host an Event:** the length of a visit, travel, accommodation, honorarium, and the speaker-kit files (a short bio PDF, a long bio PDF, a high-resolution photo, and a sample flyer). The short bio and the long bio are already written on that page as text, with brackets where more is needed.

## Photos

Web-sized photos are in `assets/img/`. Captions on the Photos page give the event, the date, and the credit. They are for this review draft.

## The inquiry form

On the Contact page, **Send inquiry** opens the visitor’s own email program. The address is not printed on the page. It lives in `script.js`, next to a note that this should later be swapped for a form service with spam protection. The website does not store the message.

## A note on privacy

Every page includes a `noindex` tag, and `robots.txt` asks crawlers to stay out. There are no analytics and no social links.

Lora and Inter are included under the SIL Open Font License. The license files are in `assets/fonts/`.
