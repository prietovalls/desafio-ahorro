import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import logo from "../../assets/icono-desafio-ahorro.png";

export default function Welcome() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-slate-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl">

        <div className="flex justify-center">
          <img
            src={logo}
            alt="Logo Desafío Ahorro"
            className="w-32 h-32 object-contain drop-shadow-xl"
          />
        </div>

        <h1 className="mt-6 text-center text-4xl font-bold text-slate-800">
          Desafío Ahorro
        </h1>

        <p className="mt-4 text-center text-slate-500">
          Convierte tus metas financieras en logros diarios.
        </p>

        <div className="mt-10 space-y-4">

          <Link to="/login" className="block">
            <Button text="Iniciar sesión" />
          </Link>

          <Link to="/registro" className="block">
            <Button
              text="Crear cuenta"
              variant="secondary"
            />
          </Link>

        </div>

        <div className="mt-10 grid grid-cols-3 gap-3">

          <div className="rounded-2xl bg-violet-50 p-4 text-center">
            <div className="text-2xl">🎯</div>
            <p className="mt-2 text-sm font-medium">
              Objetivos
            </p>
          </div>

          <div className="rounded-2xl bg-green-50 p-4 text-center">
            <div className="text-2xl">🏆</div>
            <p className="mt-2 text-sm font-medium">
              Logros
            </p>
          </div>

          <div className="rounded-2xl bg-blue-50 p-4 text-center">
            <div className="text-2xl">📈</div>
            <p className="mt-2 text-sm font-medium">
              Progreso
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}