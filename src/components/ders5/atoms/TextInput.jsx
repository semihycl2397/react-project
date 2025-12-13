export default function TextInput({ value, onChange, placeholder, inputRef }) {
  return (
    <input
      ref={inputRef}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="border px-3 py-2 rounded w-full"
    />
  );
}
