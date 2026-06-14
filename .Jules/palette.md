## 2024-05-15 - Missing Accessible Attributes in Starter Templates
**Learning:** Starter HTML files in this repository frequently omit accessible labels for inputs (relying on placeholders) and `alt` attributes for images. This creates a pattern of screen-reader inaccessible forms and media across the projects.
**Action:** When modifying these files, proactively add `aria-label` to form elements that lack `<label>` tags and descriptive `alt` attributes to images to ensure screen reader compatibility without altering existing visual designs or layouts.
