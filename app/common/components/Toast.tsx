type ToastProps = {
  message: string | null;
  subMessage?: string;
};

export default function Toast({ message, subMessage }: ToastProps) {
  const visible = Boolean(message);

  return (
    <div
      className={`pointer-events-none max-w-sm rounded-lg border border-[#B55252]/25 bg-[#FDEBEC] px-5 py-4 shadow-md transition-all duration-150 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
      }`}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
    >
      <p className="text-base font-semibold text-[#7A1F1F]">{message}</p>
      {subMessage && (
        <p className="mt-2 text-sm font-normal text-[#7A1F1F]/80">{subMessage}</p>
      )}
    </div>
  );
}
