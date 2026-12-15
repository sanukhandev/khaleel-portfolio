import { CASE_STUDIES } from "../data/case-studies";
import { TOOL_ITEMS } from "../data/portfolio";
import { RESUME_CONTEXT } from "../data/resume-context";
import type { AppLocale } from "../i18n/locale";
import enMessages from "../messages/en.json";
import arMessages from "../messages/ar.json";

interface ChatDocument {
  title: string;
  text: string;
}

interface IndexedDocuments {
  documents: ChatDocument[];
  vectors: number[][];
  firstQuery: string;
  firstQueryVector: number[];
}

const documentIndexes = new Map<AppLocale, Promise<IndexedDocuments>>();
const API = "https://generativelanguage.googleapis.com/v1beta/models";

function buildDocuments(locale: AppLocale): ChatDocument[] {
  const about = (locale === "ar" ? arMessages : enMessages).About;
  const profile = [
    ...[about.bioP1, about.bioP2, about.philosophyP1, about.philosophyP2].map((text) => ({ title: "Profile", text })),
    ...Object.values(about.experience).map(({ company, role, period, description }) => ({
      title: `${company} — ${role}`,
      text: `${period}. ${description}`,
    })),
    ...Object.values(about.pillars).map(({ title, description }) => ({ title, text: description })),
    { title: "Skills", text: RESUME_CONTEXT[locale].skills },
    { title: "Tools", text: [...TOOL_ITEMS.map(({ name }) => name), RESUME_CONTEXT[locale].tools].join(". ") },
    { title: "Resume summary", text: RESUME_CONTEXT[locale].summary },
    ...RESUME_CONTEXT[locale].experience.map((text) => ({ title: "Resume experience", text })),
    ...RESUME_CONTEXT[locale].projects.map((text) => ({ title: "Resume project", text })),
    ...RESUME_CONTEXT[locale].education.map((text) => ({ title: "Education", text })),
    ...RESUME_CONTEXT[locale].certifications.map((text) => ({ title: "Certification", text })),
  ];

  const projects = Object.values(CASE_STUDIES).flatMap((study) => {
    const title = study.heroSubtitle[locale];
    const intro = [
      study.heroHeading[locale],
      study.overview[locale],
      ...study.metadata.map(({ label, value }) => `${label[locale]}: ${value[locale]}`),
    ].join(" ");
    return [
      { title, text: intro },
      ...study.sections.map((section) => {
        const details =
          section.type === "text-block"
            ? [...section.paragraphs, ...(section.highlights ?? [])].map((item) => item[locale])
            : section.type === "learnings"
              ? [...section.paragraphs, ...(section.bullets ?? [])].map((item) => item[locale])
              : section.type === "pillars"
                ? [section.intro?.[locale], ...section.items.map((item) => `${item.title[locale]}: ${item.description[locale]}`)]
                : section.type === "showcase"
                  ? [section.description?.[locale], ...(section.steps ?? []).map((step) => `${step.title[locale]}: ${step.description[locale]}`)]
                  : [section.description?.[locale], ...(section.palette ?? []).map((color) => `${color.name}: ${color.hex}`)];
        return {
          title: `${title} — ${section.heading[locale]}`,
          text: details.filter(Boolean).join(" "),
        };
      }),
    ];
  });

  return [...profile, ...projects].filter((document) => document.text.trim());
}

