
// const { GoogleGenAI } = require("@google/genai");

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY
// });

// // ==========================================
// // GEMINI AUTO RETRY FUNCTION
// // ==========================================

// const sleep = (ms) =>
//   new Promise((resolve) => setTimeout(resolve, ms));

// const generateContentWithRetry = async (request) => {
//   const maxAttempts = 3;

//   for (let attempt = 1; attempt <= maxAttempts; attempt++) {
//     try {
//       return await ai.models.generateContent(request);

//     } catch (error) {
//       const status = error.status || error.code;
//       const message = error.message || "";

//       const is503 =
//         Number(status) === 503 ||
//         /503|UNAVAILABLE|high demand|overloaded/i.test(message);

//       if (!is503 || attempt === maxAttempts) {
//         throw error;
//       }

//       const delay = 1000 * Math.pow(2, attempt - 1);

//       console.log(
//         `Gemini 503 Error. Retrying ${attempt + 1}/${maxAttempts} after ${delay}ms`
//       );

//       await sleep(delay);
//     }
//   }
// };


// // ==========================================
// // LEARN TOPIC
// // ==========================================

// const generateTopicExplanation = async ({
//   topic,
//   language
// }) => {
//   const prompt = `
// You are an expert teacher for Indian government competitive exams.

// Teach the following topic clearly and simply.

// Topic: ${topic}
// Language: ${language}

// Your response must contain:

// 1. Topic Introduction
// 2. Easy Concept Explanation
// 3. Important Points
// 4. Examples
// 5. Fast Tricks / Shortcuts
// 6. Competitive Exam Tips
// 7. Common Mistakes
// 8. 2-3 Quick Revision Points

// Special instruction:
// - If the topic is Mathematics, Reasoning, Quantitative Aptitude or involves calculations,
//   provide useful shortcut tricks and formulas.
// - Give step-by-step examples.
// - Keep the explanation exam-oriented.
// - Use simple language.
// - Do not give irrelevant information.
// - Do not use markdown tables.
// - Do not mention that you are an AI.
// - Return ONLY valid JSON.

// Return exactly this structure:

// {
//   "topic": "${topic}",
//   "introduction": "Introduction here",
//   "concept": "Easy explanation here",
//   "importantPoints": [
//     "Point 1",
//     "Point 2",
//     "Point 3"
//   ],
//   "examples": [
//     {
//       "question": "Example question",
//       "solution": "Step-by-step solution"
//     }
//   ],
//   "shortcuts": [
//     "Shortcut or trick 1",
//     "Shortcut or trick 2"
//   ],
//   "examTips": [
//     "Exam tip 1",
//     "Exam tip 2"
//   ],
//   "commonMistakes": [
//     "Common mistake 1",
//     "Common mistake 2"
//   ],
//   "quickRevision": [
//     "Revision point 1",
//     "Revision point 2",
//     "Revision point 3"
//   ]
// }
// `;

//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-3.6-flash",
//       contents: prompt,
//       config: {
//         temperature: 0.5,
//         responseMimeType: "application/json"
//       }
//     });

//     const text = response.text;

//     if (!text) {
//       throw new Error("Gemini returned an empty response");
//     }

//     let result;

//     try {
//       result = JSON.parse(text);
//     } catch (error) {
//       console.error("Learn Topic JSON Error:", text);

//       throw new Error(
//         "Gemini returned invalid topic explanation"
//       );
//     }

//     if (!result.topic || !result.concept) {
//       throw new Error(
//         "Invalid topic explanation format"
//       );
//     }

//     return result;

//   } catch (error) {
//     console.error(
//       "Smart Study Learn Error:",
//       error
//     );

//     throw new Error(
//       error.message ||
//       "Unable to generate topic explanation"
//     );
//   }
// };


// // ==========================================
// // TOPIC TEST
// // ==========================================

// const generateTopicTestQuestions = async ({
//   topic,
//   numberOfQuestions,
//   difficulty,
//   language
// }) => {

//   const prompt = `
// You are an expert question paper generator for Indian government competitive exams.

// Generate exactly ${numberOfQuestions} multiple-choice questions ONLY from this topic:

// Topic: ${topic}

// Difficulty: ${difficulty}
// Language: ${language}

// Requirements:

