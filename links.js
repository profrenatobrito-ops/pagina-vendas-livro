// Links used by every page of the site.
// ===== Links (fill in; an empty link hides its button) =====
const LINKS = {
  amazonPaperback: "https://www.amazon.com/dp/1539575934",
  ingramPaperback: "",   // put the bookstore link here when the IngramSpark edition is on sale
  youtube:   "",         // channel "Física com Renato Brito"
  instagram: "",
  tiktok:    ""
};
function setLinkIf(id, url) { const a = document.getElementById(id); if (!a) return; if (url) { a.href = url; a.hidden = false; } else { a.hidden = true; } }
setLinkIf("linkAmazon", LINKS.amazonPaperback);
setLinkIf("linkIngram", LINKS.ingramPaperback);
setLinkIf("linkYoutube", LINKS.youtube);
setLinkIf("linkInstagram", LINKS.instagram);
setLinkIf("linkTiktok", LINKS.tiktok);
