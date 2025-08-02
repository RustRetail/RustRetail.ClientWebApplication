import React from "react";

interface NavBarMenuItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "default" | "danger";
}

const NavBarMenuItem: React.FC<NavBarMenuItemProps> = ({
  icon: Icon,
  label,
  onClick,
  disabled = false,
  variant = "default",
}) => {
  const variantStyles = {
    default: {
      text: "text-palette-1",
      iconColor: "text-palette-1",
      hover: "hover:bg-palette-2 transition-colors",
      disabled: "opacity-50 cursor-not-allowed",
    },
    danger: {
      text: "text-red-600",
      iconColor: "text-red-600",
      hover: "hover:bg-red-200 transition-colors",
      disabled: "opacity-50 cursor-not-allowed",
    },
  };

  const styles = variantStyles[variant];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center w-full px-4 py-2 text-sm ${styles.text} ${
        styles.hover
      } ${disabled ? styles.disabled : ""}`}
    >
      <Icon className={`h-4 w-4 mr-3 ${styles.iconColor}`} />
      {label}
    </button>
  );
};

export default NavBarMenuItem;
