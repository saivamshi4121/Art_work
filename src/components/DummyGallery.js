import React from "react";

const dummyArtworks = [
  {
    title: "Abstract Colors",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  },
  {
    title: "Modern Sculpture",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b",
  },
  {
    title: "Classic Painting",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
  },
  {
    title: "Street Art",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
  },
  {
    title: "Gallery Wall",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  },
];

export default function DummyGallery() {
  return (
    <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center", marginTop: "120px" }}>
      {dummyArtworks.map((art, idx) => (
        <div key={idx} style={{ width: 220, textAlign: "center" }}>
          <img
            src={art.image}
            alt={art.title}
            style={{
              width: "100%",
              height: 180,
              objectFit: "cover",
              borderRadius: 16,
              boxShadow: "0 4px 16px rgba(0,0,0,0.10)"
            }}
          />
          <div style={{ marginTop: 8, fontWeight: 500 }}>{art.title}</div>
        </div>
      ))}
    </div>
  );
} 