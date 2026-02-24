import "./popover.css";

export default class Popover {
  constructor(element) {
    this.element = element;
    this.registerEvents();
    this.makePopover();
  }

  registerEvents() {
    this.element.addEventListener("click", this.onClick);
  }

  onClick = (e) => {
    e.preventDefault();
    this.popoverEl.classList.toggle("hidden");
  }

  makePopover() {
    this.popoverEl = document.createElement("div");
    this.popoverEl.classList.add("popover");
    this.popoverEl.classList.add("hidden");

    const popoverArrow = document.createElement("div");
    popoverArrow.classList.add("popover-arrow");
    const popoverElTitle = document.createElement("div");
    popoverElTitle.classList.add("popover-title");
    popoverElTitle.textContent = this.element.dataset.title;
    const popoverElText = document.createElement("div");
    popoverElText.classList.add("popover-text");
    popoverElText.textContent = this.element.dataset.text;
    this.popoverEl.append(popoverArrow);
    this.popoverEl.append(popoverElTitle);
    this.popoverEl.append(popoverElText);

    document.body.append(this.popoverEl);

    const { left, top } = this.element.getBoundingClientRect();
    const leftEl =
      left + this.element.offsetWidth / 2 - this.popoverEl.offsetWidth / 2;
    const topEl = top - this.popoverEl.offsetHeight - 11;

    this.popoverEl.style.left = leftEl + "px";
    this.popoverEl.style.top = topEl + "px";
  }
}
