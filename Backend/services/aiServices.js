// const OpenAI = require("openai");

// const openai = new OpenAI({
//   baseURL: "https://openrouter.ai/api/v1",
//   apiKey: process.env.OPENROUTER_API_KEY
// });

// const generateQuestions = async ({
//   examName,
//   subjectName,
//   numberOfQuestions,
//   difficulty,
//   language
// }) => {
//   const prompt = `
// Generate exactly ${numberOfQuestions} multiple-choice questions.

// Exam: ${examName}
// Subject: ${subjectName}
// Difficulty: ${difficulty}
// Language: ${language}

// Return ONLY valid JSON.

// {
//   "questions": [
//     {
//       "questionText": "Question text",
//       "options": [
//         "Option 1",
//         "Option 2",
//         "Option 3",
//         "Option 4"
//       ],
//       "correctAnswer": 0,
//       "marks": 1,
//       "negativeMarks": 0.25
//     }
//   ]
// }

// Rules:
// - Exactly ${numberOfQuestions} questions.
// - Exactly 4 options per question.
// - Questions and options must be in ${language}.
// - Do not add A, B, C, D or numbers before options.
// - correctAnswer must be 0, 1, 2, or 3.
// - Only one option is correct.
// - No explanations.
// - No duplicate questions.
// `;

//   try {
//     console.log(
//       `Generating ${numberOfQuestions} ${language} questions...`
//     );

//     const response =
//     await openai.chat.completions.create({
//       model: "google/gemma-4-26b-a4b-it:free",
  
//       messages: [
//         {
//           role: "user",
//           content: prompt
//         }
//       ],
  
//       temperature: 0.2,
  
//       max_tokens: Math.max(
//         2500,
//         numberOfQuestions * 350
//       ),
  
//       extra_body: {
//         enable_thinking: false
//       }
//     });

//     console.log("OpenRouter response received");

//     const choice = response.choices?.[0];

//     if (!choice) {
//       throw new Error(
//         "OpenRouter returned no choices"
//       );
//     }

//     console.log(
//       "Finish reason:",
//       choice.finish_reason
//     );

//     let content = choice.message?.content;

//     if (Array.isArray(content)) {
//       content = content
//         .map((item) => {
//           if (typeof item === "string") {
//             return item;
//           }

//           return item?.text || "";
//         })
//         .join("");
//     }

//     if (!content && choice.text) {
//       content = choice.text;
//     }

//     if (!content) {
//       console.error(
//         JSON.stringify(response, null, 2)
//       );

//       throw new Error(
//         "AI model returned empty content"
//       );
//     }

//     let cleanContent = String(content).trim();

//     cleanContent = cleanContent
//       .replace(/^```json\s*/i, "")
//       .replace(/^```\s*/i, "")
//       .replace(/\s*```$/i, "")
//       .trim();

//     const firstBrace =
//       cleanContent.indexOf("{");

//     const lastBrace =
//       cleanContent.lastIndexOf("}");

//     if (
//       firstBrace !== -1 &&
//       lastBrace !== -1
//     ) {
//       cleanContent =
//         cleanContent.substring(
//           firstBrace,
//           lastBrace + 1
//         );
//     }

//     let result;

//     try {
//       result = JSON.parse(cleanContent);
//     } catch (error) {
//       console.error(cleanContent);

//       throw new Error(
//         "AI returned invalid JSON"
//       );
//     }

//     if (
//       !result.questions ||
//       !Array.isArray(result.questions)
//     ) {
//       throw new Error(
//         "AI response does not contain questions array"
//       );
//     }

//     const questions =
//       result.questions.map((question) => {
//         const questionText =
//           question.questionText ||
//           question.question ||
//           question.text ||
//           "";

//         let options =
//           Array.isArray(question.options)
//             ? question.options
//             : [];

//         options = options.map((option) =>
//           String(option)
//             .replace(
//               /^\s*[A-Da-d]\s*[\.\):\-]\s*/,
//               ""
//             )
//             .replace(
//               /^\s*[0-3]\s*[\.\):\-]\s*/,
//               ""
//             )
//             .trim()
//         );

