# 🎓 College Viva Preparation Guide
## Review Analysis System — Naive Bayes Sentiment Classifier

---

## Project Title

> **"Review Analysis System — Sentiment Classification using Naive Bayes (Bayesian Probability Theorem)"**

---

## One-Line Description (Say This First)

> "This project is a fully offline web-based dashboard that uses the Multinomial Naive Bayes algorithm — based on Bayes' Theorem — to classify text reviews as Positive, Negative, or Neutral."

---

## Core Theorem to Know

```
P(C|X) ∝ P(X|C) × P(C)
```

**Explain it like this:**
- **P(C|X)** — Posterior: "Given this review, what is the probability it is Positive?"
- **P(X|C)** — Likelihood: "How likely are these words to appear in a Positive review?"
- **P(C)** — Prior: "Before seeing the review, what fraction of reviews are Positive?"
- We skip dividing by P(X) because it's the same for all classes — it doesn't affect which class wins

---

## The Full Algorithm — Step by Step

### Training Phase
1. Take a labeled dataset of reviews with their sentiment (positive/negative/neutral)
2. For each class C, count how many times each word appears → P(word | C)
3. Apply **Laplace Smoothing** to handle unseen words:
   ```
   P(word | C) = (count(word, C) + 1) / (count(C) + |Vocabulary|)
   ```
4. Calculate the **prior probability** of each class:
   ```
   P(C) = (number of reviews in class C) / (total reviews)
   ```

### Prediction Phase
1. Take new review text
2. **Preprocess** it: clean → tokenize → remove stop words → stem
3. Apply Bayes' formula for each class:
   ```
   log P(C|X) = log P(C) + Σ log P(word_i | C)
   ```
   (Use log to avoid floating-point underflow with many words)
4. Pick the class with the **highest posterior probability**

---

## Preprocessing Pipeline — Explain Each Step

| Step | Input | Output | Why? |
|------|-------|--------|------|
| **Text Cleaning** | "Amazing!! Product-10/10" | "amazing product 10 10" | Remove noise |
| **Tokenization** | "amazing product" | ["amazing", "product"] | Split into words |
| **Stop Word Removal** | ["this","is","amazing"] | ["amazing"] | Remove meaningless words |
| **Stemming** | ["running","loved","amazing"] | ["run","love","amaz"] | Reduce to root forms |

---

## Expected Questions & Answers

### Q: Why is it called "Naive" Bayes?
**A:** Because it makes a "naive" assumption that all words in a document are **independent** of each other. In reality, words are related, but this simplification still works very well for text classification.

---

### Q: Why use Naive Bayes for sentiment analysis?
**A:**
- **Fast** — Training is just counting words, no heavy computation
- **Works with small data** — Doesn't need thousands of examples
- **Interpretable** — You can look at P(word|class) to understand why a prediction was made
- **Offline** — No GPU or internet required
- **Accurate** — Typically achieves 80–90% accuracy on sentiment tasks

---

### Q: What is Laplace Smoothing?
**A:** When a word appears in a test review but was never seen in training, P(word|C) would be 0, making the whole product 0. Laplace Smoothing adds 1 to every word count to avoid this:
```
P(word | C) = (count(word, C) + 1) / (count(C) + |V|)
```

---

### Q: What is the difference between Naive Bayes and other classifiers?
**A:**

| | Naive Bayes | SVM | Neural Network |
|-|-------------|-----|----------------|
| Speed | ⚡ Very fast | Medium | Slow |
| Data needed | Small | Medium | Large |
| Interpretable | ✅ Yes | ❌ No | ❌ No |
| Accuracy | 80–90% | 85–92% | 90–95% |
| Works offline | ✅ Yes | ✅ Yes | ⚠️ Depends |

---

### Q: What are the evaluation metrics?
**A:**
- **Accuracy** = (Correct predictions) / (Total predictions)
- **Precision** = Of all predicted Positive, how many were actually Positive?
- **Recall** = Of all actual Positive, how many did the model find?
- **F1 Score** = Harmonic mean of Precision and Recall = 2 × (P × R) / (P + R)
- **Confusion Matrix** = Table showing correct vs. wrong predictions for each class

---

### Q: What does the Confusion Matrix show?
**A:** A 3×3 table where rows = actual class and columns = predicted class. Diagonal entries are correct predictions. Off-diagonal entries are misclassifications. Larger diagonal values = better model.

---

### Q: What is the prior probability P(C)?
**A:** It represents our belief about how common each class is, before seeing any features. For example, if 45% of reviews are positive, P(Positive) = 0.45.

---

### Q: How does the system handle words not in training data?
**A:** Through Laplace (add-one) smoothing. We add 1 to every word count so no probability is ever exactly 0.

---

### Q: What preprocessing steps did you use?
**A:** Four steps:
1. **Tokenization** — split text into words
2. **Lowercasing** — normalize case
3. **Stop word removal** — filter common words like "the", "is", "and"
4. **Stemming** — reduce words to their root form ("running" → "run")

---

## Live Demo Script (3 Minutes)

1. **Open the app** → "Here is our fully offline dashboard. No internet is used."
2. **Type a positive review** → "This product is absolutely amazing! Exceeded all expectations."
3. **Click Analyze** → Show result: "The model predicts Positive with X% confidence."
4. **Point to probability chart** → "These are the Bayesian posterior probabilities for each class."
5. **Open Preprocessing Explorer** → "Here you can see every step of the NLP pipeline."
6. **Open Naive Bayes Theory** → "Here is the academic explanation of Bayes' Theorem as used in this system."

---

## Technologies Used

| Technology | Role |
|------------|------|
| React 18 | User interface framework |
| TypeScript | Type-safe code |
| Vite | Development server & build tool |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Recharts | Probability charts |
| Custom Naive Bayes (TypeScript) | The classification engine |

---

## Project Highlights to Mention

- ✅ Fully offline — 100% runs on the user's machine
- ✅ Real Bayesian computation in the browser
- ✅ Complete NLP preprocessing pipeline
- ✅ Interactive probability visualization
- ✅ Batch CSV analysis with download
- ✅ Model training simulator with confusion matrix
- ✅ Word importance insights
- ✅ Professional dark-themed dashboard UI
