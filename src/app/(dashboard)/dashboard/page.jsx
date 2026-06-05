"use client";
import api from "@/lib/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardInicioPage() {
  const [usuario, setUsuario] = useState(null);
  const router = useRouter();

  useEffect(() => {
  const token = localStorage.getItem("access_token");
  if (!token) {
    router.push("/login");
    return;
  }

  api.get("/users/me/")
    .then(({ data }) => {
      setUsuario({
        nombre: `${data.first_name || ""} ${data.last_name || ""}`.trim() || data.email,
        email: data.email,
      });
    })
    .catch(() => {
      const email = localStorage.getItem("userEmail");
      setUsuario({ nombre: email, email });
    });
}, [router]);

  if (!usuario) {
    return <div className="p-10 text-center">Cargando perfil...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Bienvenido, {usuario.nombre.split(" ")[0]}
      </h1>
      <div className="border border-blue-200 bg-blue-50 p-6 rounded-xl shadow-sm max-w-md">
        <p className="mb-2">
          <span className="font-bold">Nombre: </span>
          {usuario.nombre}
        </p>
        <p>
          <span className="font-bold">Email: </span>
          {usuario.email}
        </p>
      </div>
    </div>
  );
}
