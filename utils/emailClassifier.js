import { GoogleGenerativeAI } from "@google/generative-ai";

export async function classifyEmail(email, apiKey) {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
You are an email classifier. Given the email subject and snippet/body, return EXACTLY one of these categories (only the word): Important, Promotions, Social, Marketing, Spam, General.

Email subject:
${email.subject || "(no subject)"}

Email snippet/body:
${email.snippet || email.bodyText || "(no content)"}

Return only one word from the allowed categories.
`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Normalize one of allowed categories
    const allowed = ["Important", "Promotions", "Social", "Marketing", "Spam", "General"];
    const normalized =
      allowed.find((c) => text.toLowerCase().includes(c.toLowerCase())) || "General";

    return { ...email, category: normalized };
  } catch (err) {
    console.error("Gemini classification error:", err);
    return { ...email, category: "General" };
  }
}

export async function classifyEmails(emails, apiKey) {
  const result = [];
  for (const email of emails) {
    const classifiedEmail = await classifyEmail(email, apiKey);
    result.push(classifiedEmail);
  }
  return result;
}



// const classifyOne = async (email,apikey) => {
//   const prompt = `
// You are an email classifier. Given the email subject and snippet/body, return EXACTLY one of these categories (only the word): 
// Important, Promotions, Social, Marketing, Spam, General.

// Email subject:
// ${email.subject || "(no subject)"}

// Email snippet/body:
// ${email.snippet || email.bodyText || "(no content)"}

// Return only one word from the allowed categories.
// `;

//   // call OpenAI chat completions
//   const resp = await fetch("https://api.openai.com/v1/chat/completions", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${apikey}`,
//     },
//     body: JSON.stringify({
//       model: "gpt-4o-mini", // use available model; change if needed
//       messages: [{ role: "user", content: prompt }],
//       max_tokens: 20,
//       temperature: 0,
//     }),
//   });

//   if (!resp.ok) {
//     const te = await resp.text();
//     throw new Error("OpenAI error: " + te);
//   }

//   const j = await resp.json();
//   const choice = j.choices?.[0]?.message?.content?.trim() || "General";

//   // normalize one of allowed values
//   const normalized =
//     ["Important", "Promotions", "Social", "Marketing", "Spam", "General"].find((c) =>
//       choice.toLowerCase().includes(c.toLowerCase())
//     ) || "General";

//   return { ...email, category: normalized };
// };
