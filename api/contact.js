
import { Resend } from "resend";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed",
    });
  }

  try {
    if (!process.env.RESEND_API_KEY) {
      return res.status(500).json({
        message: "Email service is not configured.",
      });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, message } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        message: "Please fill in all fields.",
      });
    }

    const { error } = await resend.emails.send({
      from: "Website Contact <onboarding@resend.dev>",
      to: ["athulvcpalazhi@gmail.com"],
      replyTo: email.trim(),
      subject: `New contact message from ${name.trim()}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (error) {
      return res.status(500).json({
        message: "Email could not be sent.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!",
    });
  } catch {
    return res.status(500).json({
      message: "Something went wrong.",
    });
  }
}
