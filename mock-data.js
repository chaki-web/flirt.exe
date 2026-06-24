/* ============================================================
   MOCK DATA
   All copy, options, and content lives here so it can be edited
   without touching app.js or index.html.
   ============================================================ */

const MOCK_DATA = {

  // Target name the quiz is "checking" against (case-insensitive)
  targetName: "upeksha",

  // Mascot speech bubble text per page
  mascotMessages: {
    name: "Type your name to start.",
    age: "No wrong answers here.",
    height: "Just curious.",
    cutest: "Tricky question incoming.",
    propose: "Pick an option below.",
    schedule: "Let's find a time.",
    drinks: "My treat, your pick.",
    food: "Taking notes for later.",
    flower: "Last question.",
    final: "All set."
  },

  // Page copy
  pages: {
    name: {
      eyebrow: "Step 1 of 9",
      title: "What's your name?",
      sub: "Let's start with this."
    },
    age: {
      eyebrow: "Step 2 of 9",
      titleDefault: "How old are you?",
      titleWithName: "Nice to meet you, {name}. How old are you?",
      sub: "Just a number."
    },
    height: {
      eyebrow: "Step 3 of 9",
      title: "How tall are you?",
      sub: "In centimeters."
    },
    cutest: {
      eyebrow: "Step 4 of 9",
      title: "Who's the cutest here?",
      sub: "Pick one."
    },
    propose: {
      eyebrow: "Step 5 of 9",
      title: "Will you go on a date with me?",
      sub: "Pick an option below.",
      hint: "One of these buttons doesn't want to be clicked."
    },
    schedule: {
      eyebrow: "Step 6 of 9",
      title: "Let's pick a date and time",
      sub: "When works for you?"
    },
    drinks: {
      eyebrow: "Step 7 of 9",
      title: "Pick a drink",
      sub: "My treat."
    },
    food: {
      eyebrow: "Step 8 of 9",
      title: "Pick a food",
      sub: "Taking notes for our date."
    },
    flower: {
      eyebrow: "Step 9 of 9",
      title: "Pick a flower",
      sub: "Last question."
    }
  },

  // Modal shown after the name is entered
  nameModal: {
    matchText: "I already knew you were {name}.",
    noMatchText: "That was tricky, but I already know you're {name}."
  },

  // Modal shown after age is entered
  ageModal: {
    baby: "You are a little baby.",
    teen: "You are not an adult yet.",
    youngAdult: "You're young and full of energy.",
    adult: "You look old, you need a walking stick.",
    senior: "You are a grandma."
  },

  // Modal shown after height is entered, by range
  heightModal: {
    veryShort: "Are you a baby?",
    normal: "A nice, easy height.",
    tall: "You are a coconut tree."
  },

  // Cutest-pick options
  // To use an image instead of the built-in SVG icon, add an "image" field,
  // e.g. { key: "bunny", label: "This rabbit", icon: "rabbit", image: "images/bunny.png" }
  // When "image" is set, it's used in place of the icon automatically.
  cutestOptions: [
    { key: "bunny", label: "This rabbit", icon: "rabbit", image: "imgs/bunny.webp" },
    { key: "cat", label: "This cat", icon: "cat", image: "imgs/kitty.webp" }
  ],

  cutestModalText: "Just kidding, you are the cutest, {name}.",

  // GIF shown on the cutest page, between the subtitle and the two cards.
  // Loops continuously while that page is visible.
  cutestGif: "gif/scuba-dance.gif",

  pageGifs: {
    age: "gif/banana-cat.gif",
    height: "gif/cat-dance.gif",
    propose: "gif/cam-kiss.gif",
    schedule: "gif/yapapa-cat.gif",
    drinks: "gif/cat-beats.gif",
    food: "gif/chips-cat.gif",
    flower: "gif/dancing-cat-cat.gif"
  },

  // Propose buttons
  propose: {
    yesLabel: "Yes",
    noLabel: "No"
  },

  // Mascot / popup / top-of-page character image.
  // Used for: the icon at the top of name/age/height pages, the modal popup
  // icon, and the small mascot character above the speech bubble.
  mascotImages: [
    "imgs/extra/image1.png",
    "imgs/extra/image2.png",
    "imgs/extra/image3.png",
    "imgs/extra/image4.png",
    "imgs/extra/image5.png",
    "imgs/extra/image6.png",
    "imgs/extra/image6.png",
    "imgs/extra/image6.png"
  ],
  mascotImage: "imgs/extra/image6.png",

  // Time slots for scheduling. Each can have an "image" override, otherwise
  // falls back to the "icon" SVG.
  timeSlots: [
    { key: "morning", label: "Morning walk", hour: 9, icon: "sun", image: "imgs/extra/image1.png" },
    { key: "brunch", label: "Brunch", hour: 12, icon: "cup", image: "imgs/extra/image2.png" },
    { key: "afternoon", label: "Afternoon", hour: 15, icon: "sun", image: "imgs/extra/image3.png" },
    { key: "evening", label: "Evening", hour: 18, icon: "sunset", image: "imgs/extra/image4.png" },
    { key: "night", label: "Night", hour: 20, icon: "moon", image: "imgs/extra/image5.png" }
  ],

  // Drink options. Add an "image" path (e.g. "images/coffee.png") to use a
  // real image instead of the SVG icon for that card.
  drinkOptions: [
    { key: "Coffee", label: "Coffee", icon: "coffee", image: "imgs/coffee.webp" },
    { key: "Ice cream", label: "Ice cream", icon: "icecream", image: "imgs/ice-cream.webp" },
    { key: "Baby corn", label: "Baby corn", icon: "corn", image: "imgs/baby-corn.webp" },
    { key: "Bubble tea", label: "Bubble tea", icon: "bubbletea", image: "imgs/bubble-tea.webp" }
  ],

  // Food options. Same "image" override pattern as drinks above.
  foodOptions: [
    { key: "Pizza", label: "Pizza", icon: "pizza", image: "imgs/pizza.webp" },
    { key: "Shawarma", label: "Shawarma", icon: "wrap", image: "imgs/shawarma.webp" },
    { key: "Sushi", label: "Sushi", icon: "sushi", image: "imgs/sushi.webp" },
    { key: "Pasta", label: "Pasta", icon: "pasta", image: "imgs/pasta.webp" }
  ],

  // Flower options. Same "image" override pattern as drinks above.
  flowerOptions: [
    { key: "Rose", label: "Rose", icon: "rose", image: "imgs/rose.webp" },
    { key: "Sunflower", label: "Sunflower", icon: "sunflower", image: "imgs/sunflower.webp" },
    { key: "Tulip", label: "Tulip", icon: "tulip", image: "imgs/tulip.webp" },
    { key: "Daisy", label: "Daisy", icon: "daisy", image: "imgs/daisy.webp" }
  ],

  // Final page copy
  final: {
    titleDefault: "It's set, {name}.",
    subTemplate: "Counting down to {slot} on {date}.",
    subFallback: "Counting down to our date.",
    messageTemplate: "Thanks for answering everything, {name}. The date is on the calendar, {slot} it is.",
    closingMessage: "Nice to meet you\nThank you for your time\nIm Chaki the mysterious Janethra",
    countdownDone: "It's today. See you soon.",
    // Path to a GIF or image shown on the final page. Leave empty to skip.
    // e.g. "images/celebrate.gif"
    gif: "gif/omi-ami-omimi-ami.gif"
  },

  // Background decor. Two modes:
  // 1) Icon mode: list of icon keys from icons.js, e.g. ["heart","star"]
  // 2) Image mode: list of image paths, e.g. ["imgs/extra/image1.png"]
  // Set bgDecorMode to "icon" or "image" to choose which list is used.
  bgDecorMode: "image",
  bgDecorIcons: ["heart", "star", "flower-small"],
  bgDecorImages: [
    "imgs/extra/image1.png",
    "imgs/extra/image2.png",
    "imgs/extra/image3.png",
    "imgs/extra/image4.png",
    "imgs/extra/image5.png",
    "imgs/extra/image6.png",
    "imgs/extra/image6.png",
    "imgs/extra/image6.png"
  ],

  // Error / validation text
  errors: {
    name: "Please type your name.",
    age: "Please enter a valid age.",
    height: "Please enter a valid height."
  },

  // Submission endpoint placeholder. Replace with your Apps Script Web App URL.
  submitEndpoint: "https://script.google.com/macros/s/AKfycbzkkEU5-5ChBlqahi2pGolNbeUBRTj30QDy1_dn8S0JUZsTn8c0ZnWRxAeyEkQ349zPbw/exec",

  // Where the collected details should be sent after a successful submission.
  submitEmail: "janethradissanayake@gmail.com"
};
