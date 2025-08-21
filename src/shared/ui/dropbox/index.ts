import { states } from "@shared/config/states";
import { getTransitionDuration } from "@shared/lib/helpers";

export class Dropbox {
  el: HTMLElement;
  trigger: HTMLButtonElement | null = null;
  content: HTMLElement | null = null;

  constructor(el: HTMLElement) {
    this.el = el;

    this.trigger = this.el.querySelector<HTMLButtonElement>(".js-dropbox-trigger");
    this.content =  this.el.querySelector<HTMLElement>(".js-dropbox-content");

    this.init();
  }

  private init() {
    this.trigger.addEventListener("click", this.handleTriggerClick)
  }

  private handleTriggerClick = () => {
    if (this.el.classList.contains(states.open)) {
      this.close();
    } else {
      this.open();
    }
  }

  private handleOverlayClick = ({ target }: Event) => {
    if (target instanceof HTMLElement || target instanceof SVGElement) {
      const content = target.closest<HTMLElement>(".js-dropbox-content");
      const trigger = target.closest<HTMLElement>(".js-dropbox-trigger");
      const link = target.closest<HTMLElement>(".js-dropbox-content a");
      const parentContent = trigger?.closest<HTMLElement>(".js-dropbox-content") || null;

      console.log(parentContent === this.content, content, parentContent);

      if (parentContent === this.content || trigger === this.trigger || this.content === content && !link) return;

      this.close();
    }
  }

  private animate = () => {
    if (!this.content) return;

    const start = this.content.offsetHeight;
    const duration = getTransitionDuration(this.el)

    this.el.classList.toggle(states.open);
    if (duration) {
      this.content.animate([
        { height: `${start}px` },
        { height: `${this.content.offsetHeight}px` },
      ], { duration })
    }
  }

  public open = () => {
    this.animate();
    document.addEventListener("click", this.handleOverlayClick);
  }

  public close = () => {
    this.animate();
    document.removeEventListener("click", this.handleOverlayClick);
  }
}

export function initDropboxs() {
  document.querySelectorAll<HTMLElement>('.js-dropbox').forEach(el => new Dropbox(el));
}