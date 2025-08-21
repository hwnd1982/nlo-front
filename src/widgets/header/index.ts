import "./styles.scss";
import "./ui/nav";
import "./ui/burger";
import "./ui/search";
import "./ui/tools";

import "@ui/logo";

import { initBurgerMenu } from "@widgets/header/ui/burger";
import { initHeaderScrolling } from "./lib/header-scrolling";
import { initDefineScrollDirection } from "./lib/define-scroll-direction";
import { initHeaderSearch } from "./ui/search";

export function initHeader() {
  initDefineScrollDirection();
  initHeaderScrolling();
  initBurgerMenu();
  initHeaderSearch();
}
