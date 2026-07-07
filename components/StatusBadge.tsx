const styles: Record<string, { cls: string; label: string }> = {
  available: { cls: "bg-leaf text-parchment", label: "Available" },
  pending: { cls: "bg-kibble text-cocoa", label: "Pending" },
  adopted: { cls: "bg-fawn text-parchment", label: "Adopted ★" },
};

export default function StatusBadge({ status }: { status: string }) {
  const s = styles[status] ?? styles.adopted;
  return (
    <span
      className={`inline-block rounded-md border-2 border-cocoa px-2 py-0.5 font-display text-sm font-semibold ${s.cls}`}
    >
      {s.label}
    </span>
  );
}
