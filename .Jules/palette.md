## 2024-05-19 - Missing ARIA Labels on Form Inputs
**Learning:** Found an accessibility issue pattern across the codebase where form inputs rely entirely on `placeholder` attributes without `<label>` elements or `aria-label` attributes (e.g., in `24_Day_Project_solar_system`). Screen readers might have trouble announcing these fields properly.
**Action:** When adding or updating inputs in this project, explicitly add `aria-label` or `<label>` tags to ensure screen reader compatibility without altering the visual design.
