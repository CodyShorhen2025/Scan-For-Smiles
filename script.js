/* =========================
   DOM References
   ========================= */
const quoteActions = document.getElementById("quote-actions");
const backButton = document.getElementById("back-button");
const anotherButton = document.getElementById("another-button");
const buttons = document.querySelectorAll(".my-button");

const heartContainer = document.getElementById("heart-container");
const flipper = document.querySelector(".heart-flipper");
const quoteText = document.getElementById("quote-text");
const quoteFrontText = document.getElementById("quote-front-text");

// Direct references to quote wrapper elements
const quoteFrontWrapper = quoteFrontText.querySelector(".quote-wrapper");
const quoteBackWrapper = quoteText.querySelector(".quote-wrapper");

/* =========================
   Quotes by Category
   ========================= */
const quotes = {
  "Feeling Down": ["You've Made It Through Every Hard Day So Far, And You'll Make It Through This To",
    "Even When You Don't Feel Strong, You Are",
    "You're Allowed To Feel Everything. I'm Proud Of You For Showing Up Anyway",
    "I Wish I Could Hug You Right Now. You're Not Alone",
    "Take A Breath. You're Doing Better Than You Think",
    "You Don't Have To Be Ok To Be Loved",
    "It's Ok To Cry. It's Ok To Pause. It's Ok To Just be",
    "You're Not A Burden. You're A Blessing",
    "I'm Here, Even When I'm Not Physically Next To You",
    "You're Not Failing. You're Feeling. That's Human",
    "Let Today Be Soft. You Deserve That",
    "You're Not Alone In This Moment. I'm With You",
    "Even When You Are Quiet, I Still Hear you. I'm Always Here For You"
  ],
  "Need Motivation": [
    "You've Got This, And I've Got You",
    "One Step At A Time. You're Doing Great",
    "You're Capable Of Amazing Things. Don't Forget That",
    "Every Big Win Starts With A Small Step. Keep Going",
    "You're Not Just Trying, You're Growing",
    "Progress Isn't Loud. Sometimes It's Just Showing Up",
    "You've Overcome More Than You Give Yourself Credit For",
    "You're Building Something Beautiful, Even If You Cant See It Yet",
    "You're not Behind. You're On Your Own Timeline",
    "You're Allowed To Take Breaks And Still Be Ambitious",
    "You're, Not Stuck. You're Just In Between Chapters",
    "You're Stronger Than Your Doubts",
    "You Inspire Me, Just By Being Yourself"
  ],
  "Missing Me": [
    "Thinking Of You Right Now. Always",
    "I Wish I Was There To Hold Your Hand",
    "You're Never Far From My Heart",
    "I Miss You Too. But Always Remember, I'm Still With you Even When I'm Gone",
    "Let's Plan Our Next Adventure Soon",
    "Every Time I Here 'PhotoGraph', I Think Of You",
    "I'd Rather Be Watching A Romcom With You Right Now",
    "I Miss Your Laugh. I Miss Your Eyes. I Miss You",
    "I'm Counting Down The Days Until I See You Again",
    "You're My Favorite Place To Be",
    "Even When I'm Away, I'm Yours",
    "I Hope You're Kitten Is Keeping You Company, Until I Can",
    "I Love You...More The End I Win!",
    "You're My Now. You're My Future. You're My Forever",
    "Talk To Date. Date To Marry. Marry To Grow Old. And That's Why I'm With You"
  ],
  "Reminder You Are Loved": [
    "You Are SO Loved. By Me And So Many Others",
    "You Light Up My World",
    "I'm Lucky I Have You",
    "You Matter. You're Enough. You're Incredible",
    "You're The Best Part Of My Day",
    "You Make Life Sweeter Just By Being In It",
    "You're Not Just Loved, You're Cherished",
    "You're The Kind Of Person People Remember Forever",
    "You're My Safe Place",
    "You're Beautiful In Ways You Don't Even Realize",
    "You're The Reason I Believe I Love",
    "You're The Kind Of Love I Didn't Know I Needed. And Now I never Want To Go Without It",
    "As Long As I'm Alive, You'll Always Have Someone Who's Proud Of You For Everything",
    "By The Way, You Are Literally The Best Girlfriend In The World. I Love You",
    "You Mean So Much To Me"
  ],
  "Want To Smile": [
    "Remember Banff? That View, The Sleigh Ride, The Whole Weekend.Unforgettable",
    "When Thinking Out Loud Is Playing, I'm Thinking About You",
    "Your Kitten Misses You. Probably Not As Much As I Do Though",
    "You + Me + A Cozy Blanket = Perfect",
    "You're Cuter Than Your Kittin. And Thats Saying Something",
    "You Make Romcoms Better Just By Watching Them With Me",
    "You're The Only Person I'd Let Build My Lego",
    "You're My Favorite Notification",
    "You're The Reason I Smile At My Phone Like A Dork",
    "You're The Best Kind Of Weird, And I Love It",
    "You Make Ordinary Days Feel Like A Holiday",
    "You Being Goofy Is My Favorite Version Of You. Never Hold That Back",
    "You Make Me The Happiest Boy In The World"
  ],
  "Anxious Or Overthinking": [
    "You Don't Have To Solve Everything Today",
    "Let Go Of What You Can't Control. I've Got Your Back",
    "You're Safe. You're Loved. You're Okay",
    "Breath In. Breath Out. I'm Here",
    "You're Not Too Much. You're Just Enough",
    "Your Thoughts Aren't Facts. You're Doing Fine",
    "You're Not Broken. You're Processing",
    "You're Allowed To Feel Unsure. I Still Bellieve In You",
    "You're Not Behind. You're Just Human",
    "You're Not Your Worst Thought",
    "Even When Your Mind Is Racing, My Heart Is Steady, And Its Holding Space For You"
  ],
  "Stressed Or Burnt Out": [
    "You Don't Have To Do It All At Once",
    "Rest Isn't Lazy, It's Necessary",
    "You're Allowed To Pause. I'll Be There When You're Ready",
    "Even Superheros Need A Break. You're Doing Enough",
    "You're Not A Machine. You're A Masterpiece",
    "You're Allowed To Say 'Not Today'",
    "You're Not Weak For Needing Rest",
    "You're Doing Your Best, And That's Enough",
    "You're Allowed To Protect Your Peace",
    "You're Not Alone In The Overwhelm",
    "You're Not Failing. You're Just Tired",
    "You're Allowed To Put Yourself First Every Once In A While",
    "You're Allowed To Be Tired. You're Still Amazing"
  ],
  "Feeling Insecure": [
    "You Are More Than Enough, Exactly As You Are",
    "You Bring Light To Places You Don't Even Realize",
    "I See You. I Believe In You. Always",
    "You're Beautiful In Ways Mirrors Can't Show",
    "You're Not Too Quiet, Too Loud, Too Anything. You're Just Right",
    "You're The Kind Of Person I'd Choose Every Time",
    "You're Not Invisible. I See You. I Love You",
    "You're Not Your Worst Day Or Your Harshest Thought",
    "You're The reason Someone Smiles Today, Probably Me",
    "You're Not Just Enough. You're Exceptional. And I'll Remind You Every Time Your Forget",
    "I Wouldn't Chnage A Thing About You. You are Perfect Just The Way You Are. Remember That",
    "Your Problems Are My Problems. We're A Team. You'll Never Face An Obstacle Alone Again"
  ]
};
/* =========================
   State Variables
   ========================= */
