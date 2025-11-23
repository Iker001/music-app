"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const salida = `Nombre: ${nombre}\nCorreo: ${correo}\nMensaje: ${mensaje}`;
    alert(salida);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="contact-navbar p-4">
        <Navbar />
      </header>

      <main className="max-w-2xl mx-auto mt-10 p-6">
        <div className="text-center mb-8 contact-header">
          <h1 className="text-4xl font-semibold text-text-light">Contacto</h1>
          <p className="mt-2 text-text-gray">
            ¿Quieres volver a la página principal?
          </p>
          <Link
            href="/"
            className="text-accent-purple hover:underline block mt-1"
          >
            Ir a Inicio
          </Link>
        </div>

        <div className="bg-secondary-dark p-8 rounded-xl shadow-xl border border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Nombre */}
            <div>
              <label className="block mb-1 text-text-light font-medium">Nombre</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-primary-dark border border-gray-700 text-foreground placeholder:text-text-gray focus:outline-none focus:border-accent-purple"
              />
            </div>

            {/* Correo */}
            <div>
              <label className="block mb-1 text-text-light font-medium">Correo</label>
              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg bg-primary-dark border border-gray-700 text-foreground placeholder:text-text-gray focus:outline-none focus:border-accent-purple"
              />
            </div>

            {/* Mensaje */}
            <div>
              <label className="block mb-1 text-text-light font-medium">Mensaje</label>
              <textarea
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                required
                className="w-full px-4 py-2 h-32 rounded-lg bg-primary-dark border border-gray-700 text-foreground placeholder:text-text-gray focus:outline-none focus:border-accent-purple"
              />
            </div>

            {/* Botón */}
            <button
              type="submit"
              className="w-full py-3 bg-accent-purple text-white rounded-lg font-medium hover:opacity-90 transition"
            >
              Enviar
            </button>

          </form>
          
        </div>
        
      </main>
      <Footer />
    </div>
  );
}
