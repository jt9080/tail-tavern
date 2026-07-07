"use client";

import { useTransition } from "react";

export default function DeleteDogButton({
  dogName,
  deleteAction,
}: {
  dogName: string;
  deleteAction: () => Promise<void>;
}) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(`Delete ${dogName} from the board? This can't be undone.`)) return;
    startTransition(() => deleteAction());
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className="btn-key bg-brick px-5 py-1.5 text-parchment"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
