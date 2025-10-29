import { useState, useEffect } from "react";
import { classifyEmails } from "../utils/emailClassifier";

export function useEmailClassifier() {
  const [openAiKey, setOpenAiKey] = useState("");
  const [emails, setEmails] = useState([]);
  const [classified, setClassified] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load saved API key from localStorage
  useEffect(() => {
    const k = typeof window !== "undefined" && localStorage.getItem("openai_key");
    if (k) setOpenAiKey(k);
  }, []);

  const saveKey = () => {
    if (!openAiKey) return alert("Paste your Gemini API key first");
    localStorage.setItem("openai_key", openAiKey);
    alert("Saved API key to localStorage (for demo only).");
  };

  const fetchEmails = async () => {
    setLoading(true);
    setEmails([]);
    setClassified(null);
    try {
      const res = await fetch("/api/emails/fetch");
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error || "Failed to fetch");
      }
      const data = await res.json();
      setEmails(data.emails || []);
      // Save to localStorage as assignment requested
      localStorage.setItem("emails", JSON.stringify(data.emails || []));
      alert(`Fetched ${data.emails.length} emails. Now click "Classify Emails"`);
    } catch (err) {
      console.error(err);
      alert("Error fetching emails: " + String(err.message));
    } finally {
      setLoading(false);
    }
  };

  const classifyEmailsHandler = async () => {
    const key = localStorage.getItem("openai_key") || openAiKey;
    if (!key) {
      return alert("Please save your Gemini API key first using the input and 'Save Key' button.");
    }
    if (!emails.length) {
      return alert("Fetch emails first.");
    }

    setLoading(true);
    try {
      const result = await classifyEmails(emails, key);
      setClassified(result);
      // Store classified in localStorage
      localStorage.setItem("classified_emails", JSON.stringify(result));
      alert("Classification complete. Scroll to see categorized results.");
    } catch (err) {
      console.error(err);
      alert("Classification error: " + String(err.message));
    } finally {
      setLoading(false);
    }
  };

  const loadFromStorage = () => {
    const e = localStorage.getItem("classified_emails") || localStorage.getItem("emails");
    if (!e) return alert("No saved emails");
    const parsed = JSON.parse(e);
    setEmails(parsed);
    setClassified(parsed.filter((p) => p.category));
  };

  return {
    openAiKey,
    setOpenAiKey,
    emails,
    classified,
    loading,
    saveKey,
    fetchEmails,
    classifyEmails: classifyEmailsHandler,
    loadFromStorage,
  };
}