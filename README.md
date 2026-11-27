# Vishal Saini — Personal Portfolio (Infinite Vishal)

**Learning. Building. Growing.**

A simple, fast personal website made only with HTML, CSS and JavaScript. No paid services: it is hosted free on GitHub Pages.

---

## Website mein kuch badalna hai? (Simple steps)

Lagbhag sab kuch **ek hi file** mein hai: `assets/js/config.js`

| Kya badalna hai | `config.js` mein kya dhoondhna hai |
|---|---|
| Naam, tagline, introduction | `name`, `tagline`, `intro` |
| About Me paragraphs | `about` |
| Marks / education | `education` |
| Skills | `skills` |
| Projects (naam, description, status) | `projects` |
| Project ka live link ya GitHub link | project ke andar `url` aur `github` |
| YouTube / Instagram / GitHub / LinkedIn links | `socials` → `url` |
| Contact email | `email` |

**Rules:**
- Sirf quotes `"..."` ke andar ka text badlo. Commas `,` aur brackets `{ } [ ]` mat hatao.
- Link khaali `""` rakhoge to website par "Link coming soon" dikhega. Kabhi nakli link mat daalna.
- Project ka `status` ho sakta hai: `"Concept"`, `"In Progress"` ya `"Live"`.

### GitHub par seedha edit kaise karein (bina kisi software ke)
1. GitHub par apni repository `vishal-personal-portfolio` kholo.
2. `assets` → `js` → `config.js` par click karo.
3. Upar pencil ✏️ (Edit) icon dabao.
4. Text badlo → neeche **Commit changes** dabao.
5. 1–2 minute baad website apne aap update ho jaayegi.

### Resume PDF update karna
Resume `resume/resume.html` se banta hai aur `config.js` ki details use karta hai.
Naya PDF banane ke liye (Windows + Google Chrome chahiye), project folder mein chalao:

```
bash tools/make-assets.sh
```

Ye `resume/Vishal_Saini_Resume.pdf`, social preview image aur icon dobara bana deta hai.

---

## Folder structure

```
index.html              main page
404.html                "page not found" page
assets/css/style.css    design (colours at the top in :root)
assets/js/config.js     ← YOUR DETAILS (edit this)
assets/js/main.js       builds the page from config.js
assets/fonts/           Inter + Playfair Display (SIL Open Font License)
assets/img/             favicon, social preview image
resume/                 resume.html (source) + Vishal_Saini_Resume.pdf
tools/                  scripts to regenerate the PDF and images
robots.txt, sitemap.xml SEO files
```

## Hosting
- **GitHub Pages** (free, public repository), published from the `main` branch root.
- No custom domain, no paid plan.

## Privacy
- Phone number and home address are intentionally **not** shown anywhere.
- The contact form opens the visitor's own email app (mailto); no third-party form service stores messages.

## Fonts
Inter and Playfair Display — SIL Open Font License 1.1 (`assets/fonts/OFL-LICENSE.txt`).
