export function Button({ children, onClick, disabled, variant = "default", className = "" }) {
  const baseStyle = "rounded-xl px-4 py-2 text-sm font-medium transition shadow-sm";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-400 text-gray-700 hover:bg-gray-100",
  };

  const finalStyle = `${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

  return (
    <button onClick={onClick} disabled={disabled} className={finalStyle}>
      {children}
    </button>
  );
}
