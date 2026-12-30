// Pure geometry: scroll only enough to bring a focused control clear of the
// visible dock. Preserve the start of a large scroll region when it cannot fit.
export function dockFocusScrollDelta(control, dock, viewportHeight, gap = 12) {
 if (dock.top >= viewportHeight || dock.bottom <= 0 ||
     control.right <= dock.left || control.left >= dock.right ||
     control.bottom <= dock.top - gap || control.top >= viewportHeight ||
     control.bottom <= 0) return 0;
 return Math.ceil(Math.max(0, Math.min(control.bottom - dock.top + gap, control.top - gap)));
}
