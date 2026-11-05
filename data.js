// People shared by every version of the site. Photo paths are relative to the site root
// (pages in subfolders set <body data-root="../">). If a photo file is missing the renderer
// falls back to a placeholder with initials. `role` is shown only on organizer cards.

window.SOE_PEOPLE = {
  // Speakers and panelists
  shuran_song:       { name: "Shuran Song",       aff: "Stanford University",                  photo: "assets/speakers/shuran_song.jpg",       url: "https://shurans.github.io/" },
  manling_li:        { name: "Manling Li",        aff: "Northwestern University",              photo: "assets/speakers/manling_li.jpg",        url: "https://limanling.github.io/" },
  tianxing_chen:     { name: "Tianxing Chen",     aff: "Xspark AI & HKU", role: "Co-founder & PhD Student", photo: "assets/speakers/tianxing_chen.jpg", url: "https://tianxingchen.github.io/" },
  ranjay_krishna:    { name: "Ranjay Krishna",    aff: "University of Washington & Microsoft", photo: "assets/speakers/ranjay_krishna.jpg",    url: "https://ranjaykrishna.com/" },
  ziwei_liu:         { name: "Ziwei Liu",         aff: "NTU & Ropedia",                        photo: "assets/speakers/ziwei_liu.jpg",         url: "https://liuziwei7.github.io/" },
  jiawei_gu:         { name: "Jiawei Gu",         aff: "University of Washington",             photo: "assets/speakers/jiawei_gu.jpg",         url: "https://kuvvius.github.io/" },
  yunzhu_li:         { name: "Yunzhu Li",         aff: "Columbia University",                  photo: "assets/speakers/yunzhu_li.jpg",         url: "https://yunzhuli.github.io/" },
  matthias_niessner: { name: "Matthias Nießner",  aff: "Technical University of Munich",       photo: "assets/speakers/matthias_niessner.jpg", url: "https://www.niessnerlab.org/members/matthias_niessner/profile.html" },

  // Organizers
  ziqi_huang:  { name: "Ziqi Huang",  aff: "Nanyang Technological University", role: "Postdoctoral Fellow", photo: "assets/organizers/ziqi_huang.jpg",  url: "https://ziqihuangg.github.io/" },
  shulin_tian: { name: "Shulin Tian", aff: "Nanyang Technological University", role: "PhD Candidate",       photo: "assets/organizers/shulin_tian.jpg", url: "https://shulin16.github.io/" },
  enxin_song:  { name: "Enxin Song",  aff: "University of Pennsylvania",       role: "PhD Student",         photo: "assets/organizers/enxin_song.jpg",  url: "https://www.enxinsong.com/" },
  xinyu_lin:   { name: "Xinyu Lin",   aff: "National University of Singapore", role: "PhD Student",         photo: "assets/organizers/xinyu_lin.jpg",   url: "https://linxyhaha.github.io/" },
  jianwen_xie: { name: "Jianwen Xie", aff: "Lambda Inc.",                      role: "Research Scientist",  photo: "assets/organizers/jianwen_xie.jpg", url: "http://www.stat.ucla.edu/~jxie/" },
  sharon_li:   { name: "Sharon Li",   aff: "University of Wisconsin–Madison",  role: "Associate Professor", photo: "assets/organizers/sharon_li.jpg",   url: "https://pages.cs.wisc.edu/~sharonli/" },
  wenhu_chen:  { name: "Wenhu Chen",  aff: "Meta & University of Waterloo",    role: "Researcher",          photo: "assets/organizers/wenhu_chen.jpg",  url: "https://wenhuchen.github.io/" },
  jiajun_wu:   { name: "Jiajun Wu",   aff: "Stanford University",              role: "Assistant Professor", photo: "assets/organizers/jiajun_wu.jpg",   url: "https://jiajunwu.com/" },
};

// Who appears on each page, in display order. A page picks its lineup with
// <body data-edition="...">; pages without one use "main".
window.SOE_EDITIONS = {
  // https://the-science-of-evaluation.github.io/
  main: {
    speakers:   ["shuran_song", "manling_li", "tianxing_chen", "ranjay_krishna", "ziwei_liu", "jiawei_gu"],
    organizers: ["ziqi_huang", "shulin_tian", "enxin_song", "xinyu_lin", "jianwen_xie", "sharon_li", "wenhu_chen", "jiajun_wu"],
  },
  // https://the-science-of-evaluation.github.io/cvpr2027/
  cvpr2027: {
    speakers:   ["manling_li", "yunzhu_li", "matthias_niessner", "ziwei_liu", "ranjay_krishna", "jiawei_gu"],
    organizers: ["ziqi_huang", "shulin_tian", "enxin_song", "xinyu_lin", "tianxing_chen", "jianwen_xie", "sharon_li", "wenhu_chen", "jiajun_wu"],
  },
};
