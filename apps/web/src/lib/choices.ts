/** The answers a profile can hold. Their words live in `choiceLabel`. */
export const genders = ["woman", "man", "nonbinary"];
export const goals = [
  "life_partner",
  "long_term",
  "casual",
  "new_friends",
  "unsure",
];
export const interestGroups = {
  self_care: [
    "aromatherapy",
    "astrology",
    "deep_chats",
    "journaling",
    "mindfulness",
    "nutrition",
  ],
  sports: [
    "badminton",
    "basketball",
    "bouldering",
    "bowling",
    "gym",
    "running",
  ],
  staying_in: [
    "baking",
    "board_games",
    "chess",
    "cooking",
    "programming",
    "reading",
    "video_games",
    "cats",
    "coffee",
  ],
  film_tv: ["action", "anime", "comedy", "crime", "documentary"],
};
export const interests = Object.values(interestGroups).flat();
export const habits = ["frequently", "socially", "rarely", "never"];
export const smoking = ["smoker", "sometimes_smoke", "non_smoker"];
export const religion =
  "islam protestant catholic hindu buddhist confucian another_belief no_religion private_answer".split(
    " ",
  );
export const politics =
  "progressive moderate conservative other_views no_affiliation private_answer".split(
    " ",
  );

const facultyMarks: [string, string][] = [
  ["computer", "💻"],
  ["computing", "💻"],
  ["information", "💻"],
  ["digital", "💻"],
  ["engineering", "⚙️"],
  ["technolog", "⚙️"],
  ["medic", "🩺"],
  ["dentist", "🦷"],
  ["veterinar", "🐾"],
  ["animal", "🐾"],
  ["nursing", "🩹"],
  ["pharma", "💊"],
  ["health", "🩺"],
  ["law", "⚖️"],
  ["business", "📈"],
  ["econom", "📈"],
  ["commerce", "📈"],
  ["management", "📈"],
  ["administrat", "🗂️"],
  ["psycholog", "🧠"],
  ["social", "🏛️"],
  ["politic", "🏛️"],
  ["design", "🎨"],
  ["art", "🎨"],
  ["architecture", "🏗️"],
  ["built", "🏗️"],
  ["music", "🎵"],
  ["communication", "🎙️"],
  ["education", "🍎"],
  ["agricultur", "🌱"],
  ["forestry", "🌲"],
  ["food", "🍜"],
  ["biolog", "🧬"],
  ["life", "🧬"],
  ["science", "🔬"],
  ["mathemat", "🔬"],
  ["language", "🗣️"],
  ["letters", "📚"],
  ["humanities", "📚"],
  ["cultural", "📚"],
  ["philosoph", "🤔"],
  ["geograph", "🗺️"],
  ["earth", "🌍"],
  ["mining", "⛏️"],
  ["tourism", "🧳"],
  ["sport", "🏅"],
  ["islamic", "🕌"],
];
/** A mark for a faculty, guessed from its name since each campus names its own.
 * Whole word starts only, so "art" does not match "Earth". */
export const facultyMark = (name: string) =>
  facultyMarks.find(([key]) => new RegExp(`\\b${key}`, "i").test(name))?.[1] ??
  "🎓";
