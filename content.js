/* =====================================================================
   21 AND DONE WEBSITE: CONTENT
   This is the only file you need to edit. Change the text between the
   quotes, save, and upload. Keep the commas and brackets as they are.
   ===================================================================== */

window.SITE = {

  /* ---------- Top of the page ---------- */
  hero: {
    heading: "Win your gear at blackjack. Survive seven other players.",
    text: "21 and Done is an online auto-battler for up to 8 players. Play the trader for weapons, armor and relics, then watch your build fight for its life.",
    button: "Join the list",
    status: "In development, made in Unity"
  },

  /* What the trader says when you click him. First line shows on load. */
  traderLines: [
    "What are you buying?",
    "I have something special for you!",
    "Ha! Sit down, exile!",
    "Cards on the table.",
    "Not to your liking? Let me dig deeper.",
    "Hmph. Lucky!",
    "A deal is a deal. It's yours."
  ],

  /* ---------- How a round plays (4 comic panels + 1 wide) ---------- */
  roundHeading: "How a round plays",
  round: [
    { title: "Pick an item",          text: "The trader shows you three. Choose the one you want to play for." },
    { title: "Beat him at blackjack", text: "The rules you already know. A Common item takes one win, an Epic takes two in a row." },
    { title: "Let your build fight",  text: "You're paired with another player and the fight plays itself. Your gear decides it." },
    { title: "Hold on to your hearts", text: "You start with five and lose one per defeat. Knock a rival out and you take a piece of their gear." }
  ],
  hunt: {
    title: "From round 6, the Legendary hunt",
    text: "One Legendary item goes on the table. Give up your normal offer to enter, then duel the others at blackjack. The last one standing keeps it."
  },

  /* ---------- Heroes ----------
     Add a hero: copy a line, put the portrait in assets/ (square, about 520x520). */
  heroesHeading: "Pick your hero",
  heroesText: "Every match offers you three heroes. Choose one, and its passive is yours until the end.",
  heroes: [
    { image: "assets/hero-brann.jpg",     name: "Forgemaster Brann",       text: "Merging gear needs one copy less." },
    { image: "assets/hero-fenwick.jpg",   name: "Fenwick the Haggler",     text: "Reroll the trader's offers as often as you like." },
    { image: "assets/hero-grimbeard.jpg", name: "Grimbeard the Plunderer", text: "Every fight you win gives you an item. Rounds 3 and 7 give better ones." },
    { image: "assets/hero-mortis.jpg",    name: "Mortis the Undying",      text: "Lose your last heart and come back once, with one heart." },
    { image: "assets/hero-valen.jpg",     name: "Sir Valen the Steadfast", text: "Win four fights in a row to restore a heart." }
  ],

  /* ---------- Trailer and screenshots ----------
     This section stays hidden until you add something.
     trailer: a full YouTube link. screenshots: put images in assets/screens/ (1920x1080). */
  mediaHeading: "See it in action",
  trailer: "",
  screenshots: [
    // { image: "assets/screens/trader.jpg", caption: "At the trader" },
  ],

  /* ---------- Email signup (Kit) ----------
     signup is the action="..." address from your Kit form's HTML embed code.
     Kit keeps the list and sends the confirmation email. */
  signup: "https://app.kit.com/forms/10335230/subscriptions",
  join: {
    heading: "Take a seat at the table",
    text: "Development updates and launch news by email. Nothing else.",
    button: "Join the list",
    fine: "You'll get one email to confirm your address. Unsubscribe at any time.",
    done: "One step left. Open the email we just sent you and confirm your address."
  },
  privacy: "If you join the list, your email address is stored with Kit, the service that sends our emails. It is used only for news about 21 and Done and is never sold. To leave, use the unsubscribe link in any email, or write to us and we'll delete your address. This site sets no cookies and runs no analytics.",

  /* ---------- Links: "" hides one ---------- */
  links: {
    "Steam":     "",
    "Discord":   "",
    "YouTube":   "",
    "TikTok":    "",
    "X":         "",
    "Instagram": ""
  },
  email: "askgeogames@gmail.com",
  owner: "Dimitris Georgantis"
};
