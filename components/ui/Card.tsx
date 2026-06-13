import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "dark" | "bordered";
}

export default function Card({ children, className, variant = "default" }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl p-6 transition-shadow duration-300",
        {
          "bg-ice border border-sky/20 hover:shadow-lg hover:shadow-sky/10": variant === "default",
          "bg-depth/80 border border-signal-blue/20 text-white": variant === "dark",
          "bg-alabaster border-2 border-signal-blue/30 hover:border-signal-blue/60": variant === "bordered",
        },
        className
      )}
    >
      {children}
    </div>
  );
}