// - Generate exactly ${numberOfQuestions} questions.
// - Every question must have exactly 4 options.
// - Every question must be directly related to "${topic}".
// - Questions must be suitable for competitive exam preparation.
// - Match the requested difficulty.
// - Do not generate duplicate questions.
// - Only one option must be correct.
// - correctAnswer must be a zero-based index:
//   0 = first option
//   1 = second option
//   2 = third option
//   3 = fourth option
// - marks must be 1.
// - negativeMarks must be 0.25.
// - Give a short explanation for every answer.
// - Question, options and explanation must be completely in ${language}.
// - Do not add A, B, C or D before options.
// - Return ONLY valid JSON.
// - Do not use markdown.
// - Do not add any text before or after JSON.

// Return exactly this structure:

// [
//   {
//     "questionText": "Question here",
//     "options": [
//       "Option 1",
//       "Option 2",
//       "Option 3",
//       "Option 4"
//     ],
//     "correctAnswer": 0,
//     "marks": 1,
//     "negativeMarks": 0.25,
//     "explanation": "Explanation here"
//   }
// ]
// `;

//   try {

//     const response = await ai.models.generateContent({
//       model: "gemini-3.6-flash",
//       contents: prompt,
//       config: {
//         temperature: 0.7,
//         responseMimeType: "application/json"
//       }
//     });

//     const text = response.text;

//     if (!text) {
//       throw new Error(
//         "Gemini returned an empty response"
//       );
//     }

//     let questions;

//     try {
//       questions = JSON.parse(text);
//     } catch (error) {

//       console.error(
//         "Topic Test JSON Error:",
//         text
//       );

//       throw new Error(
//         "Gemini returned invalid test JSON"
//       );
//     }

//     if (!Array.isArray(questions)) {
//       throw new Error(
//         "Gemini topic test response is not an array"
//       );
//     }

//     if (
//       questions.length !==
//       Number(numberOfQuestions)
//     ) {
//       throw new Error(
//         `Gemini generated ${questions.length} questions instead of ${numberOfQuestions}`
//       );
//     }

//     questions.forEach(
//       (question, index) => {

//         if (
//           !question.questionText ||
//           !Array.isArray(
//             question.options
//           ) ||
//           question.options.length !== 4 ||
//           !Number.isInteger(
//             Number(question.correctAnswer)
//           ) ||
//           Number(question.correctAnswer) < 0 ||
//           Number(question.correctAnswer) > 3
//         ) {

//           throw new Error(
//             `Invalid topic question format at question ${index + 1}`
//           );
//         }

//       }
//     );

//     return questions;

//   } catch (error) {

//     console.error(
//       "Smart Study Topic Test Error:",
//       error
//     );

//     throw new Error(
//       error.message ||
//       "Unable to generate topic test"
//     );
//   }
// };


// module.exports = {
//   generateTopicExplanation,
//   generateTopicTestQuestions
// };





const { GoogleGenAI } = require("@google/genai");

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing in .env file");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// ==========================================
// SLEEP FUNCTION
// ==========================================

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// ==========================================
// GEMINI AUTO RETRY FUNCTION
// ==========================================

const generateContentWithRetry = async (request) => {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.models.generateContent(request);

    } catch (error) {
      const status = Number(error.status || error.code);

      const message = error.message || "";

      const shouldRetry =
        status === 503 ||
        status === 429 ||
        /503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|overloaded|rate limit/i.test(message);

      if (!shouldRetry || attempt === maxAttempts) {
        throw error;
      }

      const delay = 1000 * Math.pow(2, attempt - 1);

      console.log(
        `Gemini error ${status || ""}. Retrying ${attempt + 1}/${maxAttempts} after ${delay}ms`
      );

      await sleep(delay);
    }
  }

  throw new Error("Gemini request failed after retries");
};

// ==========================================
// JSON PARSER
// ==========================================

const parseGeminiJSON = (text, errorMessage) => {
  if (!text || typeof text !== "string") {
    throw new Error("Gemini returned an empty response");
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error("Invalid Gemini JSON:", text);
    throw new Error(errorMessage);
  }
};

// ==========================================
// LEARN TOPIC
// ==========================================

