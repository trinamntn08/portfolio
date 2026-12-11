/**
 * Original template: DevFolio by BootstrapMade
 * https://bootstrapmade.com/devfolio-bootstrap-portfolio-html-template/
 * https://bootstrapmade.com/license/
 */

const goatCounterEndpoint = document.querySelector('meta[name="goatcounter-endpoint"]')?.content.trim();

if (goatCounterEndpoint && window.location.origin === "https://trinamntn08.github.io") {
  const analyticsScript = document.createElement("script");
  analyticsScript.async = true;
  analyticsScript.crossOrigin = "anonymous";
  analyticsScript.integrity = "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";
  analyticsScript.dataset.goatcounter = goatCounterEndpoint;
  analyticsScript.dataset.goatcounterSettings = JSON.stringify({
    path: "/portfolio/",
    no_events: true,
  });
  analyticsScript.src = "https://gc.zgo.at/count.v5.js";
  document.head.append(analyticsScript);
}

const previewDialog = document.querySelector(".preview-dialog");

if (typeof previewDialog?.showModal === "function") {
  const previewTitle = previewDialog.querySelector("#preview-title");
  const previewContent = previewDialog.querySelector(".preview-content");
  let activeTrigger;

  for (const trigger of document.querySelectorAll("[data-preview]")) {
    trigger.setAttribute("aria-haspopup", "dialog");

    trigger.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      const project = trigger.closest("article");
      const thumbnail = trigger.querySelector("img");
      const image = new Image(thumbnail.naturalWidth, thumbnail.naturalHeight);
      image.alt = thumbnail.alt;
      image.src = trigger.href;

      event.preventDefault();
      activeTrigger = trigger;
      previewTitle.textContent = project.querySelector("h3").textContent;
      previewContent.replaceChildren(image);
      previewDialog.showModal();
    });
  }

  previewDialog.addEventListener("close", () => {
    previewContent.replaceChildren();
    activeTrigger?.focus({ preventScroll: true });
    activeTrigger = undefined;
  });
}
