
const THEME_KEY = "theme";

const themeButtons = document.querySelectorAll(
  ".header__theme-menu-button"
);

const themes = ["light", "dark", "auto"];

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);

    return themes.includes(savedTheme) ? savedTheme : "auto";
  } catch {
    return "auto";
  }
}

function updateActiveButton(theme) {
  themeButtons.forEach((button) => {
    const isActive = button.classList.contains(
      `header__theme-menu-button_type_${theme}`
    );

    button.classList.toggle(
      "header__theme-menu-button_active",
      isActive
    );

    button.disabled = isActive;
  });
}

function setTheme(theme) {
  if (!themes.includes(theme)) {
    theme = "auto";
  }

  document.documentElement.classList.remove(
    "theme-light",
    "theme-dark",
    "theme-auto"
  );

  document.documentElement.classList.add(`theme-${theme}`);

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Страница продолжает работать без сохранения темы.
  }

  updateActiveButton(theme);
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const themeClass = [...button.classList].find((className) =>
      className.includes("_type_")
    );

    if (!themeClass) {
      return;
    }

    const theme = themeClass.split("_type_")[1];

    setTheme(theme);
  });
});

setTheme(getSavedTheme());
