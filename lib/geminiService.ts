import { THERAPISTS } from "@/lib/constants";

export const getAIRecommendation = async (userPreference: string) => {
  // Simplified recommendation logic for now
  // In production, this would call the Gemini API

  const therapistData = THERAPISTS.map((t) => ({
    name: t.name,
    age: t.age,
    tags: t.tags,
    comment: t.comment,
  }));

  // Simple keyword matching for demo
  const keywords = userPreference.toLowerCase();
  let selectedTherapist = THERAPISTS[0];

  if (
    keywords.includes("新人") ||
    keywords.includes("若") ||
    keywords.includes("元気")
  ) {
    selectedTherapist = THERAPISTS.find((t) => t.isNew) || THERAPISTS[0];
  } else if (
    keywords.includes("お姉さん") ||
    keywords.includes("癒") ||
    keywords.includes("包容力")
  ) {
    selectedTherapist = THERAPISTS.find((t) => t.age >= 23) || THERAPISTS[3];
  }

  return {
    therapistName: selectedTherapist.name,
    reason: `${selectedTherapist.tags.join("、")}という特徴があり、あなたのご要望にぴったりです。`,
    message: `${selectedTherapist.comment}`,
  };
};
