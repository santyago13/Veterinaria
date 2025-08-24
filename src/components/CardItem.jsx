const CardItem = () => {
  return (
<div className="flex justify-center items-center  p-6">
  <div className="card glass w-80 shadow-md rounded-xl border border-white/20 backdrop-blur-md p-5">
    {/* Título de la mascota */}
    <h2 className="text-xl font-bold bg-gradient-to-r from-sky-400 to-sky-600 bg-clip-text text-transparent mb-2">
      Nombre de la mascota
    </h2>

    {/* Datos importantes */}
    <p className="text-sky-400 text-sm mb-1">
      Dueño: <span className="text-sky-900 font-semibold">Santiago Robledo</span>
    </p>
    <p className="text-sky-400 text-sm mb-1">
      Fecha: <span className="text-sky-900 font-semibold">12-06-2007</span>
    </p>
    <p className="text-sky-400 text-sm mb-1">
      Hora: <span className="text-sky-900 font-semibold">12:00</span>
    </p>
    <p className="text-sky-400 text-sm mb-4">
      Síntomas: <span className="text-sky-900 font-semibold">Parásitos</span>
    </p>

    {/* Botón */}
    <button className="btn w-full bg-sky-400 hover:bg-sky-500 text-white font-bold border-none transition-colors duration-300">
      Borrar
    </button>
  </div>
</div>




  );
};

export default CardItem;
