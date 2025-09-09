// src/components/FiltroPerfiles.js
"use client";

import { useState, useEffect } from "react";

export default function FiltroPerfiles({ initialPerfiles }) {
  const [perfiles, setPerfiles] = useState([]);
  const [sector, setSector] = useState("");
  const [sectores, setSectores] = useState([]);
  // Nuevo estado para los perfiles seleccionados
  const [perfilesSeleccionados, setPerfilesSeleccionados] = useState([]);

  // Sincronizar perfiles y sectores solo en el cliente
  useEffect(() => {
    if (typeof window !== "undefined") {
      setPerfiles(initialPerfiles);
      setSectores(Array.from(new Set(initialPerfiles.map(p => p.sector))));
    }
  }, [initialPerfiles]);

  const filtrar = async (sectorSeleccionado) => {
    setSector(sectorSeleccionado);
    const url = sectorSeleccionado
      ? `http://127.0.0.1:8000/perfiles?sector=${encodeURIComponent(sectorSeleccionado)}&limit=10000`
      : "http://127.0.0.1:8000/perfiles?limit=10000";

    const res = await fetch(url);
    const data = await res.json();
    setPerfiles(data);
    console.log(`Perfiles cargados: ${data.length}`);
  };

  const [busqueda, setBusqueda] = useState("");

  // Función para manejar la selección de perfiles
  const handleSeleccion = (perfil) => {
    setPerfilesSeleccionados(prevSeleccionados => {
      const isSelected = prevSeleccionados.some(p => p.codigo_perfil === perfil.codigo_perfil);
      if (isSelected) {
        return prevSeleccionados.filter(p => p.codigo_perfil !== perfil.codigo_perfil);
      } else {
        return [...prevSeleccionados, perfil];
      }
    });
  };

  // Filtrar perfiles por búsqueda y sector
  const perfilesFiltrados = perfiles.filter(
    (p) =>
      (sector === "" || p.sector === sector) &&
      (busqueda === "" ||
        p.nombre_perfil.toLowerCase().includes(busqueda.toLowerCase()))
  );

  return (
    <div>
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="sector" style={{ marginRight: "0.5rem" }}>
          Filtrar por sector:
        </label>
        <select
          id="sector"
          value={sector}
          onChange={(e) => filtrar(e.target.value)}
        >
          <option value="">Todos</option>
          {sectores.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="busqueda" style={{ marginRight: "0.5rem" }}>
          Buscar por nombre:
        </label>
        <input
          id="busqueda"
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Escribe para buscar..."
        />
      </div>

      <div style={{ marginBottom: "1rem", color: "#666", fontSize: "0.9em" }}>
        Perfiles cargados: <strong>{perfiles.length}</strong>
      </div>

      {/* Nuevo contenedor scrolleable */}
      <div style={{ maxHeight: "300px", overflowY: "auto", paddingLeft: "1.5rem" }}>
        <ul style={{ padding: "0" }}>
          {perfilesFiltrados.length === 0 ? (
            <li>No hay perfiles que coincidan.</li>
          ) : (
            perfilesFiltrados.map((p) => (
              <li key={p.codigo_perfil} style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={perfilesSeleccionados.some(sel => sel.codigo_perfil === p.codigo_perfil)}
                  onChange={() => handleSeleccion(p)}
                  style={{ marginRight: "0.5rem" }}
                />
                <strong>{p.nombre_perfil}</strong>{" "}
                <span style={{ color: "#888" }}>({p.sector})</span>
              </li>
            ))
          )}
        </ul>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Perfiles seleccionados ({perfilesSeleccionados.length})</h2>
        <ul style={{ paddingLeft: "1.5rem" }}>
          {perfilesSeleccionados.length > 0 ? (
            perfilesSeleccionados.map(p => (
              <li key={p.codigo_perfil} style={{ marginBottom: "0.5rem" }}>
                {p.nombre_perfil} ({p.sector})
              </li>
            ))
          ) : (
            <li>No has seleccionado ningún perfil.</li>
          )}
        </ul>
      </div>
    </div>
  );
}