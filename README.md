# lukeskr.github.io

Personal academic website, built on the [Academic Pages](https://academicpages.github.io/) Jekyll template. Pushing to `master` rebuilds and deploys the site via GitHub Actions ([.github/workflows/jekyll.yml](.github/workflows/jekyll.yml)). Check the **Actions** tab after each push: if the build fails, the live site stays on the previous version.

# Adding new content

Each content type is a folder of Markdown files. Every file starts with a YAML front-matter block between `---` lines. The easiest way to add something is to copy an existing file of the same type and edit it.

General rules:

- **Dates** use the format `YYYY-MM-DD`. Lists are sorted by date (newest first), so the date decides where an item appears.
- **File names** follow `YYYY-short-name.md` (publications use `YYYY-MM-DD-short-name.md`). The name is only used for organisation; the URL comes from `permalink`.
- **`permalink`** must be unique and must not change after publishing, because news items and other pages link to it.
- **Quote values** that contain a colon (`:`), `#`, or start with a special character, e.g. `title: "XRAG'26: Agentic AI"`.
- **Local images** go under `images/` and are referenced *without* the `images/` prefix (e.g. `talks/photo.jpg` → `images/talks/photo.jpg`). Full `https://` URLs work too.
- **Files** (PDFs, slides) go in `files/` and are served at `https://lukeskr.github.io/files/<name>`.
- Every talk, publication and teaching entry appears in the home-page **News** feed automatically, sorted by date (see below).

## Talks: `_talks/`

Shown on `/talks/` as a single list, newest first, with a search box and filter buttons (Talks, Demos, Presentations). The `type` is shown as a label on each talk and decides its filter: a type containing "demo" is a Demo, one containing "presentation" is a Presentation, and anything else (invited talks, panels, podcasts) is a Talk. To override this, set `talk_category: talk`, `demo` or `presentation`.

```yaml
---
title: "Title of the Talk"
collection: talks
type: "Conference presentation"      # e.g. Conference presentation, Conference poster presentation, Live demo, Invited Talk, Invited Panelist
permalink: /talks/short-name-venue-2026
venue: "Full Conference Name, City, Country"
date: 2026-10-16                     # the day of the talk
location: "City, Country"            # used for the talk map
link: "https://project-page.example" # optional
header:
  teaser: "https://.../image.jpg"    # optional thumbnail (used if there are no photos)
photos:                              # optional gallery; the first photo becomes the thumbnail
  - image: talks/my-photo1.jpg       # file at images/talks/my-photo1.jpg
    caption: "Optional caption"
  - image: talks/my-photo2.jpg
excerpt: "One-sentence summary shown in the talks list."
---

Free text for the talk's own page (Markdown). Link to a publication with
[the paper]({{ '/publication/permalink-of-paper' | relative_url }}).
```

## Publications: `_publications/`

Shown on `/publications/` (grouped by `category`) and in the "Selected Publications" list on the CV.

```yaml
---
title: "Paper Title"
collection: publications
category: first_author                # first_author or co_author (headings are set in _config.yml → publication_category)
pubtype: conference                   # journal, conference, poster, or workshop (filter buttons and badge)
permalink: /publication/short-paper-name
link: 'https://project-page.example'  # used by the CV list
header:
  teaser: 'https://.../teaser.jpg'
date: 2026-11-09                      # publication date; sets the year and order
venue: 'Journal or Conference Name'
paperurl: 'https://.../paper.pdf'     # optional "Paper" button
video: 'https://youtu.be/VIDEO_ID'    # optional, YouTube opens in a pop-up
talkvideo: 'https://...'              # optional "Talk" button
slidesurl: 'https://...'              # optional "Slides" button
codeurl: 'https://github.com/...'     # optional "Code" button
doi: '10.1109/XXXX.2026.00049'        # optional, without https://doi.org/
summary: "Two-sentence plain-language summary for the paper's page."
citation: 'Author One, Author Two. (2026). &quot;Paper Title.&quot; <i>Venue</i>, pp. 1-10.'
bibtex: |
  @inproceedings{Key2026,
    author    = {Last, First and Last, First},
    title     = {Paper Title},
    booktitle = {Venue},
    year      = {2026}
  }
---
```

The author list on the card is the part of `citation` before ` (`; your name is automatically made bold, as long as it is written exactly as `author: name` in `_config.yml` ("Lucchas Ribeiro Skreinig").

## Teaching: `_teaching/`

Shown on `/teaching/`, newest first.

```yaml
---
title: "Role or Course Title"
collection: teaching
type: "Teaching assistant"            # shown before the venue, e.g. "Teaching assistant, Graz University of Technology, 2023"
permalink: /teaching/short-name
venue: "University or Organisation"
date: 2026-11-01
location: "City, Country"
excerpt: "One-sentence summary shown in the list."
---

Longer description for the item's own page.
```

The CV's "Teaching & Leadership" section is generated from these entries, newest first. It shows the year, `title`, `venue` and `excerpt`, which these optional fields replace:

```yaml
cv_date: "2023 - 2024"      # instead of the year of `date`
cv_title: "Shorter title"
cv_org: "Teaching Team · Organisation, City"
cv_summary: "Short phrase for the CV."
cv_exclude: true            # leave the entry off the CV
```

## News (home page): automatic

The News feed ([_includes/news-feed.html](_includes/news-feed.html)) lists every entry in `_publications/`, `_talks/` and `_teaching/`, plus any items in `_data/news.yml`, newest first by `date`. Each item links to the entry's own page. The first four are visible; the rest appear behind "Show all news".

The text is generated from the title, type and venue. To control it, add these optional fields to an entry's front matter:

```yaml
news: "Presented **Paper Title** at Conference 2026 in City."  # Markdown; replaces the generated text
news_icon: microphone        # Font Awesome name without "fa-"; default depends on collection and type
news_date_label: "2026"      # replaces the "Mon YYYY" label (dates on 1 January show only the year)
news_exclude: true           # leave this entry out of the feed
```

Use `_data/news.yml` only for news without a page of its own (an award, a new position); the file shows the format.

## CV: `_pages/cv.md` and `files/cv.pdf`

Most of the CV page is hand-written HTML in [_pages/cv.md](_pages/cv.md). "Selected Publications" is generated from `_publications/` and "Teaching & Leadership" from `_teaching/`. Update the education, experience, skills and service sections by hand, and replace `files/cv.pdf` when the PDF changes.

## Talk map

The map data in `talkmap/` is regenerated by the `scrape_talks` GitHub Action from the `location` fields in `_talks/`. The map is currently not linked from the talks page (`talkmap_link: false` in `_config.yml`).

## Checklist for a new item

1. Copy an existing file of the same type, rename it, and edit the front matter.
2. Put any images in `images/` (for talk photos, `images/talks/`) and files in `files/`.
3. Optionally add a short `news:` line to the front matter; otherwise the feed text is generated.
4. For service, also update `_pages/cv.md`.
5. Commit and push, then check that the build on the **Actions** tab succeeds.

---

# Template documentation

The sections below come from the original Academic Pages template.

## Getting Started

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Click the "Use this template" button in the top right.
1. On the "New repository" page, enter your public repository name as "[your GitHub username].github.io", which will also be your website's URL.
1. Edit site-wide configuration in `_config.yml` and double check that the `url` is the one that you just selected in the previous step and that `repository` reflects the correct path for your repository.
1. Add your site content, upload any files (like PDFs, .zip files, etc.) to the `files/` directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.
1. Check status by going to the repository settings, under: Settings -> Pages -> Source: GitHub Actions
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

### Additional Tutorials

Additional tutorials for working with the Academic Pages template can be found at the following sites:
- https://jayrobwilliams.com/posts/2020/06/academic-website/

## Running locally

When you are initially working on your website, it is very useful to be able to preview the changes locally before pushing them to GitHub. To work locally you will need to:

1. Clone the repository and made updates as detailed above.

### Using a different IDE
1. Make sure you have ruby-dev, bundler, and nodejs installed
    
    On most Linux distributions and [Windows Subsystem Linux](https://learn.microsoft.com/en-us/windows/wsl/about) the command is:
    ```bash
    sudo apt install ruby-dev ruby-bundler nodejs
    ```
    If you see error `Unable to locate package ruby-bundler`, `Unable to locate package nodejs `, run the following:
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```
    then try running `sudo apt install ruby-dev ruby-bundler nodejs` again.

    On MacOS the commands are:
    ```bash
    brew install ruby
    brew install node
    gem install bundler
    ```
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.

    If you see file permission error like `Fetching bundler-2.6.3.gem ERROR:  While executing gem (Gem::FilePermissionError) You don't have write permissions for the /var/lib/gems/3.2.0 directory.` or `Bundler::PermissionError: There was an error while trying to write to /usr/local/bin.`
    Install Gems Locally (Recommended):
    ```bash
    bundle config set --local path 'vendor/bundle'
    ```
    then try run `bundle install` again. If succeeded, you should see a folder called `vendor` and `.bundle`.

1. Run `npm run build` to generate the minimized version of the JavaScript files used by the template. This command will create the file `assets/js/main.min.js`, which is excluded from the repository in favor of building the minimized JavaScript on GitHub as part of the deployment process.

1. Run `jekyll serve -l -H localhost` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change to Markdown (*.md) and HTML files, while changes to the core template and configuration (i.e., `_config.yml`) will require stopping and restarting Jekyll.
    You may also try `bundle exec jekyll serve -l -H localhost` to ensure jekyll to use specific dependencies on your own local machine.

If you are running on Linux it may be necessary to install some additional dependencies prior to being able to run locally: `sudo apt install build-essential gcc make`

## Using Docker

Working from a different OS, or just want to avoid installing dependencies? You can use the provided `Dockerfile` to build a container that will run the site for you if you have [Docker](https://www.docker.com/) installed.

You can build and execute the container by running the following command in the repository:

```bash
chmod -R 777 .
docker compose up
```

You should now be able to access the website from `localhost:4000`.

### Using the DevContainer in VS Code

If you are using [Visual Studio Code](https://code.visualstudio.com/) you can use the [Dev Container](https://code.visualstudio.com/docs/devcontainers/containers) that comes with this Repository. Normally VS Code detects that a development container configuration is available and asks you if you want to use the container. If this doesn't happen you can manually start the container by **F1->DevContainer: Reopen in Container**. This restarts your VS Code in the container and automatically hosts your academic page locally on http://localhost:4000. All changes will be updated live to that page after a few seconds.

# Maintenance

Bug reports and feature requests to the template should be [submitted via GitHub](https://github.com/academicpages/academicpages.github.io/issues/new/choose). For questions concerning how to style the template, please feel free to start a [new discussion on GitHub](https://github.com/academicpages/academicpages.github.io/discussions).

This repository was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License (see LICENSE.md). It is currently being maintained by [Robert Zupko](https://github.com/rjzupkoii), and additional maintainers would be welcome.

## Bugfixes and enhancements

If you have bugfixes and enhancements that you would like to submit as a pull request, you will need to [fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) this repository as opposed to using it as a template. This will also allow you to [synchronize your copy](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) of the template to your fork as well.

Unfortunately, one logistical issue with a template theme like Academic Pages that makes it a little tricky to get bug fixes and updates to the core theme. If you use this template and customize it, you will probably get merge conflicts if you attempt to synchronize, although [rebasing](https://git-scm.com/docs/git-rebase) the changes from this template will work along with manually [cherry picking](https://git-scm.com/docs/git-cherry-pick) the relevant commits. If you are not comfortable with the Git command line, you can save your various `.yml` configuration files and Markdown files, delete the repository, and fork it again. 

---
<div align="center">
    
![pages-build-deployment](https://github.com/academicpages/academicpages.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)
[![GitHub contributors](https://img.shields.io/github/contributors/academicpages/academicpages.github.io.svg)](https://github.com/academicpages/academicpages.github.io/graphs/contributors)
[![GitHub release](https://img.shields.io/github/v/release/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/releases/latest)
[![GitHub license](https://img.shields.io/github/license/academicpages/academicpages.github.io?color=blue)](https://github.com/academicpages/academicpages.github.io/blob/master/LICENSE)

[![GitHub stars](https://img.shields.io/github/stars/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io)
[![GitHub forks](https://img.shields.io/github/forks/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/fork)
</div>
