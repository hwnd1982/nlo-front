import { states } from "@shared/config/states";
import "./styles.scss";
import "@icons/search.svg";

class HeaderSearch {
  el: HTMLElement;
  form: HTMLFormElement | null;
  input: HTMLInputElement | null;
  trigger: HTMLButtonElement | null;

  constructor(el: HTMLElement) {
    this.el = el;
    this.form = this.el.querySelector<HTMLFormElement>(".js-header-search-form");
    this.input = this.form?.querySelector<HTMLInputElement>(".js-header-search-input");
    this.trigger = this.el.querySelector<HTMLButtonElement>(".js-header-search-trigger");

    this.init();
  }

  init() {
    this.trigger.addEventListener("click", this.handleTriggerClick);
    this.input.addEventListener("blur", this.handleInputBlur);
    this.form.addEventListener("submit", this.handleFormSubmit);
  }

  handleFormSubmit = (e: FormDataEvent) => {
    // e.preventDefault();
  }

  handleInputBlur = (e: FocusEvent) => {
    const { relatedTarget } = e
    if (relatedTarget && relatedTarget instanceof HTMLElement || relatedTarget instanceof SVGElement) {
      const submit = relatedTarget.closest<HTMLButtonElement>(".js-header-search-submit");

      if (submit) return;
    }

    this.trigger.classList.remove(states.show);
  }

  handleTriggerClick = () => {
    this.trigger.classList.add(states.show);
    this.input.focus();
  }
}

export function initHeaderSearch() {
  const el = document.querySelector<HTMLElement>(".js-header-search");

  if (el) {
    new HeaderSearch(el);
  }
}