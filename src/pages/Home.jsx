import { Link } from "react-router-dom";

export default function Home() {
  const cities = ["Jakarta", "Bandung", "Surabaya", "Malang", "Yogyakarta", "Bali", "Solo", "Semarang", "Medan", "Palembang", "Makassar"];

  return (
    <>
      <div className="header">
        <h1>Travel Inspiration</h1>
        <p>Pilih kota untuk melihat destinasi wisata</p>
      </div>
      <div className="grid">
        {cities.map((city) => (
          <div className="card" key={city}>
            <h2>{city}</h2>
            <Link to={`/city/${city.toLowerCase()}`}>
              <button>Lihat Destinasi</button>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}