import { useEffect, useRef } from "react";
import { lockScroll } from "./scrollLock";

// Closes on Escape and locks page scroll while a modal is open. onClose is read
// through a ref, so a new onClose on every render does not re-run the effect.
export default function useModalA11y(isOpen, onClose) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return;
    const unlock = lockScroll();
    const onKey = (e) => {
      if (e.key === "Escape") onCloseRef.current?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlock();
    };
  }, [isOpen]);
}
