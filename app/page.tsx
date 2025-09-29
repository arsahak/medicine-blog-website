"use client";

import { useState } from "react";
import HealthDaysSection from "../component/home/HealthDaysSection";
import HeroSection from "../component/home/HeroSection";
import NewsSection from "../component/home/NewsSection";
import SearchResults from "../component/home/SearchResults";
import VideosSection from "../component/home/VideosSection";
import demoData from "../data/demo-data.json";

export default function Home() {
  const { medicines, news, jobs, healthDays, videos } = demoData;
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const handleSearchChange = (
    newSearchTerm: string,
    newSelectedFilter: string
  ) => {
    setSearchTerm(newSearchTerm);
    setSelectedFilter(newSelectedFilter);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        <HeroSection
          medicines={medicines}
          onSearchChange={handleSearchChange}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Search Results Section */}
          <SearchResults
            medicines={medicines}
            searchTerm={searchTerm}
            selectedFilter={selectedFilter}
          />

          {/* Videos Section */}
          <div className="mb-12">
            <VideosSection videos={videos} />
          </div>

          {/* News Section */}
          <div className="mb-12">
            <NewsSection news={news} />
          </div>

          {/* Health Days Section */}
          <div className="mb-12">
            <HealthDaysSection healthDays={healthDays} />
          </div>
        </div>
      </main>
    </div>
  );
}
