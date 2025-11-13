import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Stats() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // ubah port sesuai JSON Server kamu (5000 / 5001)
    axios.get("http://localhost:5000/profile").then((res) => setProfile(res.data));
  }, []);

  if (!profile)
    return <p className="text-center py-12 text-gray-700">Loading...</p>;

  return (
    <section className="bg-white text-black py-10 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 px-4">
        {/* Foto profil */}
        <div className="flex-shrink-0 relative">
          <img
            src="/venaaa.png.png" // pastikan file ini ada di folder 'public'
            alt={profile.name}
            className="max-w-xs h-auto shadow-lg rounded-lg"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskSize: "100% 100%",
            }}
          />
        </div>

        {/* Deskripsi profil */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-2 text-gray-900">
            {profile.name}
          </h2>
          <h3 className="text-xl text-pink-500 mb-4">{profile.desc}</h3>
          <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
        </div>
      </div>
    </section>
  );
}
