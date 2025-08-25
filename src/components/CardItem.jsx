const CardItem = ({ propPet, borrarMascota }) => {
  return (
    <div className="flex justify-center items-center  p-6">
      <div className="card glass w-80 shadow-md rounded-xl border border-white/20 backdrop-blur-md p-5">
        <h2 className="text-xl font-bold bg-gradient-to-r from-sky-400 to-sky-600 bg-clip-text text-transparent mb-2">
          {propPet.nombreMascota}
        </h2>
        <p className="text-sky-400 text-sm mb-1">
          Dueño:{" "}
          <span className="text-sky-900 font-semibold">
            {propPet.nombreDuenio}
          </span>
        </p>
        <p className="text-sky-400 text-sm mb-1">
          Fecha:{" "}
          <span className="text-sky-900 font-semibold">{propPet.fecha}</span>
        </p>
        <p className="text-sky-400 text-sm mb-1">
          Hora:{" "}
          <span className="text-sky-900 font-semibold">{propPet.hora}</span>
        </p>
        <p className="text-sky-400 text-sm mb-4">
          Síntomas:{" "}
          <span className="text-sky-900 font-semibold">{propPet.sintomas}</span>
        </p>

        <button
          className="btn w-full bg-sky-400 hover:bg-sky-500 text-white font-bold border-none transition-colors duration-300"
          onClick={() => borrarMascota(propPet.id)}
        >
          Borrar
        </button>
      </div>
    </div>
  );
};

export default CardItem;