//         return {
//           questionText:
//             String(questionText).trim(),
//           options,
//           correctAnswer:
//             Number(question.correctAnswer),
//           marks:
//             Number(question.marks) || 1,
//           negativeMarks:
//             Number(question.negativeMarks) || 0.25
//         };
//       });

//     if (
//       questions.length !==
//       Number(numberOfQuestions)
//     ) {
//       throw new Error(
//         `AI generated ${questions.length} questions instead of ${numberOfQuestions}`
//       );
//     }

//     questions.forEach((question, index) => {
//       if (!question.questionText) {
//         throw new Error(
//           `Question ${index + 1} has no question text`
//         );
//       }

//       if (
//         !Array.isArray(question.options) ||
//         question.options.length !== 4
//       ) {
//         throw new Error(
//           `Question ${index + 1} must have exactly 4 options`
//         );
//       }

//       if (
//         !Number.isInteger(
//           question.correctAnswer
//         ) ||
//         question.correctAnswer < 0 ||
//         question.correctAnswer > 3
//       ) {
//         throw new Error(
//           `Question ${index + 1} has invalid correctAnswer`
//         );
//       }
//     });

//     console.log(
//       `Successfully generated ${questions.length} questions`
//     );

//     return questions;
//   } catch (error) {
//     console.error(
//       "OpenRouter AI Error:",
//       error.message
//     );

//     throw error;
//   }
// };

// module.exports = {
//   generateQuestions
// };



// new code

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const generateQuestions = async ({
  examName,
  subjectName,
  numberOfQuestions,
  difficulty,
  language
}) => {
  const prompt = `
You are an expert question paper generator for Gujarat government competitive exams in India.

Generate exactly ${numberOfQuestions} multiple-choice questions.

Exam: ${examName}
Subject: ${subjectName}
Difficulty: ${difficulty}
Language: ${language}

Requirements:
- Generate exactly ${numberOfQuestions} questions.
- Every question must have exactly 4 options.
- Questions must be relevant to the selected exam and subject.
- Questions should be suitable for competitive exam preparation.
- Match the requested difficulty: ${difficulty}.
- Do not generate duplicate questions.
- correctAnswer must be the zero-based option index:
  0 = first option
  1 = second option
  2 = third option
  3 = fourth option
- marks should be 1.
- negativeMarks should be 0.25.
- Give a short explanation of the correct answer.
- The question, options and explanation must be completely in ${language}.
- Return ONLY valid JSON.
- Do not use markdown.
- Do not add any text before or after the JSON.

Return exactly this structure:

[
  {
    "questionText": "Question here",
    "options": [
      "Option 1",
      "Option 2",
      "Option 3",
      "Option 4"
    ],
    "correctAnswer": 0,
    "marks": 1,
    "negativeMarks": 0.25,
    "explanation": "Explanation here"
  }
]
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json"
      }
    });

    const text = response.text;

    if (!text) {
      throw new Error("Gemini returned an empty response");
    }

    let questions;

    try {
      questions = JSON.parse(text);
    } catch (parseError) {
      console.error("Gemini JSON Parse Error:", text);
      throw new Error("Gemini returned invalid JSON");
    }

    if (!Array.isArray(questions)) {
      throw new Error("Gemini response is not an array");
    }

    if (questions.length !== Number(numberOfQuestions)) {
      throw new Error(
        `Gemini generated ${questions.length} questions instead of ${numberOfQuestions}`
      );
    }

    questions.forEach((question, index) => {
      if (
        !question.questionText ||
        !Array.isArray(question.options) ||
        question.options.length !== 4 ||
        question.correctAnswer === undefined ||
        question.correctAnswer < 0 ||
        question.correctAnswer > 3
      ) {
        throw new Error(
          `Invalid question format at question ${index + 1}`
        );
      }
    });

    return questions;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    throw new Error(
      error.message || "Unable to generate questions using Gemini"
    );
  }
};

module.exports = {
  generateQuestions
};