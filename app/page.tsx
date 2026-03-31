"use client";

import { useState } from "react";

const ACCENT = "hsl(270, 70%, 60%)";

export default function PetBoardingPage() {
  const [petType, setPetType] = useState("");
  const [petDetails, setPetDetails] = useState("");
  const [travelDates, setTravelDates] = useState("");
  const [travelDestination, setTravelDestination] = useState("");
  const [specialNeeds, setSpecialNeeds] = useState("");
  const [carePreferences, setCarePreferences] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petType, petDetails, travelDates, travelDestination, specialNeeds, carePreferences }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Pet Boarding Matcher
          </h1>
          <p className="text-gray-400">
            Get boarding/foster matching criteria and a safety checklist for your pet.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Your Pet &amp; Travel Plans
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Pet Type & Breed</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition"
                  placeholder="e.g., Dog (Golden Retriever), Cat, Rabbit..."
                  value={petType}
                  onChange={(e) => setPetType(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Travel Dates</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition"
                  placeholder="e.g., June 10-20, 2 weeks..."
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Pet Details</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition resize-none"
                rows={3}
                placeholder="e.g., 4-year-old neutered male, good with kids and other dogs, afraid of thunderstorms..."
                value={petDetails}
                onChange={(e) => setPetDetails(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Destination</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition"
                placeholder="e.g., International (Japan), Domestic (Colorado), Day trip..."
                value={travelDestination}
                onChange={(e) => setTravelDestination(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Special Needs / Medical Conditions</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition resize-none"
                rows={2}
                placeholder="e.g., Daily medication, insulin injections, mobility issues, seizure history..."
                value={specialNeeds}
                onChange={(e) => setSpecialNeeds(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Care Preferences</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition resize-none"
                rows={2}
                placeholder="e.g., Boarding facility vs. in-home pet sitter, need daily updates, prefer quiet environment..."
                value={carePreferences}
                onChange={(e) => setCarePreferences(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Generating Checklist..." : "Generate Boarding Checklist"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Boarding &amp; Safety Checklist
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
