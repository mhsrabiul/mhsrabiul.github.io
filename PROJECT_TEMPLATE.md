# Project Template

Create one Markdown file in `src/content/projects/` for each project. Use a lowercase hyphenated filename, such as `perforated-steel-plate-analysis.md`.

Keep this project's images in its own folder:

```text
public/images/projects/your-project-slug/
├── featured.jpg
├── 01.jpg
├── 02.jpg
└── 03.jpg
```

`featured.jpg` is required. It appears on the Projects page, in Recent Projects on the homepage, and at the top of the full project report.

Additional images can be any number. Put their Markdown image references exactly where they should appear between your paragraphs.

```md
---
title: "Your Project Title"
description: "A short description shown on the Projects page and Recent Projects."
date: 2025-08-20
category: "Structural Analysis"
role: "Researcher"
technologies:
  - Abaqus
  - Python
  - AutoCAD
featuredImage: "images/projects/your-project-slug/featured.jpg"
---

## Project Overview

Write the first part of your project report here.

![Description of the first image](/images/projects/your-project-slug/01.jpg)

Explain what the first image shows and describe the related work here.

## Methodology

Write the next part of the report here.

![Description of the second image](/images/projects/your-project-slug/02.jpg)

Continue explaining the project here.

## Results

Write the results or outcomes here.

![Description of the third image](/images/projects/your-project-slug/03.jpg)

Write the conclusion here.
```

## Rules

- Use a unique project slug for the Markdown filename and image folder.
- Keep the same slug in every image path.
- Use `featured.jpg` for the preview image.
- Use `.jpg`, `.jpeg`, `.png`, or `.webp` image files.
- Add or remove numbered images as needed.
- Do not add this template file to `src/content/projects/`; keep it at the project root.
