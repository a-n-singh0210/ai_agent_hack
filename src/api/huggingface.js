import axios from "axios";

export const fetchUpsellMessage = async (prompt) => {
  try {
    // Use our backend API endpoint
    const response = await axios.post(
      "/api/generate-upsell",
      { prompt },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data.message || "⚡ Default upsell message!";
  } catch (err) {
    console.error("API Error:", err);
    return "🚀 Upgrade now to unlock more features!";
  }
};