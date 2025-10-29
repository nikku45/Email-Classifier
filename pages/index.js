// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { signIn, signOut, useSession } from "next-auth/react";
// import { useEffect, useState } from "react";

// export default function Home() {
//   const { data: session } = useSession();
//   const [openAiKey, setOpenAiKey] = useState("");
//   const [emails, setEmails] = useState([]);
//   const [classified, setClassified] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // load saved openai key from localStorage if any
//   useEffect(() => {
//     const k = typeof window !== "undefined" && localStorage.getItem("openai_key");
//     if (k) setOpenAiKey(k);
//   }, []);

//   const saveKey = () => {
//     if (!openAiKey) return alert("Paste your OpenAI key first");
//     localStorage.setItem("openai_key", openAiKey);
//     alert("Saved OpenAI key to localStorage (for demo only).");
//   };

//   const fetchEmails = async () => {
//     setLoading(true);
//     setEmails([]);
//     setClassified(null);
//     try {
//       const res = await fetch("/api/emails/fetch");
//       if (!res.ok) {
//         const err = await res.json().catch(() => ({}));
//         throw new Error(err?.error || "Failed to fetch");
//       }
//       const data = await res.json();
//       setEmails(data.emails || []);
//       // also save to localStorage as assignment requested
//       localStorage.setItem("emails", JSON.stringify(data.emails || []));
//       alert(`Fetched ${data.emails.length} emails. Now click "Classify Emails"`);
//     } catch (err) {
//       console.error(err);
//       alert("Error fetching emails: " + String(err.message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   // classify all emails using user's gemini api key stored in localStorage or typed in
//   const classifyEmails = async () => {
//     const key = localStorage.getItem("openai_key") || openAiKey;
//     if (!key) return alert("Please save your OpenAI key first using the input and 'Save Key' button.");
//     if (!emails.length) return alert("Fetch emails first.");
//     setLoading(true);

  
// const genAI = new GoogleGenerativeAI(key);
// const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

//  const classifyOne = async (email) => {
//   const prompt = `
// You are an email classifier. Given the email subject and snippet/body, return EXACTLY one of these categories (only the word): Important, Promotions, Social, Marketing, Spam, General.

// Email subject:
// ${email.subject || "(no subject)"}

// Email snippet/body:
// ${email.snippet || email.bodyText || "(no content)"}

// Return only one word from the allowed categories.
// `;

//   try {
//     const result = await model.generateContent(prompt);
//     const text = result.response.text().trim();

//     // normalize one of allowed categories
//     const allowed = ["Important", "Promotions", "Social", "Marketing", "Spam", "General"];
//     const normalized =
//       allowed.find((c) => text.toLowerCase().includes(c.toLowerCase())) || "General";

//     return { ...email, category: normalized };
//   } catch (err) {
//     console.error("Gemini classification error:", err);
//     return { ...email, category: "General" };
//   }
// };

// //classify all emails using user's Openai api key stored in localStorage or typed in

// // const classifyOne = async (email) => {
// //   const prompt = `
// // You are an email classifier. Given the email subject and snippet/body, return EXACTLY one of these categories (only the word): 
// // Important, Promotions, Social, Marketing, Spam, General.

// // Email subject:
// // ${email.subject || "(no subject)"}

// // Email snippet/body:
// // ${email.snippet || email.bodyText || "(no content)"}

// // Return only one word from the allowed categories.
// // `;

// //   // call OpenAI chat completions
// //   const resp = await fetch("https://api.openai.com/v1/chat/completions", {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Authorization: `Bearer ${key}`,
// //     },
// //     body: JSON.stringify({
// //       model: "gpt-4o-mini", // use available model; change if needed
// //       messages: [{ role: "user", content: prompt }],
// //       max_tokens: 20,
// //       temperature: 0,
// //     }),
// //   });

// //   if (!resp.ok) {
// //     const te = await resp.text();
// //     throw new Error("OpenAI error: " + te);
// //   }

// //   const j = await resp.json();
// //   const choice = j.choices?.[0]?.message?.content?.trim() || "General";

// //   // normalize one of allowed values
// //   const normalized =
// //     ["Important", "Promotions", "Social", "Marketing", "Spam", "General"].find((c) =>
// //       choice.toLowerCase().includes(c.toLowerCase())
// //     ) || "General";

// //   return { ...email, category: normalized };
// // };


//     try {
//       // classify in sequence (safer for rate-limits) — for speed you can parallelize with Promise.all
//       const result = [];
//       for (const e of emails) {
//         const ce = await classifyOne(e);
//         result.push(ce);
//       }
//       setClassified(result);
//       // store classified in localStorage
//       localStorage.setItem("classified_emails", JSON.stringify(result));
//       alert("Classification complete. Scroll to see categorized results.");
//     } catch (err) {
//       console.error(err);
//       alert("Classification error: " + String(err.message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const grouped = (classified || []).reduce((acc, e) => {
//     acc[e.category] = acc[e.category] || [];
//     acc[e.category].push(e);
//     return acc;
//   }, {});

