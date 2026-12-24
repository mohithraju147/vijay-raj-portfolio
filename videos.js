// Trailers, teasers and other videos. Newest first: add a new one at the TOP of the list.
//   id    = the part after "v=" in a YouTube link
//   film  = the film's slug in films.js (also shows the video on that film's page)
//   type  = one of VIDEO_TYPES below, spelled the same way
//   image = for a poster picture instead of a video: use image:"assets/announcements/name.jpg" and no id
window.VIDEOS = [
  {id:"q90QZUJCkK0", film:"rakkasapuradhol", title:"Rakkasapuradhol", type:"Lyrical Video", label:"Title Song", channel:"Anand Audio", nopage:true},
  {id:"jMa5fUubxBE", film:"rakkasapuradhol", title:"Rakkasapuradhol", type:"Lyrical Video", label:"Neena Neena", channel:"Anand Audio", nopage:true},
  {id:"2G-WKPylajU", film:"mr-jack", title:"Mr. Jack", type:"Video Song", label:"Arambha Vasantha", channel:"Anand Audio"},
  {id:"9qQjVnQAGys", film:"mr-jack", title:"Mr. Jack", type:"Video Song", label:"Title Track", channel:"Anand Audio"},
  {id:"zN5bKS9SlrI", film:"mr-jack", title:"Mr. Jack", type:"Lyrical Video", label:"Ee Midithake", channel:"Anand Audio"},
  {id:"9-610kZCyNE", film:"mr-jack", title:"Mr. Jack", type:"Trailer", label:"Official Trailer", channel:"Anand Audio"},
  {id:"SjHftEM6YGg", film:"mr-jack", title:"Mr. Jack", type:"Teaser", label:"Official Teaser", channel:"Anand Audio"},
  {id:"biWMAPUjAT4", film:"ui", title:"UI", type:"Trailer", label:"Warner (Kannada)", channel:"Lahari Films"},
  {id:"3T3roo-MXmc", film:"ui", title:"UI", type:"Teaser", label:"First Look Teaser", channel:"Lahari Films"}
];

// [type, tab name], in the order the tabs appear
window.VIDEO_TYPES = [["Teaser","Teasers"],["Trailer","Trailers"],["Motion Poster","Motion Posters"],
  ["Announcement","Announcements"],["Video Song","Video Songs"],["Lyrical Video","Lyrical Videos"]];

// Shows a thumbnail; the YouTube player loads in place only when clicked.
window.videoCard = v => v.image ? `
  <figure class="vcard" data-type="${v.type}">
    <img class="vposter" src="${v.image}" alt="${v.title} ${v.type}" loading="lazy">
    <figcaption><small>${v.type}</small><b>${v.title}</b><span>${v.label}</span></figcaption>
  </figure>` : `
  <figure class="vcard" data-type="${v.type}">
    <button class="vframe" data-yt="${v.id}" aria-label="Play ${v.title} ${v.type}"
      style="background-image:url('https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg'),url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')"><i></i></button>
    <figcaption><small>${v.type}</small><b>${v.title}</b><span>${v.label}${v.channel ? ' · ' + v.channel : ''}</span></figcaption>
  </figure>`;

// One block per movie. The movie with the most recently added video comes first;
// inside a block the trailer is shown before the teaser.
window.VIDEO_ORDER = ["Trailer","Teaser","Motion Poster","Announcement","Video Song","Lyrical Video"];
window.videoGroups = list => {
  const order = window.VIDEO_ORDER;
  const rank = v => (order.indexOf(v.type) + 1) || 99;
  const groups = new Map();
  list.forEach(v => { if (!groups.has(v.film)) groups.set(v.film, []); groups.get(v.film).push(v); });
  return [...groups].map(([film, vids]) => `
    <div class="vmovie">
      <h3>${vids[0].nopage ? vids[0].title : `<a href="film.html?f=${film}">${vids[0].title}</a>`}</h3>
      <div class="vrow">${vids.slice().sort((a, b) => rank(a) - rank(b)).map(videoCard).join('')}</div>
    </div>`).join('');
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-yt]'); if (!b) return;
  // only one video plays at a time: put any other player back to its thumbnail
  document.querySelectorAll('.vframe.playing').forEach(x => { x.parentNode.querySelector('.vplayer')?.remove(); x.classList.remove('playing'); x.hidden = false; });
  const f = document.createElement('iframe');
  f.className = 'vplayer';
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`;
  f.title = b.getAttribute('aria-label');
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.allowFullscreen = true;
  b.classList.add('playing'); b.hidden = true; b.after(f);
});
