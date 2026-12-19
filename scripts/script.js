
const THEME_KEY = "theme";

const themeButtons = document.querySelectorAll(
  ".header__theme-menu-button"
);

function setTheme(theme) {
  document.documentElement.classList.remove(
    "theme-light",
    "theme-dark",
    "theme-auto"
  );

  document.documentElement.classList.add(`theme-${theme}`);

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.warn("Не удалось сохранить цветовую схему.", error);
  }

  updateActiveButton(theme);
}

function updateActiveButton(theme) {
  themeButtons.forEach((button) => {
    button.classList.remove("header__theme-menu-button_active");
    button.removeAttribute("disabled");
  });

  const activeButton = document.querySelector(
    `.header__theme-menu-button_type_${theme}`
  );

  if (activeButton) {
    activeButton.classList.add("header__theme-menu-button_active");
    activeButton.setAttribute("disabled", "");
  }
}

function getSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (["light", "dark", "auto"].includes(savedTheme)) {
      return savedTheme;
    }
  } catch (error) {
    console.warn("Не удалось прочитать сохранённую тему.", error);
  }

  return "auto";
}

function initTheme() {
  const theme = getSavedTheme();

  document.documentElement.classList.add(`theme-${theme}`);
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

    const selectedTheme = themeClass.split("_type_")[1];

    setTheme(selectedTheme);
  });
});

initTheme();
