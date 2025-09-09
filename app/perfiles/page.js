import FiltroPerfiles from "../../components/FiltroPerfiles";

export default async function PerfilesPage() {
  // Fetch inicial desde FastAPI (Server Component)
  const res = await fetch("http://127.0.0.1:8000/perfiles");
  const initialPerfiles = await res.json();

  return (
    <div>
      <h1>Perfiles</h1>
      <FiltroPerfiles initialPerfiles={initialPerfiles} />
    </div>
  );
}
