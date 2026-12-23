// An extension may add this marker before React hydrates the document.
// Normalize only the observed development mismatch, leaving React's checks enabled.
if (process.env.NODE_ENV === "development" &&
    document.body?.getAttribute("cz-shortcut-listen") === "true") {
  document.body.removeAttribute("cz-shortcut-listen");
}
