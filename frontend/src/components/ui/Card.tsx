type CardProps = {
  children: React.ReactNode;
};

export default function Card({ children }: CardProps) {
  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl">
      {children}
    </div>
  );
}