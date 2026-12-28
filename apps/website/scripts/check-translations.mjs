// Fails when a language is missing text or still shows the English words.
// TypeScript already checks that the dictionaries have the same keys; this
// checks their values, and that the written pages match the English ones.
import { readFileSync } from "node:fs";
import ts from "typescript";
import { en } from "../src/i18n/dictionaries/en.ts";
import { id } from "../src/i18n/dictionaries/id.ts";
import { ms } from "../src/i18n/dictionaries/ms.ts";

// Words that are the same on purpose: names, and loanwords students use.
const shared = new Set([
  "Anime",
  "Australia",
  "Badminton",
  "Baking",
  "Board game",
  "Film dan TV",
  "Gym",
  "Indonesia",
  "Journaling",
  "Like",
  "Malaysia",
  "Video game",
  "badminton",
  "journaling",
]);

const pages = [
  "child-safety",
  "community",
  "delete-account",
  "privacy",
  "support",
  "terms",
  "updates",
];
const content = "src/app/[lang]/[document]/_content";
const problems = [];

function flatten(value, path, into) {
  if (typeof value === "string") into.set(path, value);
  else
    for (const [key, child] of Object.entries(value))
      flatten(child, path ? `${path}.${key}` : key, into);
  return into;
}

const english = flatten(en, "", new Map());
for (const [language, dictionary] of Object.entries({ id, ms })) {
  const words = flatten(dictionary, "", new Map());
  for (const [key, value] of english) {
    const other = words.get(key);
    if (!other?.trim()) problems.push(`${language}: ${key} is missing`);
    else if (other === value && !shared.has(value))
      problems.push(`${language}: ${key} is still English: ${value}`);
  }
}

/** A page's shape (tags, anchors, list lengths) and its sentences. */
function read(file) {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const shape = [];
  const sentences = new Set();
  const visit = (node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const fixed = node.attributes.properties
        .filter(
          (attribute) =>
            ts.isJsxAttribute(attribute) &&
            ["id", "field", "href"].includes(attribute.name.getText()),
        )
        // The English page is one address, asked for on purpose.
        .map((attribute) => attribute.getText())
        .filter((text) => !text.startsWith('href="/en/'));
      const tag = node.tagName.getText();
      const isEnglishLink =
        tag === "A" && node.attributes.getText().includes('href="/en/');
      if (!isEnglishLink) shape.push([tag, ...fixed].join(" "));
    }
    if (ts.isArrayLiteralExpression(node))
      shape.push(`list of ${node.elements.length}`);
    if (ts.isStringLiteral(node) || ts.isJsxText(node)) {
      const text = node.text.replace(/\s+/g, " ").trim();
      const isCode = ts.isImportDeclaration(node.parent);
      const isStyle =
        ts.isJsxAttribute(node.parent) &&
        node.parent.name.getText() === "className";
      // Three words or more: shorter ones are often names or numbers.
      if (
        !isCode &&
        !isStyle &&
        /[a-z]/i.test(text) &&
        text.split(" ").length >= 3
      )
        sentences.add(text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return { shape, sentences };
}

// Kept as they are: names of laws and offices, and class lists.
const official = (text) =>
  /Act \d{4}|Commission|Commissioner|Office of|Privacy Principles|^[a-z0-9 :[\]()_./%-]*-[a-z0-9 :[\]()_./%-]*$/.test(
    text,
  );

for (const page of pages) {
  const source = read(`${content}/en/${page}.tsx`);
  for (const language of ["id", "ms"]) {
    const translated = read(`${content}/${language}/${page}.tsx`);
    const at = source.shape.findIndex(
      (part, index) => translated.shape[index] !== part,
    );
    if (at >= 0)
      problems.push(
        `${language}/${page}: differs from English at "${source.shape[at]}" (has "${translated.shape[at]}")`,
      );
    for (const text of translated.sentences)
      if (source.sentences.has(text) && !official(text))
        problems.push(`${language}/${page}: still English: ${text}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `Translations complete: ${english.size} phrases, ${pages.length} pages.`,
);
