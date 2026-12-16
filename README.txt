BA SALES APP - HOW TO PUBLISH (one time, free)

1. Go to https://app.netlify.com/drop and drag this whole folder onto the page.
   (Or upload the files to GitHub Pages.) You get a web link like https://your-name.netlify.app
2. Send that link to your Brand Ambassadors.

BA INSTALL STEPS
Android (Chrome): open the link > menu (3 dots) > Install app / Add to Home screen.
iPhone (Safari): open the link > Share > Add to Home Screen.
Open the app once with internet. After that it works offline.

IMPORTANT
- Install first, then enter reports. Data lives inside the installed app.
- Moving from the old HTML file: in the old file use Export > Download backup,
  then in the installed app use Export > Restore from backup.
- To release an update: change the version in sw.js (V='ba-sales-v1.4') and
  re-upload all files. Update the "Version 1.0" text in index.html too.

ONE BA PER PHONE (version 1.1)
- On first open, each BA types their full name. The app then locks to that name
  on that phone, and every report is saved under it.
- To change a name (typo or phone handed to a new BA): scroll to the bottom of
  the app, tap "Admin: change BA name" and enter the admin code.
- The admin code is 0000. CHANGE IT: open index.html, search for ADMIN_CODE,
  replace 0000 with your own code, then re-upload all files.
- Restoring a backup only accepts reports under that phone's BA name.

VERSION 1.2 - AUTOMATIC SALES TOTAL
- The manual "Total sales" box is gone. Prices (SRP) are built into the app per
  product (same price for every color and size) and are not shown on the entry screen.
- Each line = SRP x quantity, after the promo chosen on that line. The report total
  is the sum of its lines and appears in Saved Reports and the exports.
- Items under the "Other" brand have no price, so they are not counted in the total.
- To change prices or promos, send the updated masterlist and re-upload the folder.

VERSION 1.3 - NEW INTERFACE
- New Home screen: greeting, today's saved/not-saved status, last 7 days (Sales / Units /
  Foot traffic, tap a tile to change the chart), device backup reminder, and recent reports.
- Bottom navigation: Home, Report, History, Export. All data, prices, promos, exports and
  backups work exactly as before (existing saved reports are kept after the update).
- To release: re-upload all files. Phones pick up the update the next time they open the app online.

VERSION 1.4 - AVON THEME
- New raspberry and blush-pink theme with the Avon logo in the header and welcome screen.
- App icons (home screen) now use the Avon logo. If a phone still shows the old icon,
  remove the app from the home screen and install it again.
- Friendlier wording on the Home screen.

VERSION 1.5
- The "Admin: change BA name" link was removed from the app. A name can no longer be changed from inside the app.
  (To reset a phone: export a backup, clear the site data for the app, and set the name again.)

VERSION 1.6
- If a link is opened inside Messenger/Facebook/Instagram, the app shows a banner with an
  "Open in Chrome" button (Android) so reports are saved in the real browser.
- Best practice for BAs: open the link once in Chrome, then use "Install app / Add to Home screen".
  The installed app opens directly, with no "open with" question.

VERSION 1.7 - STORE DROPDOWN
- Store / branch is now a dropdown of the 11 SM stores. To add or rename a store,
  edit the STORES list near the top of the script in index.html and re-upload.