let currentMood = "";
let rotationCount = 0;


/* =========================
   Utility Functions
   ========================= */
function getRandomQuote(mood) {
  const moodQuotes = quotes[mood] || ["You are amazing, always."];
  return moodQuotes[Math.floor(Math.random() * moodQuotes.length)];
}


/* =========================
   Event Listeners
   ========================= */

// Mood button click → show heart with quote
buttons.forEach(button => {
  button.addEventListener("click", () => {
    currentMood = button.textContent.trim();
    showHeartWithQuote(currentMood);
  });
});

// "Another Quote" button → flip heart and show new quote
anotherButton.addEventListener("click", () => {
  const newQuote = getRandomQuote(currentMood);

  rotationCount += 180;
  flipper.style.transform = `rotateY(${rotationCount}deg)`;

  // Hide previous quote after flip completes
  setTimeout(() => {
    quoteText.style.display = "none";
    quoteFrontText.style.display = "none";
  }, 700);

  // Show new quote on correct side
  setTimeout(() => {
    if ((rotationCount / 180) % 2 === 0) {
      quoteFrontWrapper.textContent = newQuote;
      quoteFrontText.style.display = "block";
      quoteFrontText.style.opacity = "1";
    } else {
      quoteBackWrapper.textContent = newQuote;
      quoteText.style.display = "block";
      quoteText.style.opacity = "1";
    }
  }, 700);
});

