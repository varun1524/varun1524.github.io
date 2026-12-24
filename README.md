# Varun Shah

Personal portfolio built with Astro. GitHub Pages serves the static output in `dist/`. The site includes a printable résumé, sitemap and custom 404 page.

## Local development

Use Node.js 26, as pinned in [the Node version file](.nvmrc). Run the following commands from the repository root.

```sh
npm ci --ignore-scripts
npm run dev
```

Open [the development site](http://127.0.0.1:4321/varunshah.github.io/).

## Editing

- Update job history, projects, skills, education and social links in [profile.ts](src/lib/profile.ts). Work Experience and the résumé share the same data.
- Edit the summary and interests in [about.astro](src/pages/about.astro). Keep the timeline in [profile.ts](src/lib/profile.ts) in chronological order. Give each degree and full-time role a `shortName` for compact screens. Set `internship: true` on internships to show them in their own list below the milestones. [CareerTimeline.astro](src/components/CareerTimeline.astro) renders both lists.

Keep editable résumé documents in the project root or outside the checkout. Files in `public/` are copied to the site.

### Timeline logos

The [local logos](public/logos/) identify the institutions in the timeline. Each mark belongs to its respective owner. The adjacent text names the organization, so the images have empty alt text. Use `logo: null` for a plain timeline point when no verified logo is available.

The marks come from [GTU](https://gsms.gtu.ac.in/wp-content/uploads/2023/02/LogoTrans.png), [Capgemini](https://www.capgemini.com/wp-content/themes/capgemini2025/resources/assets/images/capgemini-mobile-logo-blue.svg), [San Jose State](https://www.sjsu.edu/aspis/media/brand/icon-spartan-withbackground.svg), [DreamWorks](https://www.dreamworks.com/images/favicon/android-icon-192x192.png), [blinkpad](https://blinkpad.com/homepage/logo-MITNEu3g.svg), [AWS via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Amazon_Web_Services_Logo.svg) and [Oracle](https://www.oracle.com/asset/web/favicons/favicon-192.png). The university images were sized for the web. The blinkpad symbol comes from the company's SVG without the adjacent wordmark.

## Test the deployment build

```sh
npm run check
npm run build
npm test
npm run preview
```

The tests check that required pages exist, local links and assets stay within the Pages path, the sitemap lists only the public portfolio pages, and the artifact excludes source documents and symlinks. The browser’s Print command on the résumé page uses a US Letter layout.

## GitHub Pages

Choose **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. The [workflow](.github/workflows/pages.yml) validates pull requests targeting `main`. Pushes to `main` and manual runs on `main` deploy the verified `dist/` artifact through the `github-pages` environment. The deploy job alone receives permission to publish.

With the current repository name the default address is `https://varun1524.github.io/varunshah.github.io/`. The build reads the URL returned by GitHub Pages and uses it for routing and metadata. Set `PAGES_URL` locally to test a different site address. Use [the URL helper](src/lib/urls.ts) for internal links so they also work under a repository subpath.

See [GitHub’s Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [Astro’s deployment guide](https://docs.astro.build/en/guides/deploy/github/).

DM Sans and Source Serif 4 are bundled locally. Their [licenses](public/fonts/) are included in the build.
