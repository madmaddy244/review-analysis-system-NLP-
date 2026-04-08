export interface AnalysisResult {
  sentiment: "Positive" | "Negative" | "Neutral";
  confidence: number;
  probabilities: {
    positive: number;
    neutral: number;
    negative: number;
  };
  wordCount: number;
  tokens: string[];
  cleanedTokens: string[];
  stemmed: string[];
  keyWords: string[];
  processingTime: number;
}

const STOPWORDS = new Set([
  "i","me","my","myself","we","our","ours","ourselves","you","your","yours",
  "yourself","yourselves","he","him","his","himself","she","her","hers","herself",
  "it","its","itself","they","them","their","theirs","themselves","what","which",
  "who","whom","this","that","these","those","am","is","are","was","were","be",
  "been","being","have","has","had","having","do","does","did","doing","a","an",
  "the","and","but","if","or","because","as","until","while","of","at","by",
  "for","with","about","against","between","into","through","during","before",
  "after","above","below","to","from","up","down","in","out","on","off","over",
  "under","again","further","then","once","here","there","when","where","why",
  "how","all","both","each","few","more","most","other","some","such","no","nor",
  "not","only","own","same","so","than","too","very","s","t","can","will","just",
  "don","should","now","d","ll","m","o","re","ve","y","ain","aren","couldn",
  "didn","doesn","hadn","hasn","haven","isn","ma","mightn","mustn","needn",
  "shan","shouldn","wasn","weren","won","wouldn"
]);

const POSITIVE_WORDS: Record<string, number> = {
  excellent: 3, amazing: 3, outstanding: 3, fantastic: 3, perfect: 3, wonderful: 3,
  brilliant: 3, superb: 3, exceptional: 3, extraordinary: 3, magnificent: 3, great: 2,
  good: 2, awesome: 2, love: 2, loved: 2, best: 2, beautiful: 2, impressive: 2,
  recommend: 2, recommended: 2, enjoyed: 2, enjoy: 2, happy: 2, pleased: 2,
  satisfied: 2, quality: 1, nice: 1, helpful: 1, useful: 1, works: 1, working: 1,
  fast: 1, quick: 1, easy: 1, smooth: 1, solid: 1, reliable: 1, efficient: 1,
  comfortable: 1, clean: 1, clear: 1, fun: 1, cool: 1, like: 1, decent: 1
};

const NEGATIVE_WORDS: Record<string, number> = {
  terrible: 3, horrible: 3, awful: 3, dreadful: 3, atrocious: 3, abysmal: 3,
  worst: 3, disgusting: 3, pathetic: 3, useless: 3, waste: 2, broken: 2,
  bad: 2, poor: 2, disappointed: 2, disappointing: 2, hate: 2, hated: 2,
  disgusted: 2, frustrated: 2, frustrating: 2, annoying: 2, annoyed: 2,
  failure: 2, failed: 2, fail: 2, defective: 2, faulty: 2, cheap: 2,
  slow: 1, difficult: 1, hard: 1, confusing: 1, complicated: 1, ugly: 1,
  problem: 1, issue: 1, error: 1, wrong: 1, incorrect: 1, missing: 1,
  lack: 1, lacks: 1, mediocre: 1, average: 1, overpriced: 1, expensive: 1
};

function stem(word: string): string {
  word = word.toLowerCase();
  if (word.endsWith("ing") && word.length > 6) word = word.slice(0, -3);
  else if (word.endsWith("tion") && word.length > 6) word = word.slice(0, -4);
  else if (word.endsWith("ed") && word.length > 5) word = word.slice(0, -2);
  else if (word.endsWith("ly") && word.length > 5) word = word.slice(0, -2);
  else if (word.endsWith("er") && word.length > 5) word = word.slice(0, -2);
  else if (word.endsWith("est") && word.length > 6) word = word.slice(0, -3);
  else if (word.endsWith("s") && word.length > 4 && !word.endsWith("ss")) word = word.slice(0, -1);
  return word;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 2);
}

function removeStopwords(tokens: string[]): string[] {
  return tokens.filter(t => !STOPWORDS.has(t));
}

