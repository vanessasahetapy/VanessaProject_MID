import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Hero() {
  const [profile, setProfile] = useState(null);
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/profile").then((res) => setProfile(res.data));
    axios.get("http://localhost:5000/achievements").then((res) => setAchievements(res.data));
  }, []);

  if (!profile) return null;

  return (
    <section
      id="home"
      className="flex flex-col md:flex-row items-center justify-center text-center md:text-left px-10 py-16 min-h-[80vh] bg-white"
    >
      <div className="flex-1">
        <h2 className="text-pink-400 text-lg font-semibold uppercase mb-2">{profile.title}</h2>
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Hi, I’m <span className="text-pink-400">{profile.name}</span>
        </h1>
        <p className="text-gray-700 text-lg mb-6">{profile.bio}</p>

        {/* Achievements */}
        <ul className="text-gray-700 list-disc list-inside mb-6">
          {achievements.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>

        <a href="#contact">
          <button className="bg-pink-500 px-6 py-3 rounded-full font-semibold hover:bg-pink-600 transition">
            Get In Touch
          </button>
        </a>
      </div>

      <div className="flex-1 flex justify-center">
        <img
          src={profile.image}
          alt="Profile"
          className="w-80 h-80 object-cover rounded-full border-4 border-pink-400 shadow-xl mt-8 md:mt-0"
        />
      </div>
    </section>
  );
}
