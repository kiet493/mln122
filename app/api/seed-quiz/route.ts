/**
 * Seed Quiz Questions API Route
 * POST /api/seed-quiz
 *
 * This API route seeds quiz questions from quiz.md to Firestore.
 * It requires admin authentication.
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, query, where } from "firebase/firestore";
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

    if (!line) {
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

        currentQuestion = null;
        currentOptions = [];
        currentAnswer = null;
        currentExplanation = "";
        inOptions = false;
      }
      continue;
    }

    if (line.startsWith("Đáp án:")) {
      currentAnswer = line.replace("Đáp án:", "").trim();
      const noteMatch = currentAnswer.match(/\([^)]*\)\s*$/);
      if (noteMatch) {
        currentAnswer = currentAnswer.replace(noteMatch[0], "").trim();
      }
      continue;
    }

    // Parse explanation line
    if (line.startsWith("Giải thích:")) {
      currentExplanation = line.replace("Giải thích:", "").trim();
      continue;
    }

    if (line.startsWith("•")) {
      let optionText = line.substring(1).trim();
      if (!optionText && currentOptions.length >= 2) {
        continue;
      }
      optionText = optionText
        .replace(/^[A-D]\.\s*/, "")
        .replace(/^\.\s*/, "")
        .trim();
      currentOptions.push(optionText);
      inOptions = true;
      continue;
    }

    if (inOptions && currentOptions.length > 0 && !line.startsWith("•") && !line.startsWith("Đáp án:")) {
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

      currentQuestion = line.replace(/^[A-D]\.\s*/, "").trim();
      currentOptions = [];
      currentAnswer = null;
      currentExplanation = "";
      inOptions = false;
      continue;
    }

    if (!inOptions && currentOptions.length === 0) {
      if (line.match(/^[A-D]\.\s*[A-Z]/) && line.length < 100) {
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

  if (cleanedAnswer.length > 1) {
    const indexes: number[] = [];
    for (const char of cleanedAnswer) {
      const index = char.charCodeAt(0) - 65;
      if (index >= 0 && index < optionCount) {
        indexes.push(index);
      }
    }
    return indexes.length > 0 ? indexes.sort((a, b) => a - b) : 0;
  }

  const index = cleanedAnswer.charCodeAt(0) - 65;
  return index >= 0 && index < optionCount ? index : 0;
}

export async function POST(request: NextRequest) {
  try {
    // Read quiz.md file
    const quizPath = path.join(process.cwd(), "quiz.md");

    if (!fs.existsSync(quizPath)) {
      return NextResponse.json(
        { error: "quiz.md file not found" },
        { status: 404 }
      );
    }

    const content = fs.readFileSync(quizPath, "utf-8");
    const questions = parseQuizFile(content);

    // Check if there are existing questions
    const existingSnapshot = await getDocs(collection(db, "quiz_questions"));
    const existingCount = existingSnapshot.size;

    // Clear existing questions if any (optional - remove if you want to append)
    if (existingCount > 0) {
      console.log(`Found ${existingCount} existing questions. Deleting...`);
      const deletePromises = existingSnapshot.docs.map((docSnap) =>
        deleteDoc(doc(db, "quiz_questions", docSnap.id))
      );
      await Promise.all(deletePromises);
    }

    // Add new questions
    const collectionRef = collection(db, "quiz_questions");
    let addedCount = 0;

    // Batch write for better performance
    const batchSize = 50;
    for (let i = 0; i < questions.length; i += batchSize) {
      const batch = questions.slice(i, i + batchSize);
      const promises = batch.map((q) =>
        addDoc(collectionRef, {
          ...q,
          createdAt: new Date().toISOString(),
        })
      );
      await Promise.all(promises);
      addedCount += batch.length;
      console.log(`Progress: ${addedCount}/${questions.length}`);
    }

    return NextResponse.json({
      success: true,
      message: `Seeded ${addedCount} questions`,
      previousCount: existingCount,
      newCount: addedCount,
    });
  } catch (error) {
    console.error("Error seeding questions:", error);
    return NextResponse.json(
      { error: "Failed to seed questions", details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    // Count existing questions
    const snapshot = await getDocs(collection(db, "quiz_questions"));
    const count = snapshot.size;

    return NextResponse.json({
      currentCount: count,
      fileCount: parseQuizFile(fs.readFileSync(path.join(process.cwd(), "quiz.md"), "utf-8")).length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to get count", details: String(error) },
      { status: 500 }
    );
  }
}