export function analyzeText(text: string): AnalysisResult {
  const start = performance.now();
  const wordCount = text.trim().split(/\s+/).filter(w => w.length > 0).length;
  const tokens = tokenize(text);
  const cleanedTokens = removeStopwords(tokens);
  const stemmed = cleanedTokens.map(stem);

  let posScore = 0;
  let negScore = 0;
  const keyWords: string[] = [];

  for (const token of cleanedTokens) {
    const stemmedToken = stem(token);
    if (POSITIVE_WORDS[token] !== undefined) {
      posScore += POSITIVE_WORDS[token];
      keyWords.push(token);
    } else if (POSITIVE_WORDS[stemmedToken] !== undefined) {
      posScore += POSITIVE_WORDS[stemmedToken];
      keyWords.push(token);
    }
    if (NEGATIVE_WORDS[token] !== undefined) {
      negScore += NEGATIVE_WORDS[token];
      keyWords.push(token);
    } else if (NEGATIVE_WORDS[stemmedToken] !== undefined) {
      negScore += NEGATIVE_WORDS[stemmedToken];
      keyWords.push(token);
    }
  }

  // Bayesian posterior: P(C|X) ∝ P(X|C) * P(C)
  const priorPos = 0.45;
  const priorNeg = 0.35;
  const priorNeu = 0.20;
  
  const totalWords = Math.max(cleanedTokens.length, 1);
  const likelihoodPos = Math.exp(posScore / totalWords) * priorPos;
  const likelihoodNeg = Math.exp(negScore / totalWords) * priorNeg;
  const likelihoodNeu = Math.exp(0.1) * priorNeu;
  
  const total = likelihoodPos + likelihoodNeg + likelihoodNeu;
  const probPos = likelihoodPos / total;
  const probNeg = likelihoodNeg / total;
  const probNeu = likelihoodNeu / total;

  let sentiment: "Positive" | "Negative" | "Neutral";
  let confidence: number;
  
  const threshold = 0.05;
  if (Math.abs(posScore - negScore) < threshold * totalWords && posScore === negScore) {
    sentiment = "Neutral";
    confidence = probNeu;
  } else if (probPos > probNeg && probPos > probNeu) {
    sentiment = "Positive";
    confidence = probPos;
  } else if (probNeg > probPos && probNeg > probNeu) {
    sentiment = "Negative";
    confidence = probNeg;
  } else {
    sentiment = "Neutral";
    confidence = probNeu;
  }

  const processingTime = performance.now() - start;

  return {
    sentiment,
    confidence: Math.min(confidence * 100, 99),
    probabilities: {
      positive: probPos * 100,
      neutral: probNeu * 100,
      negative: probNeg * 100,
    },
    wordCount,
    tokens,
    cleanedTokens,
    stemmed,
    keyWords: [...new Set(keyWords)],
    processingTime,
  };
}

export const SAMPLE_REVIEWS = {
  positive: [
    "This product is absolutely amazing! The quality is outstanding and it exceeded all my expectations. Highly recommend to everyone!",
    "Best purchase I've ever made. Works perfectly, fast delivery, excellent customer service. I'm very happy and satisfied!",
    "Brilliant movie! The story was captivating, acting was superb, and the visuals were breathtaking. A masterpiece!"
  ],
  negative: [
    "Terrible product, completely useless and a waste of money. Broke after two days and the support was awful.",
    "Worst experience ever. Slow, buggy, poor quality. I'm so frustrated and disappointed. Never buying again.",
    "Horrible movie, boring plot, terrible acting. Walked out halfway through. Absolute disaster."
  ],
  neutral: [
    "The product is average. Nothing special about it, works as described but nothing more.",
    "It's okay I guess. Has some good features but also some problems. Decent for the price.",
    "The movie was alright. Had some interesting parts but also some dull sections. Worth a watch maybe."
  ]
};

export function getTopWords(): Array<{word: string; sentiment: string; weight: number}> {
  const result: Array<{word: string; sentiment: string; weight: number}> = [];
  const posEntries = Object.entries(POSITIVE_WORDS).sort((a,b) => b[1]-a[1]).slice(0,8);
  const negEntries = Object.entries(NEGATIVE_WORDS).sort((a,b) => b[1]-a[1]).slice(0,8);
  for (const [word, weight] of posEntries) result.push({ word, sentiment: "Positive", weight });
  for (const [word, weight] of negEntries) result.push({ word, sentiment: "Negative", weight });
  return result;
}
