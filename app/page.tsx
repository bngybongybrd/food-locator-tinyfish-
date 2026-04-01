import { AnalysisApp } from "@/components/analysis-app";
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialRecommendations = {
    query: {
      marketCode: "sg",
      city: "Singapore",
      mode: "live" as const
    },
    market: {
      code: "sg",
      label: "Singapore"
    },
    generatedAt: new Date().toISOString(),
    summary: "Search for a dish or pan the map to load live restaurant candidates.",
    recommendedFor: ["live search"],
    recommendations: []
  };

  return <AnalysisApp initialRecommendations={initialRecommendations} />;
}
