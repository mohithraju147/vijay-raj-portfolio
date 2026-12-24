// Contact details used across the site. Replace the placeholders; empty values are hidden.
window.CONTACT = {
  name: "VIJAY RAJ BG",
  email: "vijaybg369@gmail.com",     // main address
  email2: "vrstudios2626@gmail.com", // second address
  phone: "+91 78922 95991",
  location: "",                 // e.g. "Bengaluru, India"
  instagram: "https://www.instagram.com/vrstudiozs",
  imdb: "",                     // full URL
  linkedin: "",                 // full URL
  youtube: ""                   // full URL
};

// Fill the footer links (<span id="footLinks">) from CONTACT; unset values are skipped.
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('footLinks'); if (!el) return;
  const C = window.CONTACT, a = (t, h, ext) => `<a href="${h}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
  const links = [];
  if (C.instagram) links.push(a('Instagram', C.instagram, 1));
  if (C.imdb) links.push(a('IMDb', C.imdb, 1));
  if (C.linkedin) links.push(a('LinkedIn', C.linkedin, 1));
  if (C.youtube) links.push(a('YouTube', C.youtube, 1));
  if (C.email) links.push(a('Email', 'mailto:' + C.email));
  links.push(a('Contact', 'contact.html'));
  el.innerHTML = links.join(' &nbsp;·&nbsp; ');
});
