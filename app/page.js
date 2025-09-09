// src/components/Home.js
import React from 'react';

const services = [
    {
        title: "Acreditación de Centros",
        description: "Asesoría completa para obtener la acreditación como Centro de Evaluación.",
        icon: "🏢"
    },
    {
        title: "Certificación de Competencias",
        description: "Gestión de procesos de certificación laboral según perfiles ChileValora.",
        icon: "📜"
    },
    {
        title: "Renovación de Acreditación",
        description: "Apoyo en la preparación y presentación de documentación para renovar acreditaciones vigentes.",
        icon: "🔄"
    },
    {
        title: "Ampliación de Alcance",
        description: "Análisis estratégico y gestión para incorporar nuevos perfiles ocupacionales.",
        icon: "📈"
    },
    {
        title: "Diseño de Procesos",
        description: "Implementación de sistemas de gestión de calidad (ISO 9001) y trazabilidad documental.",
        icon: "🧩"
    },
];

export default function Home() {
    return (
        <div className="flex flex-col gap-12">
            {/* Sección de Inicio (Hero) */}
            <section className="relative bg-blue-900 bg-opacity-70 p-8 rounded-lg text-white">
                <div className="relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Impulsa tu Centro ChileValora con Gestión Experta</h1>
                    <p className="text-lg md:text-xl mb-6">Acreditación, certificación, ampliación de alcance y más, todo en un solo lugar.</p>
                    <a href="/perfiles" className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-md transition-colors duration-300">
                        Solicita asesoría gratuita
                    </a>
                </div>
            </section>

            {/* Sección de Servicios */}
            <section className="p-4">
                <h2 className="text-3xl font-bold mb-6">Servicios</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                            <span className="text-4xl">{service.icon}</span>
                            <h3 className="font-semibold text-lg my-2 text-gray-800">{service.title}</h3>
                            <p className="text-sm text-gray-600">{service.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Sección "¿Por qué elegirnos?" */}
            <section className="bg-gray-100 p-8 rounded-lg">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">¿Por qué elegirnos?</h2>
                <ul className="space-y-4 text-gray-700 text-lg">
                    <li className="flex items-center gap-2">
                        <span className="text-green-500 text-2xl">✅</span>
                        Experiencia en normativas ChileValora y SENCE
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-green-500 text-2xl">✅</span>
                        Enfoque metodológico y técnico
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-green-500 text-2xl">✅</span>
                        Acompañamiento personalizado
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="text-green-500 text-2xl">✅</span>
                        Resultados medibles y sostenibles
                    </li>
                </ul>
            </section>
        </div>
    );
}