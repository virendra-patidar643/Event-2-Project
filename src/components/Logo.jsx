export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="40" height="40" viewBox="0 0 64 64">
        <rect width="64" height="64" rx="16" fill="#7C3AED" />
        <path d="M32 16 56 27 32 38 8 27Z" fill="#FFFFFF" />
        <path d="M19 36v9c7 6 19 6 26 0v-9l-13 6Z" fill="#FFFFFF" />
        <path d="M52 29v15" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
        <circle cx="52" cy="47" r="4" fill="#F472B6" />
      </svg>
      <span className="text-2xl font-semibold">
        Edu<span className="text-[#F472B6]">Admin</span>
      </span>
    </div>
  );
}