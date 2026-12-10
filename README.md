# Voice of a Mengele Twin

A first draft of a small website. The pages speak as Sora, in the first person, or simply as from Sora. They are plain HTML. There is nothing to install and nothing to build.

The look follows the quiet therapy site: a sand background, sage green, a soft terracotta line, Lora for the headings, and Inter for the text. Her name appears here as Sora only.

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
- `story.html` — My Story
- `talks.html` — Talks
- `testimonials.html` — What listeners say
- `host.html` — Invite me to speak
- `photos.html` — Photos
- `contact.html` — Write to me

The menu at the top is repeated on each page. If you change a link, change it on all seven pages. The same is true of the footer.

## Where the placeholders are

Anything in square brackets is still open. On the site those blanks say [to come] or [Sora's words here]. Please do not read them aloud as if they were finished.

- **My Story:** [Childhood before the war], [Liberation and after], [Life in America], [Why I speak].
- **Talks:** the length of a talk, campuses and communities in Virginia and Colorado, and testimony videos. The page says talks are not to be recorded. A video belongs here only with permission.
- **Testimonials:** words from students and other people who heard her. Every card is empty. Use a first name or an initial only, plus audience member or student, and the event or city and year. Do not add full names or organizations unless that person has asked to be named. Do not write a quotation until the real words are in hand.
- **Invite me to speak:** travel, accommodation, honorarium, and the speaker-kit files (a short bio, a long bio, a high-resolution photo, and a sample flyer). The short bio and the long bio are already on that page as text, with brackets where more is needed.

## Photos

Web-sized photos are in `assets/img/`. Captions on the Photos page give the event, the date, and the credit. They are for this review draft.

## The inquiry form

On the Contact page, **Write to me** opens the visitor’s own email program. The address is not printed on the page. It lives in `script.js`, next to a note that this should later be swapped for a form service with spam protection. The website does not store the message.

## A note on privacy

Every page includes a `noindex` tag, and `robots.txt` asks crawlers to stay out. There are no analytics and no social links.

Lora and Inter are included under the SIL Open Font License. The license files are in `assets/fonts/`.
