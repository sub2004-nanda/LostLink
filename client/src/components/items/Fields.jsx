export const control = 'mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2';

export function Select({ label, options = [], empty, ...props }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <select className={control} {...props}>
        <option value="">{empty}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

export function TextArea({ label, ...props }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <textarea className={control} rows={3} {...props} />
    </label>
  );
}
