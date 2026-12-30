const variants = {
  primary: "bg-neutral-800 text-white shadow-md hover:bg-neutral-700",
  outline: "border-2 border-neutral-800 text-neutral-800 hover:bg-neutral-100",
};

export const buttonClass = (variant = "primary") =>
  `block w-full rounded py-3 text-center text-sm font-medium uppercase disabled:opacity-60 ${variants[variant]}`;

export default function Button({ variant, children, ...props }) {
  return (
    <button className={buttonClass(variant)} {...props}>
      {children}
    </button>
  );
}
