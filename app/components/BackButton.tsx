"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }

  return (
    <div className="academy-back-wrap">
      <button type="button" className="academy-back" onClick={goBack} aria-label="Go back to previous page">
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
          <path d="M12.8 4.5 7.2 10l5.6 5.5M7.5 10h9" />
        </svg>
        <span>Back</span>
      </button>
    </div>
  );
}
