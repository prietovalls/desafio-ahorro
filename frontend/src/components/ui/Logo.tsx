import logo from "../../assets/icono-desafio-ahorro.png";

export default function Logo() {
  return (
    <div className="flex justify-center">
      <img
        src={logo}
        alt="Desafío Ahorro"
        className="w-28 h-28 object-contain"
      />
    </div>
  );
}