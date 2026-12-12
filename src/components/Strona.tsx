import { ViewTransition } from "react";

/**
 * Treść podstrony w React <ViewTransition>: przy przejściu linkiem stara treść gaśnie, nowa wchodzi z małym
 * przesunięciem (klasa `strona` w globals.css). Wstecz/dalej w przeglądarce i pierwsze wczytanie: bez animacji.
 */
export function Strona({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="strona" exit="strona" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
