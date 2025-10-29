import { google } from "googleapis";
import { getToken } from "next-auth/jwt";

export default async function handler(req, res) {
  const secret = process.env.NEXTAUTH_SECRET;
  const token = await getToken({ req, secret });

  // Protect route
  if (!token?.accessToken) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    // Create OAuth2 client with your credentials
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    );

    //  Clone access token to make it mutable
    const creds = JSON.parse(JSON.stringify({ access_token: token.accessToken }));
    oauth2Client.setCredentials(creds);

    //  Initialize Gmail client with auth
    const gmail = google.gmail({ version: "v1", auth: oauth2Client });

    //  Fetch email list
    const listResp = await gmail.users.messages.list({
      userId: "me",
      maxResults: 15,
    });

    const messages = listResp.data.messages || [];

    // Fetch each message details
    const emails = await Promise.all(
      messages.map(async (m) => {
        const detail = await gmail.users.messages.get({
          userId: "me",
          id: m.id,
          format: "full",
        });

        const headers = detail.data.payload.headers || [];
        const getHeader = (name) =>
          headers.find((h) => h.name.toLowerCase() === name.toLowerCase())?.value || "";

        const snippet = detail.data.snippet || "";

        // Try decoding email body (optional)
        let bodyText = "";
        const payload = detail.data.payload;
        if (payload) {
          const findText = (p) => {
            if (!p) return null;
            if (p.mimeType === "text/plain" && p.body?.data) return p.body.data;
            if (p.parts && p.parts.length) {
              for (const part of p.parts) {
                const t = findText(part);
                if (t) return t;
              }
            }
            return null;
          };
          const found = findText(payload);
          if (found) {
            const buff = Buffer.from(found, "base64");
            bodyText = buff.toString("utf-8");
          }
        }

        return {
          id: m.id,
          subject: getHeader("Subject"),
          from: getHeader("From"),
          date: getHeader("Date"),
          snippet,
          bodyText,
        };
      })
    );

    return res.status(200).json({ emails });
  } catch (err) {
    console.error("Gmail fetch error:", err);
    return res.status(500).json({
      error: "Failed to fetch emails",
      details: String(err),
    });
  }
}
