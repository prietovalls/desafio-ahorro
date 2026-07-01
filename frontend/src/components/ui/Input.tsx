import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type InputProps = {
  label: string;
  placeholder: string;
  type?: "text" | "email" | "password";
};

export default function Input({
  label,
  placeholder,
  type = "text",
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password"
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="flex flex-col gap-2">

      <label className="font-medium text-slate-700">
        {label}
      </label>

      <div className="relative">

        <input
          type={inputType}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all duration-200 focus:border-violet-600 focus:ring-4 focus:ring-violet-200"
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}

      </div>

    </div>
  );
}