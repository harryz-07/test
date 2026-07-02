/* ============================================================
   YOUR NOTES  —  this is the only file you need to edit.
   ============================================================

   HOW IT WORKS
   ------------
   • The app shows ONE note per day.
   • It walks down the NOTES list, one per day, and when it reaches
     the end it gently starts over — so it never runs out.
   • Want a specific message on a specific date (birthday, an
     anniversary, a hard day you know is coming)? Add it to SPECIAL
     and it overrides the normal note for that one day.

   TIPS
   ----
   • Keep each note in "quotes". End each line with a comma.
   • You can write as many or as few as you like. Even 7 is plenty
     to start — the app loops through them.
   • To make a line break inside a note, use \n  (e.g. "Hi.\nMiss you.")
   • Emojis work great 🌿💛
*/

const CONFIG = {
  // Her name — shown in the greeting.
  herName: "Sri",

  // Your name — signs off each note. Leave "" to hide.
  fromName: "",

  // Day 1 of the notes. Format: "YYYY-MM-DD".
  // The app counts days from here to pick which note to show.
  startDate: "2026-07-02",

  // ----- The little stats bar at the top (distance / days / next meet) -----
  us: {
    // The day you two became "us". Used for "N days together".
    // Format: "YYYY-MM-DD".  Leave "" to hide that stat.
    togetherSince: "2025-07-12",

    // The day you'll next see each other. Counts down to it.
    // Format: "YYYY-MM-DD".  Leave "" if you don't know yet.
    nextMeet: "2026-12-27",

    // Where each of you is. The app measures the straight-line
    // distance between these two points.
    // Tip: to get lat/lon, search the city on Google Maps, right-click
    // the spot, and the numbers at the top are "lat, lon".
    you: { name: "Hari",  city: "Chennai",     lat: 13.0827, lon: 80.2707 },
    her: { name: "Ramya", city: "Coimbatore",  lat: 11.0168, lon: 76.9558 },

    // "km" or "mi"
    units: "km",
  },
};

// One per day, in order. Replace these with your own words. 💛
const NOTES = [
  "Good morning. Wherever you are today, I hope it's gentle with you. Thinking of you. 🌤️",
  "You don't have to have it all figured out today. Just take the next small step — that's enough.",
  "Take a slow breath in… and let it out. You're doing better than you think you are.",
  "Sending you a little bit of courage for whatever's on your plate today. You've got this. 💪",
  "If today feels heavy, put some of it down. You're allowed to rest. I mean it.",
  "You are so much stronger than the distance between us. Proud of you, always.",
  "No matter how the day goes, there's someone far away who's genuinely glad you exist. 💛",
  "Be a little kind to yourself today, the way you're always kind to everyone else.",
  "Whatever you're worried about — future-you will handle it. Right now, just be here.",
  "The world is better with you in it. Don't forget that when things get loud.",
  "Hope something small makes you smile today. You deserve a good, easy day. ☕",
  "Distance is just miles. It doesn't touch how much I'm rooting for you. Always am.",
  "Rest when you need to. Soft days count too. 🌙",
  "You've survived every hard day so far — 100% track record. Keep going.",
];

// OPTIONAL: messages for specific dates. These override the list above.
// Format: "YYYY-MM-DD": "your message"
const SPECIAL = {
  // "2026-12-25": "Merry Christmas! Wish I could be there. 🎄",
  // "2027-03-14": "Happy birthday!! The world got lucky the day you were born. 🎂",
};
