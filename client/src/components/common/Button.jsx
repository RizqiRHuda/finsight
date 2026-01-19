const Button = ({ children, className = '', ...props }) => {
  return (
    <button
      {...props}
      className={`
        px-4 py-2 text-sm font-medium
        bg-white text-black
        rounded-md
        hover:bg-gray-200
        active:scale-95
        transition-all duration-200
        ${className}
      `}
    >
      {children}
    </button>
  )
}

export default Button
