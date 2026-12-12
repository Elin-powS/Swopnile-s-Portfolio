// One shared page-scroll lock for every pop-up. Each open pop-up takes a lock;
// the page scrolls again only when the last one is released. Keeping a single
// owner means pop-ups can never restore each other's "hidden" state and leave
// the page stuck without scrolling.
let locks = 0;
let savedOverflow = "";

export function lockScroll() {
  if (locks === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  locks += 1;
  let released = false;
  return function unlock() {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks === 0) document.body.style.overflow = savedOverflow;
  };
}
