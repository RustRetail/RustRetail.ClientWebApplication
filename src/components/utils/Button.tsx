type Props = {
  label: string;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  customClass?: string | null;
};

const Button = ({
  label,
  disabled,
  variant,
  onClick,
  type,
  customClass,
}: Props) => {
  const variantStyles = {
    primary:
      "bg-palette-1 border-palette-1 hover:text-palette-1 text-palette-3",
    secondary:
      "bg-palette-5 border-palette-5 hover:text-palette-5 text-palette-3",
    danger: "bg-red-500 border-red-500 hover:text-red-500 text-palette-3",
  };

  return (
    <button
      type={type || "button"}
      className={
        "border-2 hover:bg-transparent py-2 px-4 rounded-full transition duration-300 hover:cursor-pointer " +
        (variant ? variantStyles[variant] : variantStyles.primary) +
        (customClass ? " " + customClass : "")
      }
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default Button;
