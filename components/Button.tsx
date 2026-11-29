interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
}

export default function Button({
  label,
  variant = "primary"
}: ButtonProps) {
  const baseStyle =
    "px-4 py-2 font-medium rounded-md transition";

  const variantStyle =
    variant === "primary"
      ? "bg-blue-700 text-white hover:bg-blue-800"
      : "bg-gray-200 text-gray-900 hover:bg-gray-300";

  return (
    <button className={`${baseStyle} ${variantStyle}`}>
      {label}
    </button>
  );
}