async function getIndex(locale: AppLocale, apiKey: string, firstQuery: string): Promise<IndexedDocuments> {
  const documents = buildDocuments(locale);
  const requests = documents.map((document) => ({
    model: "models/gemini-embedding-001",
    content: { parts: [{ text: `title: ${document.title} | text: ${document.text}` }] },
    taskType: "RETRIEVAL_DOCUMENT",
    outputDimensionality: 768,
  }));
  requests.push({
    model: "models/gemini-embedding-001",
    content: { parts: [{ text: `task: question answering | query: ${firstQuery}` }] },
    taskType: "QUESTION_ANSWERING",
    outputDimensionality: 768,
  });
  const vectors: number[][] = [];
  for (let offset = 0; offset < requests.length; offset += 100) {
    const response = await fetch(`${API}/gemini-embedding-001:batchEmbedContents`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({ requests: requests.slice(offset, offset + 100) }),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(`Gemini document embedding failed (${response.status})`);
    const data = await response.json();
    vectors.push(...data.embeddings.map((item: { values: number[] }) => item.values));
  }
  if (vectors.length !== documents.length + 1) throw new Error("Incomplete document embeddings");
  const firstQueryVector = vectors.pop()!;
  return { documents, vectors, firstQuery, firstQueryVector };
}

function tokens(text: string): string[] {
  return text.toLocaleLowerCase().normalize("NFKC").match(/[\p{L}\p{N}]+/gu) ?? [];
}

function lexicalRanks(query: string, documents: ChatDocument[]): number[] {
  const queryTerms = [...new Set(tokens(query))];
  const documentTerms = documents.map((document) => tokens(`${document.title} ${document.text}`));
  const averageLength = documentTerms.reduce((total, terms) => total + terms.length, 0) / documents.length;
  const scores = documentTerms.map((terms) => {
    let score = 0;
    for (const term of queryTerms) {
      const frequency = terms.filter((token) => token === term).length;
      if (!frequency) continue;
      const documentFrequency = documentTerms.filter((list) => list.includes(term)).length;
      const inverseFrequency = Math.log(1 + (documents.length - documentFrequency + 0.5) / (documentFrequency + 0.5));
      score += inverseFrequency * ((frequency * 2.2) / (frequency + 1.2 * (0.25 + 0.75 * terms.length / averageLength)));
    }
    return score;
  });
  return scores.map((_, index) => index).sort((a, b) => scores[b] - scores[a]);
}

function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magnitudeA += a[i] * a[i];
    magnitudeB += b[i] * b[i];
  }
  return dot / (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB) || 1);
}

export async function retrieveChatContext(
  query: string,
  locale: AppLocale,
  apiKey: string
): Promise<string> {
  let index = documentIndexes.get(locale);
  if (!index) {
    index = getIndex(locale, apiKey, query).catch((error) => {
      documentIndexes.delete(locale);
      throw error;
    });
    documentIndexes.set(locale, index);
  }

  const lexicalDocuments = buildDocuments(locale);
  const lexicalOrder = lexicalRanks(query, lexicalDocuments);
  try {
    const cached = await index;
    let queryVector = cached.firstQuery === query ? cached.firstQueryVector : undefined;
    if (!queryVector) {
      const response = await fetch(`${API}/gemini-embedding-001:embedContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          model: "models/gemini-embedding-001",
          content: { parts: [{ text: `task: question answering | query: ${query}` }] },
          taskType: "QUESTION_ANSWERING",
          outputDimensionality: 768,
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error(`Gemini query embedding failed (${response.status})`);
      const data = await response.json();
      queryVector = data.embedding.values;
    }
    if (!queryVector) throw new Error("Gemini returned no query embedding");
    const semanticOrder = cached.vectors
      .map((vector, index) => ({ index, score: cosine(queryVector, vector) }))
      .sort((a, b) => b.score - a.score)
      .map(({ index }) => index);
    const semanticRank = new Map(semanticOrder.map((index, rank) => [index, rank]));
    const lexicalRank = new Map(lexicalOrder.map((index, rank) => [index, rank]));
    return cached.documents
      .map((document, index) => ({
        document,
        score:
          0.7 / (60 + (semanticRank.get(index) ?? cached.documents.length)) +
          0.3 / (60 + (lexicalRank.get(index) ?? cached.documents.length)),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(({ document }) => `${document.title}: ${document.text}`)
      .join("\n\n");
  } catch (error) {
    console.error("Chat semantic retrieval unavailable; using keyword matches:", error);
    return lexicalOrder
      .slice(0, 6)
      .map((index) => `${lexicalDocuments[index].title}: ${lexicalDocuments[index].text}`)
      .join("\n\n");
  }
}
