// preview page for the shared props (not in TIMELINE; render with --only propsheet)
(() => {
  SC.propsheet = {
    draw: (T, K, t) => {
      X([T, K], 330, 760, 0.95, 0, () => fbUnit(T, K, t, { dial: 1, hot: true }));
      X([T, K], 800, 620, 0.9, 0, () => fbTag(T, K, t, {}));
      X([T, K], 300, 1180, 1, 0, () => fbOpus(T, K, t, { spin: 1 }));
      X([T, K], 780, 1180, 0.8, 0, () => fbTank(T, K, t, { level: 0.62, cap: true, drain: 1 }));
    },
    guy: t => null, noHeadline: t => true,
  };
})();
