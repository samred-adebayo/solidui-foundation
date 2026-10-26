/**
 * surfaceButton — a tactile look for a primary button: a soft top-to-bottom
 * gradient of the brand colour, a darker hairline edge, a light catch along
 * the top, a little depth at the bottom, a tinted drop shadow, and a press
 * that shrinks it slightly.
 *
 * It's a class, so it goes on any button or link, Arc's included:
 *   <Button class={surfaceButton}>Start designing</Button>
 *
 * Every colour comes from --brand and --brand-foreground, so it follows the
 * page theme and dark mode (an orange brand gives orange, a blue one blue).
 * Shape and size stay with the button. Styles in surface-button.css.
 */
import "./surface-button.css";

export const surfaceButton = "surface-button";
