/* global window, document */
;(function () {
  var key = 'synapse-theme'
  var theme = 'light'
  try {
    var saved = window.localStorage.getItem(key)
    if (saved === 'dark' || saved === 'light') {
      theme = saved
    }
  } catch {
    theme = 'light'
  }
  document.documentElement.dataset.theme = theme
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#111318' : '#F8F8F3')
  }
})()
