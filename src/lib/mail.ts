export interface DmcaEmailPayload {
  id: string;
  name: string;
  email: string;
  bookUrl?: string | null;
  message: string;
}

export async function sendDmcaEmail(
  report: DmcaEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.REPORT_NOTIFY_EMAIL;
  const from = process.env.REPORT_FROM_EMAIL || "Параграф <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.info("[Paragraf mail] Resend is not configured, skipping email notification", {
      reportId: report.id,
    });
    return { sent: false, reason: "not_configured" };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: report.email,
        subject: `[Параграф Правовласникам] Звернення #${report.id.slice(0, 8)}`,
        text: [
          `Нове звернення правовласника (${report.id})`,
          `Ім'я / організація: ${report.name}`,
          `Email: ${report.email}`,
          `Посилання: ${report.bookUrl || "не вказано"}`,
          "",
          "Повідомлення:",
          report.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("[Paragraf mail] Resend error:", response.status, errText);
      return { sent: false, reason: `http_${response.status}` };
    }

    return { sent: true };
  } catch (error) {
    console.error("[Paragraf mail] Failed to send email:", error);
    return { sent: false, reason: "network_error" };
  }
}
