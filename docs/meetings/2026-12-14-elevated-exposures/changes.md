# Dec 14 Elevated Exposures call: changes to build

Source: `transcript.md` in this folder (call with Brenden, Dec 14 2026) plus Jackson's notes. Branch `feat/dec14-feedback`.

## A. Photo editor (LightCraft wrapper)
1. **Help search.** LightCraft has a File/Edit/View-style menu but no searchable Help like macOS apps. Add a Help menu with a search box that finds editor commands/topics (e.g. "stack photos", "auto stack", "HDR merge", "export", "watermark") and runs or explains them. (Transcript 0:30.)
2. **Simpler export, remembered settings, multi-export.** Export dialog has too many options. Offer a simple export (name, size/quality) with an "Advanced" section; remember the user's last export settings so the next export starts from them; allow exporting multiple selected photos at once. (Transcript 1:40.)
3. **Watermark.** Make adding a watermark easy with a live preview on the actual photo. Bug: choosing a logo graphic imports the logo into the editor's library as a new photo and the view switches to it, so after Cancel the photo "disappears" and only the watermark shows. (Transcript 14:46; frames at 16:00–17:20.)
4. **HDR auto-stack.** Detect brackets (similar shots taken together) and stack them automatically for HDR merge.
5. **HDR in the background.** Merging can take a while; let it run in the background while the user keeps using ShootPortal.
6. **HDR output size.** Three ~95 MB photos merged into a 438 KB file: heavy compression/downscale. The merged result must keep full resolution and high quality. (Transcript 18:15.)

## B. Portal (admin)
7. **Dashboard date range is remembered.** Dashboard stats always default to Last 30 days; keep the last selected range across navigation (e.g. pick 12 months, go to Calendar, come back: still 12 months). (Transcript 23:25.)
8. **Media "last modified" filter.** Filter/sort the Media page by a last-modified (last edited) date range. (Transcript 7:40.)
9. **Delete proposals.** Let the user delete proposals (drafts and old ones) from Estimates & Proposals so the list stays clean. (Transcript 29:30.)
10. **Client activity in project Recent Activity.** Show when the client logged in, viewed and downloaded deliverables in the project's activity panel (no new emails). (Transcript 36:35.)
11. **Project title follows service.** When the project's service changes (e.g. Aerial Videography → Aerial Photography), the project title updates to match, unless the user has overridden the title in Details. (Transcript 44:00.)
12. **Project tabs shrink to icons.** On narrow windows the project page tab/action buttons (e.g. "Files") get cut off; switch them to icon-only (download, share, files…) instead of clipping. (Transcript 64:17.)

## C. Billing & branding
13. **Business address on invoices/receipts is optional.** Toggle, default OFF, to show the business address on invoices and receipts. Travel-time calculation must keep using the address. (Transcript 44:30.)
14. **Invoice & proposal logo.** Branding has Portal logo, Favicon, Email logo; add a 4th: logo used on invoices and proposals (falls back to the current one). (Transcript 46:35.)
15. **Drop "US".** Remove the trailing "US"/United States from the business address on proposals (and anywhere else it shows on billing documents). (Transcript 62:35.)
16. **Review link on receipt email.** When the business has Google Business Profile connected, include a "leave a Google review" link in the client's payment receipt email. (Transcript 72:50.)

## D. Clients & emails
17. **"Invited" status.** Clients show Not invited / Active; add Invited (distinct colour) once a portal invite is sent; Active (green) once they sign up. (Transcript 51:20.)
18. **Pick recipients for stage emails.** Projects can have multiple clients; the stage-change "send email?" pop-up lets the user choose which client(s) get the email. (Transcript 55:45.)
19. **Comment emails include the comment.** The business email for a new client comment on a photo/video should include the comment text. (Transcript 52:30.)

## E. Business website
20. **"N photos · M videos" links.** On a portfolio project page, make the counts links that scroll to the photos/videos sections. (Transcript 25:00.)
21. **Logo scrolls to top on the homepage.** Clicking the nav logo while already on the homepage scrolls back to the top. (Transcript 65:33.)
