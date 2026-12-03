import { colorTokens } from "./data/colors";

/**
 * Register the centralized color token values on a CSS scope.
 * The documentation portal supplies `document.documentElement`; consuming
 * applications may provide any element that should scope the color variables.
 */
export function registerColorTokens(target: HTMLElement): void {
  colorTokens.forEach((token) => {
    target.style.setProperty(token.cssName, token.value);
  });
}
