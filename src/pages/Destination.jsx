import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import travelData from "../data/travelData";

export default function Destination() {
  const { city, id } = useParams();
  const navigate = useNavigate();
  
  // Ambil data asli dari file travelData.js
  const place = travelData[city]?.find((d) => d.id === id);

  // Default state menggunakan data dari travelData.js
  const [desc, setDesc] = useState(place?.desc || "");
  const [image, setImage] = useState(place?.image || "");

  useEffect(() => {
    if (!place) return;

    // Gunakan nama lengkap destinasi untuk pencarian yang lebih akurat
    // Contoh: "Taman Impian Jaya Ancol" lebih baik daripada hanya "Ancol"
    const searchQuery = place.name.replace(/ /g, "_");

    fetch(`https://id.wikipedia.org/api/rest_v1/page/summary/${searchQuery}`)
      .then((res) => {
        if (!res.ok) throw new Error("Data tidak ditemukan");
        return res.json();
      })
      .then((data) => {
        // Jika Wikipedia memberikan deskripsi yang lebih panjang, pakai itu
        // Tapi jika datanya terlalu pendek (error API), tetap pakai desc dari travelData
        if (data.extract && data.extract.length > 50) {
          setDesc(data.extract);
        }
        
        // Jika Wikipedia punya gambar, pakai itu. Jika tidak, pakai gambar dari travelData
        if (data.thumbnail?.source) {
          setImage(data.thumbnail.source);
        }
      })
      .catch((err) => {
        console.log("Menggunakan data cadangan:", err);
        // Jika API error, pastikan kembali ke data asli
        setDesc(place.desc);
        setImage(place.image);
      });
  }, [place]);

  if (!place) return <p>Destinasi tidak ditemukan</p>;

  return (
    <div className="detail">
      <div className="header" style={{padding: '50px 20px', marginBottom: '0'}}>
        <button className="back-btn" onClick={() => navigate(-1)}>⬅ Back</button>
        <h1>{place.name}</h1>
      </div>
      
      {/* Menggunakan object-fit: contain agar gambar tidak terpotong (zoom) */}
      <div style={{ background: '#f8fafc', textAlign: 'center' }}>
        <img src={image} alt={place.name} className="detail-img" />
      </div>
      
      <div className="detail-info">
        <p style={{fontSize: '1.2rem', lineHeight: '1.8', color: '#334155'}}>{desc}</p>
        
        <div style={{background: '#f1f5f9', padding: '25px', borderRadius: '20px', marginTop: '30px'}}>
          <p><strong>🕒 Jam Buka:</strong> {place.open}</p>
          <p><strong>📍 Koordinat:</strong> {place.coord}</p>
          <button 
            onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${place.coord}`, "_blank")}
            style={{background: '#34a853', marginTop: '15px', color: 'white'}}
          >
            📍 Buka di Google Maps
          </button>
        </div>
      </div>
    </div>
  );
}