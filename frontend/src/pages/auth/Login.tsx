import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Logo from "../../components/ui/Logo";

export default function Login() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-slate-50 to-indigo-100 flex items-center justify-center p-6">

      <Card>

        <Logo />

        <h1 className="mt-6 text-center text-3xl font-bold text-slate-800">
          Bienvenido de nuevo 👋
        </h1>

        <p className="mt-3 text-center text-slate-500">
          Continúa tu desafío y sigue acercándote a tus metas.
        </p>

        <div className="mt-8 space-y-5">

          <Input
            label="Correo electrónico"
            placeholder="correo@ejemplo.com"
            type="email"
          />

          <Input
            label="Contraseña"
            placeholder="••••••••••••"
            type="password"
          />

        </div>

        <div className="mt-3 text-right">

          <button className="text-sm text-violet-600 hover:underline">
            ¿Has olvidado tu contraseña?
          </button>

        </div>

        <div className="mt-6">

          <Button text="Iniciar sesión" />

        </div>

        <div className="my-7 flex items-center">

          <div className="h-px flex-1 bg-slate-300"></div>

          <span className="mx-4 text-sm text-slate-400">o</span>

          <div className="h-px flex-1 bg-slate-300"></div>

        </div>

        <p className="text-center text-slate-600">
          ¿Todavía no tienes cuenta?
        </p>

        <Link
          to="/register"
          className="mt-2 block text-center font-semibold text-violet-600 hover:text-violet-700"
        >
          Crear una cuenta
        </Link>

        <Link
          to="/"
          className="mt-6 block text-center text-sm text-slate-500 hover:text-violet-600"
        >
          ← Volver al inicio
        </Link>

      </Card>

    </main>
  );
}