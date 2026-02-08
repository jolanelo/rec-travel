import { useParams, Link, useNavigate } from "react-router-dom";
import travelData from "../data/travelData";

export default function City() {
  const { city } = useParams();
  const navigate = useNavigate();
  const destinations = travelData[city];

  if (!destinations) return <p>Kota tidak ditemukan</p>;

  return (
    <>
      <div className="header">
        <button className="back-btn" onClick={() => navigate(-1)}>⬅ Back</button>
        <h1>Destinasi di {city.toUpperCase()}</h1>
        <p>Pilih tempat wisata menarik untuk dilihat detailnya</p>
      </div>

      <div className="grid">
        {destinations.map((d) => (
          <div className="card" key={d.id}>
            <h3>{d.name}</h3>
            <p>{d.desc}</p>
            <Link to={`/destination/${city}/${d.id}`}>
              <button>Lihat Detail</button>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}