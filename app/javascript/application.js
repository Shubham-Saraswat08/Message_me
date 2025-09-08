// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

import "jquery"         
import "semantic-ui"

window.$ = window.jQuery = globalThis.$ || globalThis.jQuery

$(function () {
  console.log("DOM ready, $ exists:", !!window.$)
  $('.ui.dropdown').dropdown()
})
