// Links used by every page of the site.
// ===== Links (fill in; an empty link hides its button) =====
const LINKS = {
  amazonPaperback: "",   // paused 29/12/2026 (English revision); was "https://www.amazon.com/dp/1539575934"
  ingramPaperback: "",   // put the bookstore link here when the IngramSpark edition is on sale
  youtube:   "https://www.youtube.com/channel/UCyTOJBJhIQTJOLU9ENU95GA",       // channel "Física com Renato Brito"
  instagram: "https://www.instagram.com/profrenatobrito/",
  tiktok:    "https://www.tiktok.com/@profrenatobrito"
};
function setLinkIf(id, url) { const a = document.getElementById(id); if (!a) return; if (url) { a.href = url; a.hidden = false; } else { a.hidden = true; } }
setLinkIf("linkAmazon", LINKS.amazonPaperback);
setLinkIf("linkIngram", LINKS.ingramPaperback);
setLinkIf("linkYoutube", LINKS.youtube);
setLinkIf("linkInstagram", LINKS.instagram);
setLinkIf("linkTiktok", LINKS.tiktok);
