import { AnalysisApp } from "@/components/analysis-app";
import { analyzeRestaurant } from "@/lib/domain/analyze";
import { fixturesByMarket } from "@/data/mock";

export default async function HomePage() {
  const initialAnalysis = await analyzeRestaurant({
    marketCode: "sg",
    restaurantName: fixturesByMarket.sg[0].input.restaurantName,
    city: fixturesByMarket.sg[0].input.city,
    sampleSlug: fixturesByMarket.sg[0].slug,
    mode: "mock"
  });

  const fixtures = {
    sg: fixturesByMarket.sg.map((fixture) => ({
      slug: fixture.slug,
      label: fixture.label,
      restaurantName: fixture.input.restaurantName,
      city: fixture.input.city
    })),
    jp: fixturesByMarket.jp.map((fixture) => ({
      slug: fixture.slug,
      label: fixture.label,
      restaurantName: fixture.input.restaurantName,
      city: fixture.input.city
    }))
  };

  return <AnalysisApp initialAnalysis={initialAnalysis} fixtures={fixtures} />;
}
