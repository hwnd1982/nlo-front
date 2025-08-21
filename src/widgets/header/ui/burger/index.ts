import { states } from "@shared/config/states";
import "./styles.scss";
import "@ui/button-icon";

class BurgerMenu {
  el: HTMLButtonElement;
  header: HTMLElement;

  constructor(header: HTMLElement, el: HTMLButtonElement) {
    this.el = el;
    this.header = header;

    this.init();
  }

  private init() {
    this.el.addEventListener("click", this.toggle)
  }

  private toggle = () => this.el.classList.contains(states.open) ? this.close() : this.open();
  

  private open = () => {
    this.el.classList.add(states.open);
    this.header.classList.add(states.show);
  };

  private close = () => {
    this.el.classList.remove(states.open);
    this.header.classList.remove(states.show);
  };
}

export function initBurgerMenu() {
  const header = document.querySelector<HTMLElement>(".js-header");
  const el = header?.querySelector<HTMLButtonElement>(".js-burger");

  if (el) {
    new BurgerMenu(header, el);
  }
}
