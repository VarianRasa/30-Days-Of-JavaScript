## 2024-05-13 - Missing Labels on Inputs in Forms
**Learning:** Found places in this codebase where `<input>` elements lack `<label>` or `aria-label` attributes. For example, `24_Day_Project_solar_system/24_day_starter/index.html` has an input and select with placeholders but no accessible labels. This is an accessibility problem.
**Action:** Always add `aria-label` to form controls that don't have explicit visual labels, and add `alt` text to images to support screen readers without altering existing visual layout.
