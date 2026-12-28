const root = document.documentElement
root.classList.add('js')

/* Mobile menu */
const menu = document.getElementById('nav-menu')
const toggle = document.getElementById('nav-toggle')

const setMenu = open => {
  menu.classList.toggle('is-open', open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.textContent = open ? 'Close' : 'Menu'
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')))
menu.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false)
    toggle.focus()
  }
})

/* Light and dark theme: follows the device until the visitor chooses */
const themeButton = document.getElementById('theme-button')
const deviceDark = window.matchMedia('(prefers-color-scheme: dark)')
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : deviceDark.matches
const labelTheme = () => { themeButton.textContent = isDark() ? 'Light mode' : 'Dark mode' }

themeButton.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark'
  try { localStorage.setItem('selected-theme', root.dataset.theme) } catch (e) {}
  labelTheme()
})
deviceDark.addEventListener('change', labelTheme)
labelTheme()

/* Underline the section being read */
const links = [...menu.querySelectorAll('a')]
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const link = links.find(a => a.hash === '#' + entry.target.id)
    if (link) link.classList.toggle('is-active', entry.isIntersecting)
  })
}, { rootMargin: '-40% 0px -59% 0px' })
document.querySelectorAll('section[id]').forEach(section => sectionObserver.observe(section))

document.getElementById('year').textContent = new Date().getFullYear()
