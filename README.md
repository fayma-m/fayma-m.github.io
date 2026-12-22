# Dr. Fayma Mushtaq — Academic Portfolio
Static, responsive HTML5/CSS3/vanilla JavaScript website intended for **fayma-m.github.io**. No build, framework, paid hosting, API credentials, or third-party JavaScript is required.

## Preview on Windows or macOS
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, Firefox or Safari. Keep the other files next to it.
3. Search the journal articles by keyword or year; the entire publication list can also be expanded. Resize the browser to check the mobile navigation.

## Publish with GitHub Pages
1. Sign into GitHub at https://github.com/login using the account associated with fayma.ubd@gmail.com. Confirm the username is **fayma-m**.
2. Open https://github.com/new. Set Owner to **fayma-m** and Repository name to **fayma-m.github.io**. Select Public and create the repository. If that repository already exists, use it instead; review existing files before overwriting.
3. In the repository, choose Add file → Upload files (or the initial uploading link). Upload the **contents** of this ZIP, not the ZIP itself or a containing directory: index.html, styles.css, script.js, README.md, and .nojekyll. The index.html file must be at the repository root. If the upload interface hides dotfiles, create an empty file named .nojekyll using Add file → Create new file.
4. Commit the files to the main branch.
5. Open Settings → Pages (under Code and automation). Under Build and deployment, select Deploy from a branch. Select main and /(root) and Save.
6. Wait for deployment. In Settings → Pages, use the displayed Visit site link, or visit https://fayma-m.github.io/ . It can take several minutes. If deployment fails, inspect the Actions tab.
7. To update the site, edit/upload the same files in the repository and commit to main. The Pages site will redeploy.

Official guide: https://docs.github.com/en/pages/quickstart

## Update and maintain
- `index.html`: all content, section IDs, profile buttons, DOI URLs, and editable scholarly records. Each journal entry is one article with a class of publication and data-year/date; keep book chapters and conference proceedings in their own sections. Search reads this HTML automatically.
- `styles.css`: color tokens, page layout, cards, portrait and map placeholders, responsive rules.
- `script.js`: publication filter, year selector, show-more, mobile menu, active navigation. No externally hosted code.
- To replace the headshot, add an approved photograph (e.g. headshot.jpg) in the root and replace the div with class portrait-placeholder with an img tag using that filename and meaningful alt text. Add CSS to preserve its size and object-fit:cover.
- Replace the two Google Scholar search URLs with the actual profile URL when supplied, and update the labels from Google Scholar search to Google Scholar.
- Replace CSS map-placeholder blocks with authorized real map thumbnails and add working links to public GIS data/apps, if available.
- Remove or update the contact note after direct Scholar link is added.
- Never upload a CV that contains private addresses, IDs, phone numbers or other sensitive details unless the owner has approved the public version.

## Content verification / limitations
Compiled on 22 December 2026 from indexed public sources. This is a **selected list**, not a claim to be a complete CV. No CV was attached and no direct Scholar profile URL was supplied; the search button is explicitly a name search. The UBD Expert and ORCID links were identified from the UBD record. Publication years use journal/volume year where available (some first-online dates differ). Verify the bibliographic list against the official CV before making it definitive. Journal article records include peer-reviewed review articles and exclude conference abstracts, books and chapters. No unpublished manuscripts or reports were represented as published. Contributions are described rather than presented as formal report citations, where the report file and bibliographic details were unavailable. Workshops conducted, direct media URLs, project-specific app URLs, and actual imagery still require owner-provided records. The news links open the author's verified media listing, not individual articles.

### Sources
- UBD Expert: https://expert.ubd.edu.bn/en/persons/fayma-mushtaq/
- ORCID: https://orcid.org/0000-0003-2681-8540
- Prior personal academic website (publications, education, conference contributions): https://faymamushtaq.wordpress.com/publications-2/ ; https://faymamushtaq.wordpress.com/research/
- Project and climate-policy experience: https://faymamushtaq.wordpress.com/project-detail-with-description/ ; https://faymamushtaq.wordpress.com/
- Publisher records: DOI links in the HTML; also https://link.springer.com/book/10.1007/978-3-032-02481-7 and https://link.springer.com/book/10.1007/978-3-031-45300-7
- EBSCO author index: https://openurl.ebsco.com/results?bquery=AU+Mushtaq%2C+Fayma&page=1&sid=ebsco%3Aocu_results%3Acache
- Conference and chapter records: https://meetingorganizer.copernicus.org/EGU26/EGU26-2262.html ; https://pure.kfupm.edu.sa/en/publications/estimation-of-ice-thickness-distribution-over-raikot-glacier-in-n/
- Media: https://muckrack.com/fayma-mushtaq/articles
