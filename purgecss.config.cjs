module.exports = {
  content: ['index.html', 'js/*.js'],
  css: ['css/lf2.css'],
  safelist: { standard: ['is-in', 'is-open', 'is-fixed', 'js-motion', 'rv', 'cc-open', 'is-on', 'peek', 'btn-pulse'], greedy: [/^cc-/] },
  keyframes: true,
  fontFace: false,
  variables: false
};
