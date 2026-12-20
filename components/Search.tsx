type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

export default function Search({ value, onChange, placeholder }: Props) {
  return (
    <label className="flex items-center gap-4">
      <img src="/assets/icon-search.svg" alt="" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border-b border-transparent bg-transparent pb-2 text-lg outline-none focus:border-[#5A698F]"
      />
    </label>
  );
}
