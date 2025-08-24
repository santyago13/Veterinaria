import CardSystem from "./CardSystem";

const Formulario = () => {
  return (
    <>
      <div className="bg-white w-90 shadow-sm mx-auto mt-10 rounded-xl py-4">
        <h1 className="text-center text-2xl font-bold text-black mb-4 bg-gradient-to-t from-sky-400 to-sky-600 bg-clip-text text-transparent">
          Formulario
        </h1>
        <form>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">
              Nombre de la mascota
            </label>
            <input
              required
              type="text"
              placeholder="Ej: Firulais"
              className="w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">
              Nombre del dueño
            </label>
            <input
              required
              type="text"
              placeholder="Ej: Santiago Robledo"
              className="w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">Fecha</label>
            <input
              required
              type="date"
              className="w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">Hora</label>
            <input
              required
              type="time"
              className="w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
            />
          </div>
          <div className="mb-2 px-4">
            <label className="block text-gray-400 font-semibold">
              Sintomas
            </label>
            <textarea
              required
              style={{ resize: "none" }}
              placeholder="Describa los síntomas"
              className="w-full border border-gray-300 rounded px-3 py-3 focus:outline-none focus:ring-2 focus:ring-sky-100 text-black"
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
        <CardSystem/>
      </div>
    </>
  );
};

export default Formulario;
