import CardItem from "./CardItem";

const CardSystem = ({ propPet, borrarMascota }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 flex">
      {propPet.map((pet) => (
        <CardItem key={propPet.id} propPet={pet} borrarMascota={borrarMascota}/>
      ))}
    </div>
  );
};

export default CardSystem;