//   return (
//     <div className="min-h-screen p-6">
//       <div className="max-w-3xl mx-auto bg-white shadow p-6 rounded">
//         <header className="flex items-center justify-between mb-4">
//           <h1 className="text-2xl font-bold ">MagicSlides — Email Classifier (Intern Assignment)</h1>
//           <div>
//             {session ? (
//               <div className="flex items-center space-x-3">
//                 <div className="text-sm">Signed in as {session.user?.email}</div>
//                 <button
//                   onClick={() => signOut()}
//                   className="px-3 py-1 bg-red-500 text-white rounded text-sm"
//                 >
//                   Sign out
//                 </button>
//               </div>
//             ) : (
//               <button
//                 onClick={() => signIn("google")}
//                 className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
//               >
//                 Sign in with Google
//               </button>
//             )}
//           </div>
//         </header>

//         <section className="mb-6">
//           <label className="block text-sm mb-2">OpenAI API Key (for demo only)</label>
//           <div className="flex gap-2">
//             <input
//               value={openAiKey}
//               onChange={(e) => setOpenAiKey(e.target.value)}
//               placeholder="sk-..."
//               className="flex-1 border p-2 rounded"
//             />
//             <button onClick={saveKey} className="px-3 py-2 bg-green-600 text-white rounded">Save Key</button>
//           </div>
//           <div className="text-xs text-gray-500 mt-1">Key is saved to localStorage — this is expected for the assignment.</div>
//         </section>

//         <section className="mb-6 flex gap-3">
//           <button
//             onClick={fetchEmails}
//             disabled={!session || loading}
//             className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-60"
//           >
//             Fetch Last 15 Emails
//           </button>
//           <button
//             onClick={classifyEmails}
//             disabled={!session || loading}
//             className="px-4 py-2 bg-yellow-600 text-black rounded disabled:opacity-60"
//           >
//             Classify Emails (OpenAI)
//           </button>
//           <button
//             onClick={() => {
//               const e = localStorage.getItem("classified_emails") || localStorage.getItem("emails");
//               if (!e) return alert("No saved emails");
//               const parsed = JSON.parse(e);
//               setEmails(parsed);
//               setClassified(parsed.filter((p) => p.category));
//             }}
//             className="px-3 py-2 bg-gray-200 rounded"
//           >
//             Load from localStorage
//           </button>
//         </section>

//         <section>
//           {loading && <div className="mb-4">Processing... (may take a few seconds)</div>}

//           {!classified && emails.length === 0 && <div className="text-sm text-gray-600">No emails loaded yet.</div>}

//           {classified ? (
//             <div>
//               <h2 className="text-lg font-medium mb-2">Categorized Emails</h2>
//               <div className="grid grid-cols-2 gap-4">
//                 {["Important","Promotions","Social","Marketing","Spam","General"].map((cat) => (
//                   <div key={cat} className="p-3 border rounded bg-gray-50">
//                     <h3 className="font-semibold">{cat} ({(grouped[cat]||[]).length})</h3>
//                     <ul className="mt-2">
//                       {(grouped[cat]||[]).map((e) => (
//                         <li key={e.id} className="py-2 border-b last:border-b-0">
//                           <div className="text-sm font-medium">{e.subject || "(no subject)"}</div>
//                           <div className="text-xs text-gray-600">{e.from}</div>
//                           <div className="text-xs text-gray-500">{e.snippet}</div>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ) : (
//             emails.length > 0 && (
//               <div>
//                 <h2 className="text-lg font-medium mb-2">Fetched Emails (not yet classified)</h2>
//                 <ul>
//                   {emails.map((e) => (
//                     <li key={e.id} className="mb-2 p-2 border rounded bg-white">
//                       <div className="text-sm font-medium">{e.subject || "(no subject)"}</div>
//                       <div className="text-xs text-gray-600">{e.from}</div>
//                       <div className="text-xs text-gray-500">{e.snippet}</div>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )
//           )}
//         </section>

//       </div>
//     </div>
//   );
// }


import { useSession } from "next-auth/react";
import Header from "../components/Header";
import ApiKeyInput from "../components/ApiKeyInput";
import ActionButtons from "../components/ActionButtons";
import LoadingSpinner from "../components/LoadingSpinner";
import EmailList from "../components/EmailList";
import CategorizedEmails from "../components/CategorizedEmails";
import { useEmailClassifier } from "../hooks/useEmailClassifier";

export default function Home() {
  const { data: session } = useSession();
  const {
    openAiKey,
    setOpenAiKey,
    emails,
    classified,
    loading,
    saveKey,
    fetchEmails,
    classifyEmails,
    loadFromStorage,
  } = useEmailClassifier();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Header session={session} />

        <ApiKeyInput
          openAiKey={openAiKey}
          setOpenAiKey={setOpenAiKey}
          onSave={saveKey}
        />

        <ActionButtons
          session={session}
          loading={loading}
          onFetchEmails={fetchEmails}
          onClassifyEmails={classifyEmails}
          onLoadFromStorage={loadFromStorage}
        />

        {loading && <LoadingSpinner message="Processing your emails..." />}

        {!loading && (
          <>
            {classified ? (
              <CategorizedEmails classified={classified} />
            ) : (
              <EmailList emails={emails} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
