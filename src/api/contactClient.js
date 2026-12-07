export async function sendContactMessage(data) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const responseText = await response.text();
  let result;

  try {
    result = responseText ? JSON.parse(responseText) : null;
  } catch {
    result = null;
  }

  if (!response.ok) {
    throw new Error(
      result?.message ||
        `Contact service returned HTTP ${response.status}. Check that the API is deployed and available.`,
    );
  }

  if (!result || typeof result !== "object") {
    throw new Error(
      "The contact API returned no JSON response. Static hosting cannot run this API; deploy the site and API function on a serverless host.",
    );
  }

  if (!result.success) {
    throw new Error(result.message || "Message could not be sent.");
  }

  return result;
}