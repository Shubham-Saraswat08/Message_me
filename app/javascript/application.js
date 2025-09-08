// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

import "jquery"         
import "semantic-ui"

window.$ = window.jQuery = globalThis.$ || globalThis.jQuery

document.addEventListener('turbo:load', () => {
  console.log("Turbo loaded, initializing jQuery components")
  $('.ui.dropdown').dropdown()
})

