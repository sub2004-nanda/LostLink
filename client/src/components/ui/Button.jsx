export default function Button({ className = '', ...props }) {
  return (
    <button
      className={`rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}
