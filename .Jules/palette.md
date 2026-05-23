## 2026-05-23 - Starter File Accessibility Enhancements
**Learning:** Found an accessibility issue pattern specific to this app's components: starter HTML files frequently omit accessible labels for inputs (relying on placeholders) and `alt` attributes for images.
**Action:** When modifying these files, prefer adding `aria-label` and `alt` attributes to ensure screen reader compatibility without altering existing visual designs or layouts.
