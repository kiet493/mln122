/**
 * Generate explanations for quiz questions using AI
 * POST /api/update-explanations
 */

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { callAI } from "@/services/ai.service";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number | number[];
  explanation: string;
  multiSelect: boolean;
}

const EXPLANATION_PROMPT = `Cho câu hỏi trắc nghiệm sau, hãy viết GIẢI THÍCH NGẮN GỌN (10-20 từ) giải thích TẠI SAO đáp án đúng là đúng. Dùng tiếng Việt.

Câu hỏi: {{question}}
Các đáp án: {{options}}
Đáp án đúng: {{answer}}

Trả lời CHỈ một câu giải thích ngắn, không thêm gì khác.`;

function buildExplanationPrompt(question: string, options: string[], answerIndex: number | number[]): string {
  const answerText = Array.isArray(answerIndex)
    ? answerIndex.map(i => options[i]).join(", ")
    : options[answerIndex as number];

  const optionsText = options.map((opt, i) => `${String.fromCharCode(65 + i)}. ${opt}`).join(" | ");

  return EXPLANATION_PROMPT
    .replace("{{question}}", question)
    .replace("{{options}}", optionsText)
    .replace("{{answer}}", answerText);
}

export async function POST(request: NextRequest) {
  try {
    const { batchSize = 10 } = await request.json();

    // Get all questions without proper explanation
    const snapshot = await getDocs(collection(db, "quiz_questions"));
    const questions: QuizQuestion[] = [];

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      questions.push({
        id: docSnap.id,
        question: data.question,
        options: data.options,
        correctIndex: data.correctIndex,
        explanation: data.explanation || "",
        multiSelect: data.multiSelect || false,
      });
    });

    console.log(`Found ${questions.length} questions`);

    // Process in batches
    let processed = 0;
    let updated = 0;

    for (let i = 0; i < questions.length; i += batchSize) {
      const batch = questions.slice(i, i + batchSize);

        for (const q of batch) {
          let retries = 3;
          while (retries > 0) {
            try {
              const prompt = buildExplanationPrompt(q.question, q.options, q.correctIndex);

              const result = await callAI({
                topic: "MLN122",
                question: prompt,
              });

              const explanation = result.text.trim().slice(0, 500);

              await updateDoc(doc(db, "quiz_questions", q.id), {
                explanation,
                updatedAt: new Date().toISOString(),
              });

              updated++;
              console.log(`[${updated}/${questions.length}] Updated: ${q.question.slice(0, 50)}...`);
              break;
            } catch (err) {
              retries--;
              if (retries === 0) {
                console.error(`Error processing question: ${q.question.slice(0, 50)}...`, err);
              } else {
                console.log(`Rate limited, retrying in 15s... (${retries} retries left)`);
                await new Promise((resolve) => setTimeout(resolve, 15000));
              }
            }
          }

          processed++;
        }

        // Small delay between batches to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 2000));
    }

    return NextResponse.json({
      success: true,
      message: `Updated ${updated} explanations`,
      total: questions.length,
    });
  } catch (error) {
    console.error("Error updating explanations:", error);
    return NextResponse.json(
      { error: "Failed to update explanations", details: String(error) },
      { status: 500 }
    );
  }
}