// "Back" button → return to mood menu
backButton.addEventListener("click", () => {
  // Hide quotes and actions
  quoteText.style.display = "none";
  quoteFrontText.style.display = "none";
  quoteActions.classList.add("hidden");

  // Animate heart shrinking out
  flipper.style.transition = "transform 3s ease, opacity 1.5s ease";
  flipper.style.transform = `scale(0.5) rotateY(0deg) translateY(-5%)`;
  flipper.style.opacity = "0";

  setTimeout(() => {
    // Hide action buttons
    [backButton, anotherButton].forEach(btn => {
      btn.style.transform = "rotateY(90deg)";
      btn.style.opacity = "0";
    });

    // Reset heart and rotation
    heartContainer.classList.add("hidden");
    flipper.style.opacity = "1";
    rotationCount = 0;

    // Reset mood buttons
    buttons.forEach(btn => {
      btn.style.transform = "rotateY(0deg)";
      btn.style.opacity = "0.7";
    });
  }, 800);
});


/* =========================
   Show Heart with Quote
   ========================= */
function showHeartWithQuote(mood) {
  const quote = getRandomQuote(mood);
  rotationCount = 720;

  // Reset flipper to initial tiny scale and invisible
  flipper.style.transition = "none";
  flipper.style.transform = "scale(0.01) rotateY(0deg)";
  flipper.style.opacity = "0";

  // Reset all buttons
  buttons.forEach(btn => {
    btn.style.transition = "transform 0.6s ease, opacity 0.6s ease";
    btn.style.transform = "rotateY(90deg)";
    btn.style.opacity = "0";
  });

  // Reset quote visibility
  quoteText.style.display = "none";
  quoteFrontText.style.display = "none";
  quoteText.style.opacity = "0";
  quoteFrontText.style.opacity = "0";

  // Reset quote content
  quoteFrontWrapper.textContent = "";
  quoteBackWrapper.textContent = "";

  // Show heart
  setTimeout(() => {
    heartContainer.classList.remove("hidden");
    flipper.style.transition = "transform 3s ease, opacity 1s ease";
    flipper.style.transform = `scale(1) rotateY(${rotationCount}deg)`;
    flipper.style.opacity = "1";
  }, 800);

  // Show quote and animate action buttons
  setTimeout(() => {
    if ((rotationCount / 180) % 2 === 0) {
      quoteFrontWrapper.textContent = quote;
      quoteFrontText.style.display = "block";
      quoteFrontText.style.opacity = "1";
    } else {
      quoteBackWrapper.textContent = quote;
      quoteText.style.display = "block";
      quoteText.style.opacity = "1";
    }

    // Animate quote action buttons in like mood buttons
    quoteActions.classList.remove("hidden");
    [backButton, anotherButton].forEach(btn => {
      btn.style.transition = "transform 0.6s ease, opacity 0.6s ease";
      btn.style.transform = "rotateY(0deg)";
      btn.style.opacity = "0.7";
    });
  }, 2000);
}