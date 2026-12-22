/** True for a click made with a mouse or a finger. Keyboard actions are instant, so they skip motion. See DESIGN.md section 8. */
export const isPointer = (event: { detail: number }) => event.detail > 0;
