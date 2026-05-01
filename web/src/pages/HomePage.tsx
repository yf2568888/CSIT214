import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DestinationSection from "../features/home/DestinationSection";
import Hero, { type SearchQuery } from "../features/home/Hero";
import Navbar from "../features/home/Navbar";
import PromoSection from "../features/home/PromoSection";
import ScheduleSection from "../features/home/ScheduleSection";
import SiteFooter from "../features/home/SiteFooter";
import WhySection from "../features/home/WhySection";
import { s } from "../features/home/styles";
import { clearUser, loadUser } from "../types/auth";

export default function HomePage() {
  const navigate = useNavigate();
  const [user] = useState(() => loadUser()?.account ?? "Guest");
  const [searchSummary, setSearchSummary] = useState<string | null>(null);

  const handleSearch = (q: SearchQuery) => {
    if (q.from || q.to) {
      setSearchSummary(`Results for ${q.from || "Any"} → ${q.to || "Any"} · ${q.date}`);
    } else {
      setSearchSummary(null);
    }
    window.setTimeout(() => {
      document
        .getElementById("schedule-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSignOut = () => {
    clearUser();
    navigate("/");
  };

  return (
    <div style={s.page}>
      <Navbar user={user} onSignOut={handleSignOut} />
      <Hero onSearch={handleSearch} />
      <PromoSection />
      <DestinationSection />
      <ScheduleSection
        subTitle={searchSummary ?? "Live departure board — all times local"}
      />
      <WhySection />
      <SiteFooter />
    </div>
  );
}
