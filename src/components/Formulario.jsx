import CardSystem from "./CardSystem";
import { use, useEffect, useState } from "react";
import Mascota from "../ClassPet";
import Swal from "sweetalert2";

const Formulario = () => {
  const mascotasLocalStorage = JSON.parse(localStorage.getItem("petKey")) || [];
  const [pet, setPet] = useState(mascotasLocalStorage);
  const [nombreMascota, setNombreMascota] = useState("");
  const [nombreDuenio, setNombreDuenio] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [sintomas, setSintomas] = useState("");
  const [id, setId] = useState("");

  const handleSubmit = (data) => {
    data.preventDefault();
    //crear una nueva mascota
    const nuevaMascota = new Mascota(
      nombreMascota,
      nombreDuenio,
      fecha,
      hora,
      sintomas,
      id
    );
    setPet([...pet, nuevaMascota]);
    Swal.fire({
      title: "Consulta Creada",
      icon: "success",
      background: "#f8fafc", // fondo de la alerta (claro)
      color: "#000000ff", // 
      confirmButtonColor: "#38bdf8", // celeste
    });
  };

  const borrarMascota = (idCard) => {
    Swal.fire({
      title: "Estas seguro?",
      text: "No puedes deshacer estos cambios!",
      icon: "warning",
      iconColor: "#d33",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#38bdf8",
      confirmButtonText: "Si, Borrar!",
      cancelButtonText: "No, Cancelar!",
    }).then((result) => {
      if (result.isConfirmed) {
        const mascotaFiltrada = pet.filter(
          (itemCard) => itemCard.id !== idCard
        );
        setPet(mascotaFiltrada);
        Swal.fire({
          title: "Eliminado!",
          text: "Tu consulta ha sido eliminada",
          icon: "success",
          confirmButtonColor: "#38bdf8", // celeste
        });
      }
    });
  };

  useEffect(() => {
    localStorage.setItem("petKey", JSON.stringify(pet));
  }, [pet]);

  return (
    <>
      <div className="bg-white w-90 shadow-sm mx-auto mt-10 rounded-xl py-4">
        <h1 className="text-center text-2xl font-bold text-black mb-4 bg-gradient-to-t from-sky-400 to-sky-600 bg-clip-text text-transparent">
          Formulario
        </h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">
              Nombre de la mascota
            </label>
            <input
              value={nombreMascota}
              onChange={(data) => setNombreMascota(data.target.value)}
              required
              type="text"
              placeholder="Ej: Firulais"
              className="input bg-white w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">
              Nombre del dueño
            </label>
            <input
              value={nombreDuenio}
              onChange={(data) => setNombreDuenio(data.target.value)}
              required
              type="text"
              placeholder="Ej: Santiago Robledo"
              className="input bg-white w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">Fecha</label>
            <input
              value={fecha}
              onChange={(data) => setFecha(data.target.value)}
              required
              type="date"
              className="input w-full bg-white border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">Hora</label>
            <input
              value={hora}
              onChange={(data) => setHora(data.target.value)}
              required
              type="time"
              className="input bg-white w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">
              Sintomas
            </label>
            <textarea
              value={sintomas}
              onChange={(data) => setSintomas(data.target.value)}
              required
              style={{ resize: "none" }}
              placeholder="Describa los síntomas"
              className="w-full textarea bg-white border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <button
            type="submit"
            className="w-80 block mx-auto bg-sky-400 text-white font-bold py-3 rounded hover:bg-sky-500 transition"
          >
            Guardar
          </button>
        </form>
      </div>
      <div>
        <CardSystem propPet={pet} borrarMascota={borrarMascota} />
      </div>
    </>
  );
};

export default Formulario;
