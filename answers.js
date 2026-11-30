const ANSWERS = {
  1: {
    text: "Google Chrome is a web browser (B).",
    extra: "Photoshop edits images and Excel is a spreadsheet program.",
  },
  2: {
    text: "The AI associated with Google is Gemini.",
    extra:
      "Gemini replaced Bard in early 2024 and is built by Google DeepMind.",
  },
  3: {
    text: "Designers use Figma to make website mockups (A).",
    extra:
      "Figma is a collaborative design tool that runs in the browser. A calculator and Excel are not design tools.",
  },
  4: {
    text: "CSS stands for Cascading Style Sheets.",
    extra:
      "It is the language used to style web pages: colors, fonts, layout and animations.",
  },
  5: {
    text: "The safest link is C: https://…",
    extra:
      "The “s” means the connection is encrypted. http:// is not secured, and “httplink//” is not a valid link at all.",
  },
  6: {
    text: "The World Wide Web was invented by Tim Berners-Lee (B).",
    extra:
      "He proposed it in 1989 while working at CERN. The first website went live in 1991.",
  },
  7: {
    text: "This famous internet cat is Nyan Cat.",
    extra:
      "A pixel-art cat with a Pop-Tart body flying through space and leaving a rainbow trail. The video went viral in 2011.",
  },
  8: {
    text: "The dog says A: “This is fine”.",
    extra:
      "From the webcomic Gunshow by KC Green (2013). The dog calmly drinks coffee while his room burns.",
  },
  9: {
    text: "This meme is called Troll Face (C).",
    extra:
      "A rage-comic face drawn in 2008 and used all over the internet to show that someone is trolling.",
  },
  10: {
    text: "A meme is a humorous image shared online (B).",
    extra:
      "Memes are pictures, videos or phrases that spread quickly from person to person on the internet.",
  },
  11: {
    text: "This meme is called Rickroll.",
    extra:
      "The man is singer Rick Astley and the song is “Never Gonna Give You Up” (1987). The prank: someone sends a link that looks useful, and it opens the music video.",
  },
  12: {
    text: "The dog is named Kabosu (C).",
    extra:
      "Kabosu is a Japanese Shiba Inu whose photo became the “Doge” meme around 2010. “Shiba” is the breed, not the name of the dog.",
  },
  13: {
    text: "The animal in this meme is B: a cat.",
    extra:
      "This is the “Woman yelling at a cat” meme: a screenshot of a reality TV show next to a picture of Smudge the cat at a dinner table.",
  },
  14: {
    text: "The first email was sent in the 1970s (B).",
    extra:
      "Ray Tomlinson sent it in 1971 on ARPANET and chose the @ symbol to separate the user name from the machine.",
  },
  15: {
    text: "WWW means World Wide Web (C).",
    extra: "It is the system of linked pages you browse with a web browser.",
  },
  16: {
    text: "The Analytical Engine was designed in 1834 (C).",
    extra:
      "Charles Babbage designed the first general-purpose mechanical computer concept. Ada Lovelace wrote what is considered the first algorithm for it.",
  },
  17: {
    text: "The first e-mail was shared in 1971 (B).",
    extra: "Sent by Ray Tomlinson between two computers sitting side by side.",
  },
  18: {
    text: "This is Instagram, with its original design.",
    extra:
      "The retro camera icon was replaced in May 2016 by the current gradient glyph.",
  },
  19: {
    text: "FYP stands for “For You Page”.",
    extra:
      "It is TikTok’s home feed, a personalized stream of videos picked by the algorithm.",
  },
  20: {
    text: "TikTok is known for sharing short videos (A).",
    extra: "Maps is a navigation app and Wikipedia is an online encyclopedia.",
  },
  21: {
    text: "The original name of Twitter was “twttr”.",
    extra:
      "The service launched in 2006 without vowels, like other start-ups of that time. The first tweet by Jack Dorsey says “just setting up my twttr”.",
  },
  22: {
    text: "There is no fixed delay: it depends on the creator.",
    extra:
      "To check: this question has no answer choices. TikTok’s paid programs ask for a minimum number of followers and views, and the conditions change by country and over time.",
  },
  23: {
    text: "A web browser is a tool to access websites (B).",
    extra: "Chrome, Firefox, Safari and Edge are all web browsers.",
  },
  24: {
    text: "WCAG stands for Web Content Accessibility Guidelines.",
    extra:
      "International rules published by the W3C so that websites can be used by everyone, including people with disabilities.",
  },
  25: {
    text: "Google was founded by Larry Page and Sergey Brin.",
    extra:
      "They created it in 1998 while they were PhD students at Stanford University.",
  },
  26: {
    text: "Firefox has a fox in its logo (B).",
    extra:
      "Fun fact: the animal in the Firefox logo is actually a red panda, since “fire fox” is an old name for it.",
  },
  27: {
    text: "Safari is made by Apple (A).",
    extra: "It is the default web browser on iPhone, iPad and Mac.",
  },
  28: {
    text: "The old browser with a blue “e” logo is Internet Explorer (A).",
    extra:
      "Made by Microsoft, it was released in 1995 and officially retired in June 2022.",
  },
  29: {
    text: "RGB means Red, Green, Blue (A).",
    extra: "Screens create every color by mixing these three colors of light.",
  },
  30: {
    text: "The small icon in a browser tab is called a favicon (A).",
    extra: "The word comes from “favorite icon”.",
  },
  31: {
    text: "UX stands for User Experience (A).",
    extra: "It describes how easy and pleasant a website or an app is to use.",
  },
  32: {
    text: "Minitel (A).",
    extra: "Minitel was a French online information service launched in 1982.",
  },
  33: {
    text: "2007 (B).",
    extra: "The iPhone was launched in 2007.",
  },
  34: {
    text: "The first email used the @ symbol (C).",
    extra:
      "Ray Tomlinson picked it in 1971 to separate the user name from the name of the computer.",
  },
  35: {
    text: "Google was created in 1998 (B).",
    extra:
      "Larry Page and Sergey Brin founded the company on September 4, 1998.",
  },
  36: {
    text: "The Web was invented at CERN, in Switzerland (A).",
    extra:
      "Tim Berners-Lee worked there when he proposed the World Wide Web in 1989.",
  },
  37: {
    text: "Google’s first name was BackRub (A).",
    extra:
      "The search engine was named after the way it analyzed “back links”. It became Google in 1997.",
  },
  38: {
    text: "Laughing Out Loud (B).",
    extra:
      "It's an acronym used in text messages and online chats to show that something is funny.(LOL)",
  },
  39: {
    text: "Greatest of All Timetwttr (B).",
    extra: "",
  },
  40: {
    text: "The famous unhappy-looking cat is Grumpy Cat (B).",
    extra: "Her real name was Tardar Sauce. Her photo went viral in 2012.",
  },
  41: {
    text: "FOMO means Fear Of Missing Out (A).",
    extra:
      "The anxious feeling that others are having fun or opportunities without you, often boosted by social media.",
  },
  42: {
    text: "“Stonks” is a funny spelling of “stocks” (B).",
    extra:
      "The meme makes fun of investing and finance, with a deliberately misspelled word.",
  },
  43: {
    text: "Facebook was created by Mark Zuckerberg (B).",
    extra: "He launched it in 2004 from his Harvard University dorm room.",
  },
  44: {
    text: "The Snapchat logo shows a ghost (A).",
    extra: "The ghost is a nod to messages that disappear.",
  },
  45: {
    text: "On Snapchat, most messages disappear after being seen (B).",
    extra:
      "That is the app’s idea: photos and videos vanish after they are opened, unless someone saves them.",
  },
  46: {
    text: "TikTok comes from China (C).",
    extra:
      "It was created by the company ByteDance, which is based in Beijing.",
  },
  47: {
    text: "The first YouTube video to reach 1 billion views was Gangnam Style (A).",
    extra:
      "By the South Korean artist PSY. It passed the mark in December 2012.",
  },
  48: {
    text: "HTML builds the structure of a web page (A).",
    extra:
      "HTML means HyperText Markup Language. CSS styles the page and JavaScript makes it interactive.",
  },
  49: {
    text: "The first tweet said “just setting up my twttr” (B).",
    extra: "Posted by Twitter co-founder Jack Dorsey on March 21, 2006.",
  },
  50: {
    text: "LinkedIn is the social network mostly used for jobs and work (A).",
    extra:
      "Launched in 2003, it is used for networking, hiring and job search.",
  },
};
