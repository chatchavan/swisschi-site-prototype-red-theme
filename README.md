# 🇨🇭 SwissCHI website prototype: Swiss-flag red theme

This is a prototype for the board of the Swiss ACM SIGCHI Chapter. Click through it to decide which of its features you want for the new website. The official site is still <https://swisschi.acm.org>.

**Open the prototype:** <https://chatchavan.github.io/swisschi-site-prototype-red-theme/>

## 🇨🇭 What it explores

This prototype has the same pages, text and features as its sibling [Base](https://github.com/chatchavan/swisschi-site-prototype-base) ([open Base](https://chatchavan.github.io/swisschi-site-prototype-base/)). Only the look is different, so you can compare the two page by page.

1. **Swiss-flag red.** The header, page titles and footer are white on the red of the Swiss flag (`#DA291C`). Links, section headings and lines are red. Longer texts stay black on white so that they are easy to read.
2. **Swiss flag emojis, as many as fit.** They mark the site name, menu, headings, institutions, events, news, links to forms, photo captions, page titles in the browser tab, the submission form and the tutorial. The footer has a row of 26, one for each canton.

Some places have no flags on purpose: people's names, email and web addresses, quotations, paper titles, the texts written by the research groups, and names of organizations that are not Swiss.

Like Base, it has a form for submitting news and events, and every research group can edit its own entry.

## 🇨🇭 What to try

### 🇨🇭 Submit news or an event

Open **News & Events** and click *Submit it with our form on GitHub*. The form asks for a title, text, date, location, link and pictures. A submission becomes an "issue", a public message in this repository where the board can ask questions.

A submission does not appear on the website by itself. A board member adds it:

- An event becomes a file in [`_events`](_events). It moves from "Upcoming events" to "Past events" by itself when its day is over.
- A news item becomes a file in [`_news`](_news). It gets its own page and is listed under its year.

The easiest way is to copy an existing file in the same folder and change the text.

### 🇨🇭 Edit a group's entry

Open **Groups** and click *Edit this page* next to any group. GitHub opens the file of that group. Group members who are not on the board get their own copy, change it there and send it back as a "pull request". Nothing goes online until a board member clicks **Merge pull request**.

The first paragraph of the Groups page links to a [tutorial](docs/edit-your-group-page.md) written for people who have never used GitHub. It also explains how to add a new group.

The Groups page is put together from the files in [`_groups`](_groups) and sorted by institution.

## 🇨🇭 Questions for the board

- Do you prefer this red look or the quiet one of Base? You can also combine them, for example Base with a red header.
- Are there too many flags, too few, or the right number? Where would you remove some first?
- Is it acceptable that people need a GitHub account to submit news or edit their group? Email remains possible for everyone else.
- Who checks submissions and group changes, and how quickly?
- News items are now separate pages, listed by year. Do you prefer this to the single long page of the current site?

## 🇨🇭 What differs from the current site

- The Ubiquitous Computing Research Group is listed under the University of Italian Switzerland, as its own text says. The current site shows it below Rapperswil.
- Two photos (Lugano 2025 and Yokohama 2025) are missing because the originals are no longer available.
- Links that pointed to the wrong address were corrected. Section headings without any text were left out of the privacy policy.
- The privacy policy still describes comments, logins and cookies of the current WordPress site. This prototype has none of these, so the text needs a new version before launch.
- The names and election date on the Chapter page are unchanged from the current site. Please check them.

## 🇨🇭 Changing the look or making a copy

- All colors are in [`assets/css/colors.css`](assets/css/colors.css).
- Most flags are added by the last section of [`assets/css/site.css`](assets/css/site.css), not typed into the texts. Authors do not need to add any.
- The site name, the repository name and the web path are at the top of [`_config.yml`](_config.yml). All "Edit this page" and form links follow from them.

The typeface is [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk), used under the [SIL Open Font License](assets/fonts/OFL.txt).

Windows does not have flag emojis and shows the letters "CH" instead. The website therefore brings its own flag, so that everyone sees it. The browser tab and the pages on GitHub (this page, the form, the tutorial) cannot do this and may show "CH" on Windows. The flag is from [Twemoji](https://github.com/twitter/twemoji) by Twitter and contributors, used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and reduced to this one flag ([details](assets/fonts/twemoji-LICENSE.txt)).
