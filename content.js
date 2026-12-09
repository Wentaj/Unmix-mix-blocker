function cleanYouTubeLink(href) {
  if (!href.includes("/watch")) return href;

  const listStart = href.indexOf("&list=");
  if (listStart === -1) return href;

  const videoLink = href.slice(0, listStart);
  const radioStart = href.indexOf("&start_radio=1");

  if (href.indexOf("&list=")!=-1&&href.indexOf("&start_radio=1")===-1) return href;

  if (radioStart === -1) return videoLink;

  



  const extraPart = href.slice(radioStart + "&start_radio=1".length);
  return extraPart.length > 0 ? videoLink : href;
}

function handleLinkClick(event) {
  const link = event.target.closest("a[href]");
  if (!link) return;

  const newUrl = cleanYouTubeLink(link.href);
  if (newUrl === link.href) return; 
  event.preventDefault();
  event.stopImmediatePropagation();

  const newTab =
    event.type === "auxclick" || event.ctrlKey || event.metaKey || event.shiftKey;

  if (newTab) {
    window.open(newUrl, "_blank");
  } else {
    window.location.assign(newUrl);
  }
}

["click", "auxclick"].forEach((type) =>
  document.addEventListener(type, handleLinkClick, true)
);