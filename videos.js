// Trailers, teasers and other videos. Newest first: add a new one at the TOP of the list.
//   id    = the part after "v=" in a YouTube link
//   film  = the film's slug in films.js (also shows the video on that film's page)
//   type  = one of VIDEO_TYPES below, spelled the same way
//   image = for a poster picture instead of a video: use image:"assets/announcements/name.jpg" and no id
window.VIDEOS = [
  {id:"u3gFLAGL-Ko", film:"nelson", title:"Nelson", type:"Teaser", label:"4K Teaser (Kannada)", channel:"Anand Audio"},
  {id:"Nnyzv1N2AyQ", film:"sainika-2", title:"Sainika 2", type:"Teaser", label:"Official Teaser", channel:"Rajayogi Films"},
  {id:"65vW8_pnhG0", film:"karnatabalam-ajeyam", title:"Karnatabalam – Ajeyam", type:"Teaser", label:"Official Teaser", channel:"Rajayogi Films", nopage:true},
  {id:"FHuUAcyT3Lw", film:"bheema", title:"Bheema", type:"Teaser", label:"First Look Teaser", channel:"Anand Audio", nopage:true},
  {id:"nYuiV5D7mrE", film:"halagali", title:"Halagali", type:"Teaser", label:"First Look Teaser", channel:"Duhara Movies"},
  {id:"8GEguPTDL78", film:"ugraayudam", title:"Ugraayudam", type:"Making", label:"Making Video", channel:"Suram Movies"},
  {id:"2CDLejdCW48", film:"jimmy", title:"Jimmy", type:"Teaser", label:"Character Glimpse", channel:"Lahari Music", nopage:true},
  {id:"5BUXiZlyE9Y", film:"ui", title:"UI", type:"Announcement", label:"Sound of UI", channel:"Lahari Music"},
  {id:"1BdD90vrkFM", film:"raana", title:"Raana", type:"Trailer", label:"Action Trailer", channel:"Anand Audio", nopage:true},
  {id:"E5J7Xu3ECkg", film:"ekloveya", title:"Ek Love Ya", type:"Trailer", label:"Official Trailer", channel:"Think Music Kannada"},
  {id:"SaYrO11DXcM", film:"yrk", title:"YRK", type:"Announcement", label:"Launch Video", channel:"PRK Audio"},
  {id:"7sx21KOou_w", film:"upadhyaksha", title:"Upadhyaksha", type:"Motion Poster", label:"Motion Poster", channel:"Anand Audio", nopage:true},
  {id:"IhOR26WUAfc", film:"upadhyaksha", title:"Upadhyaksha", type:"Lyrical Video", label:"Nanage Neenu", channel:"Anand Audio", nopage:true},
  {id:"vUa7dx_BbHQ", film:"cult", title:"Cult", type:"Lyrical Video", label:"Hrudayavu Kelade", channel:"Anand Audio", nopage:true},
  {id:"sE_BatftN9c", film:"cult", title:"Cult", type:"Lyrical Video", label:"Ayyo Sivane", channel:"Anand Audio", nopage:true},
  {id:"dSX_3YWtACY", film:"rakkasapuradhol", title:"Rakkasapuradhol", type:"Trailer", label:"Official Trailer", channel:"Anand Audio", nopage:true},
  {id:"-YERLtPEtwk", film:"rakkasapuradhol", title:"Rakkasapuradhol", type:"Teaser", label:"Official Teaser", channel:"Anand Audio", nopage:true},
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
  ["Announcement","Announcements"],["Video Song","Video Songs"],["Lyrical Video","Lyrical Videos"],["Making","Making Videos"]];

// Shows a thumbnail; the YouTube player loads in place only when clicked.
// Some videos have no full-size thumbnail; YouTube then sends a small grey picture, so use the standard one.
window.thumbCheck = img => {
  if (img.naturalWidth > 120 || img.dataset.alt) return;
  img.dataset.alt = 1; img.src = img.src.replace('maxresdefault', 'sddefault');
};

window.videoCard = v => v.image ? `
  <figure class="vcard" data-type="${v.type}">
    <img class="vposter" src="${v.image}" alt="${v.title} ${v.type}" loading="lazy">
    <figcaption><small>${v.type}</small><b>${v.title}</b><span>${v.label}</span></figcaption>
  </figure>` : `
  <figure class="vcard" data-type="${v.type}">
    <button class="vframe" data-yt="${v.id}" aria-label="Play ${v.title} ${v.type}"><img src="https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg" alt="" loading="lazy" onload="thumbCheck(this)" onerror="thumbCheck(this)"><i></i></button>
    <figcaption><small>${v.type}</small><b>${v.title}</b><span>${v.label}${v.channel ? ' · ' + v.channel : ''}</span></figcaption>
  </figure>`;

// One block per movie. The movie with the most recently added video comes first;
// inside a block the trailer is shown before the teaser.
window.VIDEO_ORDER = ["Trailer","Teaser","Motion Poster","Announcement","Video Song","Lyrical Video","Making"];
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
