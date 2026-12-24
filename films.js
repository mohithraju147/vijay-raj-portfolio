// Film data. Order here = order of cards on the home page.
// Fill in any optional field (year, director, language, genre, cast, synopsis, trailer, stills, poster)
// and it appears automatically on the film's page. Empty fields are hidden.
window.FILMS = [
  {slug:"ui", title:"UI", role:"Film Editor", status:"Released",
   bg:"linear-gradient(160deg,#a01510,#2b0504)", tint:"#b3120f", accent:"#e8a9a0"},
  {slug:"the-vacant-house", title:"The Vacant House", role:"Film Editor", status:"Released", director:"Ester Noronha",
   bg:"linear-gradient(180deg,#0e1a24,#050a0d)", tint:"#3a6a8a", accent:"#d9d3c4"},
  {slug:"mr-jack", title:"Mr. Jack", role:"Film Editor", status:"Released",
   bg:"linear-gradient(160deg,#a8793f,#2b1c0d)", tint:"#c98a4b", accent:"#f1dfc2"},
  {slug:"halagali", title:"Halagali", role:"Film Editor", status:"Ongoing",
   bg:"linear-gradient(160deg,#222,#050505)", tint:"#8a6a3a", accent:"#d4a96a"},
  {slug:"ugraayudam", title:"Ugraayudam", role:"Film Editor", status:"Ongoing", director:"Puneeth Rudranag", cast:["Sriimurali"], pos:"85% center",
   bg:"linear-gradient(0deg,#6a2a0a,#241008 60%,#8a4a14)", tint:"#c9601a", accent:"#e8e0d0"},
  {slug:"nelson", title:"Nelson", role:"Film Editor", status:"Ongoing", director:"Arun Kumar M",
   bg:"linear-gradient(160deg,#b0130e,#2a0403)", tint:"#b3120f", accent:"#ff2b20"},
  {slug:"sainika-2", title:"Sainika 2", role:"Film Editor", status:"Recently Started", director:"Puneeth Rudranag", cast:["C P Yogeeshwara","Dhyan Yogeeshwara"],
   bg:"linear-gradient(160deg,#4a4540,#111)", tint:"#7a7268", accent:"#e6dfd4"},
  {slug:"yrk", title:"YRK", role:"Film Editor", status:"Ongoing", director:"Puneeth Rudranag", cast:["Yuva Rajkumar"],
   bg:"linear-gradient(160deg,#5a2a0c,#0b0504)", tint:"#a8641f", accent:"#e2c28a"},
  {slug:"the-villain", title:"The Villain", role:"Associate Editor", status:"Released", director:"Prem", cast:["Kichcha Sudeepa","Dr. Shivaraj Kumar"]},
  {slug:"ekloveya", title:"Ek Love Ya", role:"Associate Editor", status:"Released"},
  {slug:"shiva-143", title:"Shiva 143", role:"Associate Editor", status:"Released"},
  {slug:"raymo", title:"Raymo", role:"Associate Editor", status:"Released", year:"2022", director:"Pavan Wadeyar", cast:["Ishaan"]},
  {slug:"college-kumar", title:"College Kumar", role:"Associate Editor", status:"Released", director:"Hari Santhosh", language:"Telugu–Tamil"},
  {slug:"kaaneyadavara-bhagge-prakatane", title:"Kaaneyadavara Bhagge Prakatane", role:"Associate Editor", status:"Released", director:"Anil Kumar"}
];
// Defaults for associate-editor films (no poster artwork yet)
window.FILM_DEFAULT = {bg:"linear-gradient(160deg,#2a2018,#0a0806)", tint:"#8a6a3a", accent:"#d9cdb9"};
