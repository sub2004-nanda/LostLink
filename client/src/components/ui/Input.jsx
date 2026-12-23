export default function Input({ label, ...props }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input
        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-base focus:outline-2 focus:outline-indigo-600"
        {...props}
      />
    </label>
  );
}
