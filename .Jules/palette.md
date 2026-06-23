## 2024-05-24 - Missing Form Labels in Tutorial Files
**Learning:** Interactive tutorial starter files in this repository (e.g., within day projects like the Solar System calculator) frequently use `<input>` and `<select>` elements without associated `<label>` tags or `aria-label` attributes.
**Action:** Always add `aria-label` attributes to form elements (`<input>`, `<select>`) in interactive components when explicit `<label>` tags are missing to ensure proper screen reader support.
