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
  const [searchQuery, setSearchQuery] = useState<SearchQuery | null>(null);

  const handleSearch = (q: SearchQuery) => {
    const hasFilter = Boolean(q.from.trim() || q.to.trim());
    setSearchQuery(hasFilter ? q : null);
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

  const subTitle = searchQuery
    ? `Results for ${searchQuery.from || "Any"} → ${searchQuery.to || "Any"} · ${searchQuery.date}`
    : "Live departure board — all times local";

  return (
    <div style={s.page}>
      <Navbar user={user} onSignOut={handleSignOut} />
      <Hero onSearch={handleSearch} />
      <PromoSection />
      <DestinationSection />
      <ScheduleSection subTitle={subTitle} searchQuery={searchQuery} />
      <WhySection />
      <SiteFooter />
    </div>
  );
}
