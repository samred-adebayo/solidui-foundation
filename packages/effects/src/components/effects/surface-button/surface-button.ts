/**
 * surfaceButton — a tactile look for a primary button: a soft top-to-bottom
 * gradient of the brand colour, a darker hairline edge, a light catch along
 * the top, a little depth at the bottom, a tinted drop shadow, and a press
 * that shrinks it slightly.
 *
 * surfaceButtonOutline is its secondary partner: a near-white (or, in dark
 * mode, near-black) face with a faint gradient, a hairline ring, a soft
 * shadow and the same press.
 *
 * They're classes, so they go on any button or link, Arc's included:
 *   <Button class={surfaceButton}>Start designing</Button>
 *   <Button class={surfaceButtonOutline}>Watch the tour</Button>
 *
 * The primary takes its colours from --brand and --brand-foreground; the
 * outline from --background and --foreground. Both follow the page theme and
 * dark mode. Shape and size stay with the button. Styles in
 * surface-button.css.
 */
import "./surface-button.css";

export const surfaceButton = "surface-button";

export const surfaceButtonOutline = "surface-button-outline";
