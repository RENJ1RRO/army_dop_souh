const targets = document.querySelectorAll(
  ".event, .upgrade, .faction-card, .dept-card, .raid-phase"
);

targets.forEach((el) => el.classList.add("reveal"));

const show = (el) => el.classList.add("is-visible");

if (!("IntersectionObserver" in window)) {
  targets.forEach(show);
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    // threshold 0: fire as soon as 1px is visible.
    // Large sections used to stay opacity:0 forever when
    // viewport/height never reached the old 0.12 threshold.
    { threshold: 0, rootMargin: "0px 0px -10% 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}
