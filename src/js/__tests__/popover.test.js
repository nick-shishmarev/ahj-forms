/**
 * @jest-environment jsdom
 */

import Popover from "../popover";

test("should remove 'hidden' from classList 'widget-element' after click", () => {
  document.body.innerHTML = `
    <button
      class="widget-element"
      data-title="Popover title"
      data-text="And here's some amazing content. It's very engaging. Right?"
    >
      Click to toggle popover
    </button>
  `;

  let isHidden = undefined;

  const element = document.querySelector(".widget-element");

  const popover = new Popover(element);

  element.click();
  isHidden = popover.popoverEl.classList.contains("hidden");
  expect(isHidden).toBe(false);
});

test("should put 'hidden' to classList 'widget-element' after two clicks", () => {
  document.body.innerHTML = `
    <button
      class="widget-element"
      data-title="Popover title"
      data-text="And here's some amazing content. It's very engaging. Right?"
    >
      Click to toggle popover
    </button>
  `;

  let isHidden = undefined;

  const element = document.querySelector(".widget-element");

  const popover = new Popover(element);

  element.click();
  element.click();

  isHidden = popover.popoverEl.classList.contains("hidden");
  expect(isHidden).toBe(true);
});
