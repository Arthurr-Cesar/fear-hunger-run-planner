/* Google Analytics. Kept in its own file because the page's content policy blocks inline scripts. */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag("js", new Date());
/* Never send the part after "#": run links carry the whole plan there, sometimes with the run notes. */
gtag("config", "G-2Y4VNTZR96", { page_location: location.origin + location.pathname });
const gaTag = document.createElement("script");
gaTag.async = true;
gaTag.src = "https://www.googletagmanager.com/gtag/js?id=G-2Y4VNTZR96";
document.head.appendChild(gaTag);
