A NOTE FOR YOU — a tiny daily-notes web app 💛
================================================

WHAT IT IS
----------
A single web page that shows her one warm little note each day.
She taps to "open" today's note, and can scroll back through past ones.
No internet, no account, no app store — it just works in a browser.


THE FILES
---------
  index.html   ← the app itself. Don't need to touch this.
  notes.js     ← YOUR notes. This is the only file you edit.
  README.txt   ← you're reading it.


HOW TO EDIT THE NOTES
---------------------
1. Open  notes.js  in any text editor (Notepad is fine).
2. Set her name and your name at the top (CONFIG).
3. Set startDate to the day it "begins".
4. Replace the example notes in the NOTES list with your own.
   - One note per day, in order. Keep the "quotes" and commas.
   - When it reaches the end it loops back to the start, so it
     never runs out.
5. (Optional) Add SPECIAL messages for exact dates like birthdays.
6. Save.


HOW TO TEST IT YOURSELF
-----------------------
Double-click  index.html  — it opens in your browser. That's it.


HOW TO SEND IT TO HER
---------------------
Easiest options:

  A) FREE HOSTING (recommended — she gets a link)
     • Go to  https://app.netlify.com/drop
     • Drag the whole  daily-notes  folder onto the page.
     • It gives you a link (e.g. yoursite.netlify.app). Text it to her.
     • To update notes later: edit notes.js, drag the folder again.

  B) GitHub Pages, Vercel, Cloudflare Pages — all work the same way
     (upload the folder, get a link).

  C) ZIP IT
     • Right-click the folder → Send to → Compressed (zipped) folder.
     • Send her the .zip. She unzips and opens index.html.
     (A link is nicer — she can just tap it each morning.)


NOTES
-----
• The "days in a row" streak and which notes she's opened are stored
  on HER device only — nothing is sent anywhere. Fully private.
• The note that shows is based on the date, so you can write ahead
  and it reveals the right one each day automatically.
