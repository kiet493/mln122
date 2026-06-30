/**
 * Seed Quiz Questions to Firebase Firestore
 * Run: node scripts/seed-quiz.ts
 *
 * Note: Make sure you have configured Firebase admin SDK before running
 */

import { initializeApp, getApps, cert } from "firebase-admin/app";
import { Firestore } from "firebase-admin/firestore";
import * as fs from "fs";
import * as path from "path";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number | number[];
  explanation: string;
  multiSelect: boolean;
}

function parseQuizFile(content: string): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const lines = content.split("\n");

  let currentQuestion: string | null = null;
  let currentOptions: string[] = [];
  let currentAnswer: string | null = null;
  let currentExplanation = "";
  let inOptions = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Skip empty lines
    if (!line) {
      if (currentQuestion && currentOptions.length > 0 && currentAnswer) {
        // Parse answer
        const correctIndexes = parseAnswer(currentAnswer, currentOptions.length);
        const multiSelect = Array.isArray(correctIndexes) ? correctIndexes.length > 1 : false;

        questions.push({
          question: currentQuestion,
          options: currentOptions,
          correctIndex: correctIndexes,
          explanation: currentExplanation || "Không có giải thích.",
          multiSelect,
        });

        currentQuestion = null;
        currentOptions = [];
        currentAnswer = null;
        currentExplanation = "";
        inOptions = false;
      }
      continue;
    }

    // Check if this is an answer line
    if (line.startsWith("Đáp án:")) {
      currentAnswer = line.replace("Đáp án:", "").trim();
      // Handle note in parentheses like "(Ghi chú bổ sung...)"
      const noteMatch = currentAnswer.match(/\([^)]*\)\s*$/);
      if (noteMatch) {
        currentExplanation = noteMatch[0];
        currentAnswer = currentAnswer.replace(noteMatch[0], "").trim();
      }
      continue;
    }

    // Check if this is an option line (starts with • or A. B. C. D.)
    if (line.startsWith("•")) {
      // Remove bullet and trim
      let optionText = line.substring(1).trim();

      // Check if option is empty (means previous question had fewer options)
      if (!optionText && currentOptions.length >= 2) {
        continue;
      }

      // Clean up the option text
      optionText = optionText
        .replace(/^[A-D]\.\s*/, "")
        .replace(/^\.\s*/, "")
        .trim();

      currentOptions.push(optionText);
      inOptions = true;
      continue;
    }

    // If we have options and encounter a non-option line, this is the next question
    if (inOptions && currentOptions.length > 0 && !line.startsWith("•") && !line.startsWith("Đáp án:")) {
      // Save current question
      if (currentQuestion && currentAnswer) {
        const correctIndexes = parseAnswer(currentAnswer, currentOptions.length);
        const multiSelect = Array.isArray(correctIndexes) ? correctIndexes.length > 1 : false;

        questions.push({
          question: currentQuestion,
          options: currentOptions,
          correctIndex: correctIndexes,
          explanation: currentExplanation || "Không có giải thích.",
          multiSelect,
        });
      }

      // Start new question
      currentQuestion = line.replace(/^[A-D]\.\s*/, "").trim();
      currentOptions = [];
      currentAnswer = null;
      currentExplanation = "";
      inOptions = false;
      continue;
    }

    // If we don't have options yet, this is the question text
    if (!inOptions && currentOptions.length === 0) {
      // Skip lines that are just notes or headers
      if (line.match(/^[A-D]\.\s*[A-Z]/) && line.length < 100) {
        // This is an option without bullet
        const optionMatch = line.match(/^[A-D]\.\s*(.+)/);
        if (optionMatch) {
          currentOptions.push(optionMatch[1].trim());
          inOptions = true;
        }
        continue;
      }

      if (!currentQuestion) {
        currentQuestion = line;
      }
    }
  }

  // Don't forget the last question
  if (currentQuestion && currentOptions.length > 0 && currentAnswer) {
    const correctIndexes = parseAnswer(currentAnswer, currentOptions.length);
    const multiSelect = Array.isArray(correctIndexes) ? correctIndexes.length > 1 : false;

    questions.push({
      question: currentQuestion,
      options: currentOptions,
      correctIndex: correctIndexes,
      explanation: currentExplanation || "Không có giải thích.",
      multiSelect,
    });
  }

  return questions;
}

function parseAnswer(answer: string, optionCount: number): number | number[] {
  const cleanedAnswer = answer.replace(/[^A-D]/gi, "").toUpperCase();

  if (!cleanedAnswer) return 0;

  // Check if multiple answers (like "ABC", "AC", etc.)
  if (cleanedAnswer.length > 1) {
    const indexes: number[] = [];
    for (const char of cleanedAnswer) {
      const index = char.charCodeAt(0) - 65; // A=0, B=1, C=2, D=3
      if (index >= 0 && index < optionCount) {
        indexes.push(index);
      }
    }
    return indexes.length > 0 ? indexes.sort((a, b) => a - b) : 0;
  }

  // Single answer
  const index = cleanedAnswer.charCodeAt(0) - 65;
  return index >= 0 && index < optionCount ? index : 0;
}

async function initializeFirebase() {
  // Check if already initialized
  if (getApps().length > 0) {
    return;
  }

  // For local development, you can use a service account key file
  const serviceAccountPath = path.join(process.cwd(), "service-account-key.json");

  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf-8"));
    initializeApp({
      credential: cert(serviceAccount),
    });
  } else {
    // Use environment variables or default credentials
    console.log("Using default Firebase credentials...");
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      }),
    });
  }
}

async function seedQuizQuestions(questions: QuizQuestion[]) {
  const db = new Firestore();
  const collection = db.collection("quiz_questions");

  console.log(`Seeding ${questions.length} questions to Firebase...`);

  // Batch write for better performance
  const batchSize = 500;
  let processed = 0;

  for (let i = 0; i < questions.length; i += batchSize) {
    const batch = db.batch();
    const batchQuestions = questions.slice(i, i + batchSize);

    for (const q of batchQuestions) {
      const docRef = collection.doc(); // Auto-generated ID
      batch.set(docRef, {
        ...q,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    await batch.commit();
    processed += batchQuestions.length;
    console.log(`Progress: ${processed}/${questions.length} questions seeded`);
  }

  console.log("Seeding complete!");
}

async function main() {
  try {
    // Read quiz.md file
    const quizPath = path.join(process.cwd(), "quiz.md");

    if (!fs.existsSync(quizPath)) {
      console.error("quiz.md file not found!");
      process.exit(1);
    }

    const content = fs.readFileSync(quizPath, "utf-8");
    const questions = parseQuizFile(content);

    console.log(`Parsed ${questions.length} questions from quiz.md`);

    // Initialize Firebase
    await initializeFirebase();

    // Seed to Firebase
    await seedQuizQuestions(questions);

    // Show sample questions for verification
    console.log("\n--- Sample Questions ---");
    questions.slice(0, 3).forEach((q, i) => {
      console.log(`\n${i + 1}. ${q.question}`);
      console.log(`   Options: ${q.options.join(", ")}`);
      console.log(`   Answer: ${Array.isArray(q.correctIndex) ? q.correctIndex.map(i => String.fromCharCode(65 + i)).join(", ") : String.fromCharCode(65 + (q.correctIndex as number))}`);
      console.log(`   Multi-select: ${q.multiSelect}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("Error seeding questions:", error);
    process.exit(1);
  }
}

main();
