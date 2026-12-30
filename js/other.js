// Surprise Mode Time!
  if (location.search == '?loadext=true') { 
      document.body.style.fontFamily = "Comic Sans MS"; 
      };

////////////////////// Penguinmod Search
function redirect() {
  var searchitem = document.getElementById("search");
  var url = "https://penguinmod.com/search?q=" + searchitem.value;
  window.open(url,"");
}

    const themeSelect = document.getElementById('theme-select');

    // Helper function to set a cookie (defaults to 365 days)
    function setCookie(name, value, days = 365) {
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
    }

    // Helper function to read a cookie by name
    function getCookie(name) {
      const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
      return match ? decodeURIComponent(match[1]) : null;
    }

    // Sync the <select> dropdown with the saved cookie on page load
    const savedTheme = getCookie('theme');
    if (savedTheme) {
      themeSelect.value = savedTheme;
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    // Update theme and save cookie when the user picks a new option
    themeSelect.addEventListener('change', (e) => {
      const selectedTheme = e.target.value;
      document.documentElement.setAttribute('data-theme', selectedTheme);
      setCookie('theme', selectedTheme);
    });