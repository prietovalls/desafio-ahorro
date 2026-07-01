type ButtonProps = {
  text: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

export default function Button({
  text,
  variant = "primary",
  onClick,
}: ButtonProps) {
  const classes =
    variant === "primary"
      ? "bg-violet-600 text-white hover:bg-violet-700 shadow-lg"
      : "border border-violet-600 text-violet-600 hover:bg-violet-50";

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-xl py-3.5 font-semibold transition duration-200 hover:scale-[1.02] ${classes}`}
    >
      {text}
    </button>
  );
}