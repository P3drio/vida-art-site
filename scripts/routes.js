// Page twins, shared by the build and the site check.
// [Spanish, English]. English is the primary language at the root; Spanish lives under /es/.
const pairs = [
  ["/es/", "/"], ["/es/about/", "/about/"], ["/es/academy/", "/academy/"],
  ["/es/academy/programas/", "/academy/programs/"], ["/es/academy/campus/", "/academy/campuses/"],
  ["/es/academy/campus/heritage/", "/academy/campuses/heritage/"], ["/es/academy/campus/somerset/", "/academy/campuses/somerset/"],
  ["/es/academy/eventos/", "/academy/events/"], ["/es/academy/tienda/", "/store/"],
  ["/es/inscripcion/", "/enrollment/"], ["/es/blog/", "/blog/"], ["/es/blog/after-school/", "/blog/after-school/"],
  ["/es/blog/arte-y-aprendizaje/", "/blog/arts-and-learning/"], ["/es/blog/la-huella/", "/blog/la-huella/"],
  ["/es/contact/", "/contact/"], ["/es/la-huella/", "/la-huella/"], ["/es/consulting/", "/consulting/"],
  ["/es/consulting/services/", "/consulting/services/"], ["/es/consulting/approach/", "/consulting/approach/"],
  ["/es/consulting/about/", "/consulting/about/"], ["/es/consulting/la-huella/", "/consulting/la-huella/"],
  ["/es/consulting/contact/", "/consulting/contact/"]
];

module.exports = { pairs };
