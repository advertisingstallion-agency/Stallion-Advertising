import Hero from "../components/MainSection/Hero";
import Members from "../components/MainSection/Members";
import OurMissions from "../components/MainSection/OurMissions";
import Reviews from "../components/MainSection/Reviews";
import WeCanHelp from "../components/MainSection/WeCanHelp";
import Seo from "../components/Seo";

function Home({ animate }) {
  return (
    <div className="h-full w-full flex flex-col">
      <Seo
        title="Lead Generation & Web Development Agency"
        description="Stallion Advertising helps businesses grow with lead generation and custom web & mobile development."
        keywords={[
          "Stallion Advertising",
          "lead generation",
          "web development",
          "mobile development",
          "digital agency Morocco",
        ]}
        path="/"
      />
      <Hero animate={animate} />
      <OurMissions />
      <Members />
      <WeCanHelp />
      <Reviews />
    </div>
  );
}

export default Home;
