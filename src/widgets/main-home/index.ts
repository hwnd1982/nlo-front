import "./styles.scss";
import "swiper/css";
import "@icons/arrow-prev.svg";
import "@icons/arrow-next.svg";

import "./ui/selling";
import "./ui/slide";

import "@ui/more-link";
import "@features/section";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";

export function initMainHomeSlider() {
  const el = document.querySelector<HTMLElement>(".js-main-home-slider");

  if (el) {
    const [prevEl, nextEl] = el.querySelectorAll<HTMLButtonElement>(".js-prev, .js-next");

    new Swiper(el, {
      speed: 750,
      navigation: {
        prevEl,
        nextEl
      },
      pagination: {
        el: ".js-main-home-pagination",
        clickable: true,
      },
      modules: [Navigation, Pagination]
    });
  }
}