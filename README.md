# Search Methods in AI (MA1M04) — course website

Course materials for Search Methods in AI, Department of Mathematics, NIT Warangal.
The site is plain HTML hosted on GitHub Pages; there is nothing to build.

## Folder layout

```
index.html                     the course page
lectures/
  01-connected/
    slides/   PDFs (slides, placement questions, maps)
    labs/     interactive HTML pages
    code/     Python demos
    videos/   MP4 files (each must be under 100 MB for GitHub)
    assets/   images used by the HTML labs
```

## Adding a lecture

Each lecture has its own page at `lectures/<folder>/index.html`.

1. Copy the folder `lectures/01-connected/` to a new name such as
   `lectures/02-uninformed-search/` and delete the old files inside it.
2. Upload the new files into its subfolders (on GitHub: open the folder →
   **Add file → Upload files**).
3. Edit the new folder's `index.html`: change the lecture number, title and
   description, and the file names in each link. Delete sections you don't need.
4. In the home page `index.html`, copy the Lecture 1 card and point it at the
   new folder.
5. Commit. The site updates within a minute or two.

Use file names without spaces where possible.

Tip: after changing `assets/style.css` or `assets/graph.js`, bump the `?v=` number
in the `<link>`/`<script>` tags so browsers load the new version.

## Adding a competition problem

In `competition/index.html`, add a line to the problem list:

    <li>Problem name <span>Company</span></li>

and upload the updated problem-statements PDF (same file name) to
`lectures/01-connected/slides/`, or add another link in the same section.

Then open the submission Google Form ("Placement Questions Challenge – Submission"
in Google Drive), duplicate the last "Problem N" file-upload question and rename it.
Google creates a matching folder for that problem's uploads automatically.
