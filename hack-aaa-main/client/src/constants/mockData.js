import React from "react";
import { Trophy, Crown, Star } from "lucide-react";

export const hackathonData = {
  title: "AAA HACKFEST 2026",
  tagline: "Build Real-World Solutions through Innovation and Teamwork",
  eventDate: "2026-09-26T09:00:00", // Countdown kaga
  location: "AAA College Campus",
  stats: { submissions: "207", days: "7", teams: "66", winners: "3" }
};

// ─── TOP 3 TEAMS ───────────────────────────────────────────────────────────────
export const eliteSquadsData = {
  topSquads: [
    {
      name: "TechTitan",
      pts: "54,292",
      iconKey: "trophy",
      featured: false,
      rank: 2,
    },
    {
      name: "Zenin",
      pts: "46,251",
      iconKey: "crown",
      featured: true,
      rank: 1,
    },
    {
      name: "Decipticonz",
      pts: "45,791",
      iconKey: "star",
      featured: false,
      rank: 3,
    },
  ],
};

// ─── TOP 5 INDIVIDUALS ─────────────────────────────────────────────────────────
export const topIndividuals = [
  {
    rank: 1,
    name: "Logesh Raja S",
    score: 29271,
    solved: 205,
    featured: true,
  },
  {
    rank: 2,
    name: "Sabarish J",
    score: 28073,
    solved: 211,
    featured: false,
  },
  {
    rank: 3,
    name: "Yuvaraj",
    score: 26219,
    solved: 219,
    featured: false,
  },
  {
    rank: 4,
    name: "Aathibarathan M",
    score: 23300,
    solved: 197,
    featured: false,
  },
  {
    rank: 5,
    name: "Selva Harish M",
    score: 22951,
    solved: 179,
    featured: false,
  },
];