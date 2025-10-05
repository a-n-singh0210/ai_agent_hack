// src/mockUpsell.js
const mockUpsellMessages = [
  "🚀 Upgrade to the Pro Plan and unlock 100GB storage + priority support!",
  "📊 Running out of project slots? Scale with Team Plan for unlimited projects.",
  "⚡ Get AI-powered insights & auto-tagging with our Premium Plan.",
  "🔒 Secure your work with advanced backup features in the Enterprise Plan.",
  "🤝 Collaborate seamlessly — Team Plan lets you add unlimited teammates.",
  "🌟 Unlock custom analytics dashboards with the Growth Plan.",
  "🧠 Try Smart AI Agent: automatic recommendations for your workflows.",
  "📩 Upgrade today & get free onboarding consultation for your team!"
];

export const getRandomUpsell = () => {
  const randomIndex = Math.floor(Math.random() * mockUpsellMessages.length);
  return mockUpsellMessages[randomIndex];
};