const generateTopicExplanation = async ({
  topic,
  language
}) => {
  const prompt = `
You are an expert teacher for Indian government competitive exams.

Teach the following topic clearly and simply.

Topic: ${topic}
Language: ${language}

Your response must contain:

1. Topic Introduction
2. Easy Concept Explanation
3. Important Points
4. Examples
5. Fast Tricks / Shortcuts
6. Competitive Exam Tips
7. Common Mistakes
8. 2-3 Quick Revision Points

Special instruction:
- If the topic is Mathematics, Reasoning, Quantitative Aptitude or involves calculations,
  provide useful shortcut tricks and formulas.
- Give step-by-step examples.
- Keep the explanation exam-oriented.
- Use simple language.
- Do not give irrelevant information.
- Do not use markdown tables.
- Do not mention that you are an AI.
- Return ONLY valid JSON.

Return exactly this structure:

{
  "topic": "${topic}",
  "introduction": "Introduction here",
  "concept": "Easy explanation here",
  "importantPoints": [
    "Point 1",
    "Point 2",
    "Point 3"
  ],
  "examples": [
    {
      "question": "Example question",
      "solution": "Step-by-step solution"
    }
  ],
  "shortcuts": [
    "Shortcut or trick 1",
    "Shortcut or trick 2"
  ],
  "examTips": [
    "Exam tip 1",
    "Exam tip 2"
  ],
  "commonMistakes": [
    "Common mistake 1",
    "Common mistake 2"
  ],
  "quickRevision": [
    "Revision point 1",
    "Revision point 2",
    "Revision point 3"
  ]
}
`;

  try {
    const response = await generateContentWithRetry({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        temperature: 0.5,
        responseMimeType: "application/json"
      }
    });

    const result = parseGeminiJSON(
      response.text,
      "Gemini returned invalid topic explanation"
    );

    if (
      !result ||
      typeof result !== "object" ||
      !result.topic ||
      !result.introduction ||
      !result.concept ||
      !Array.isArray(result.importantPoints) ||
      !Array.isArray(result.examples) ||
      !Array.isArray(result.shortcuts) ||
      !Array.isArray(result.examTips) ||
      !Array.isArray(result.commonMistakes) ||
      !Array.isArray(result.quickRevision)
    ) {
      throw new Error("Invalid topic explanation format");
    }

    return result;

  } catch (error) {
    console.error("Smart Study Learn Error:", error);

    throw new Error(
      error.message || "Unable to generate topic explanation"
    );
  }
};

// ==========================================
// TOPIC TEST
// ==========================================

const generateTopicTestQuestions = async ({
  topic,
  numberOfQuestions,
  difficulty,
  language
}) => {

  const totalQuestions = Number(numberOfQuestions);

  if (
    !Number.isInteger(totalQuestions) ||
    totalQuestions < 1 ||
    totalQuestions > 50
  ) {
    throw new Error("Number of questions must be between 1 and 50");
  }

  const prompt = `
You are an expert question paper generator for Indian government competitive exams.

Generate exactly ${totalQuestions} multiple-choice questions ONLY from this topic:

Topic: ${topic}

Difficulty: ${difficulty}
Language: ${language}

Requirements:

- Generate exactly ${totalQuestions} questions.
- Every question must have exactly 4 options.
- Every question must be directly related to "${topic}".
- Questions must be suitable for competitive exam preparation.
- Match the requested difficulty.
- Do not generate duplicate questions.
- Only one option must be correct.
- correctAnswer must be a zero-based index:
  0 = first option
  1 = second option
  2 = third option
  3 = fourth option
- marks must be 1.
- negativeMarks must be 0.25.
- Give a short explanation for every answer.
- Question, options and explanation must be completely in ${language}.
- Do not add A, B, C or D before options.
- Return ONLY valid JSON.
- Do not use markdown.
- Do not add any text before or after JSON.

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
    const response = await generateContentWithRetry({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json"
      }
    });

    const questions = parseGeminiJSON(
      response.text,
      "Gemini returned invalid test JSON"
    );

    if (!Array.isArray(questions)) {
      throw new Error(
        "Gemini topic test response is not an array"
      );
    }

    if (questions.length !== totalQuestions) {
      throw new Error(
        `Gemini generated ${questions.length} questions instead of ${totalQuestions}`
      );
    }

    questions.forEach((question, index) => {

      if (
        !question ||
        typeof question.questionText !== "string" ||
        !question.questionText.trim() ||
        !Array.isArray(question.options) ||
        question.options.length !== 4 ||
        !question.options.every(
          (option) => typeof option === "string" && option.trim()
        ) ||
        !Number.isInteger(question.correctAnswer) ||
        question.correctAnswer < 0 ||
        question.correctAnswer > 3 ||
        typeof question.explanation !== "string" ||
        !question.explanation.trim()
      ) {
        throw new Error(
          `Invalid topic question format at question ${index + 1}`
        );
      }

      // Keep marks consistent
      question.marks = 1;
      question.negativeMarks = 0.25;
    });

    return questions;

  } catch (error) {
    console.error("Smart Study Topic Test Error:", error);

    throw new Error(
      error.message || "Unable to generate topic test"
    );
  }
};

// ==========================================
// EXPORT FUNCTIONS
// ==========================================

module.exports = {
  generateTopicExplanation,
  generateTopicTestQuestions
};
