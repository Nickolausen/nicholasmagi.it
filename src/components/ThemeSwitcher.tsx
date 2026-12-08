import "./ThemeSwitcher.module.css";
import ReactSwitch from "react-switch";
import { useEffect, useState } from "react";
import LightOffIco from "./icons/LightOffIco";
import LightOnIco from "./icons/LightOnIco";

type Props = {
  className?: string;
};

const DEFAULT_THEME: string = "dark" 

export default function ThemeSwitcher({ className }: Props) {
  const [currentTheme, setCurrentTheme] = useState<string | null>(
    localStorage.getItem("theme") ?? DEFAULT_THEME,
  );
  const [isDarkModeOn, setIsDarkModeOn] = useState<boolean>(
    (localStorage.getItem("theme") ?? DEFAULT_THEME) === "dark",
  );

  function toggleTheme() {
    const newTheme = currentTheme ?
      (currentTheme === "dark" ?
        "light" :
        "dark") :
      DEFAULT_THEME;

    document.querySelector("html")?.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    setIsDarkModeOn(!isDarkModeOn);
    setCurrentTheme(newTheme);
  }

  useEffect(() => {
    document
      .querySelector("html")
      ?.setAttribute("data-theme", currentTheme || "dark");
  }, [currentTheme]);

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (evt) => {
      if (evt.matches) {
        toggleTheme();
      }
    });

  return (
    <>
      <ReactSwitch
        className={className}
        checked={isDarkModeOn}
        onChange={toggleTheme}
        offColor="#3836b5"
        onColor="#FFBF00"
        activeBoxShadow="0px 0px 1px 2px rgb(104, 104, 101)"
        uncheckedIcon={
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              fontSize: 10,
            }}
          >
            <LightOffIco />
          </div>
        }
        checkedIcon={
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              fontSize: 20,
            }}
          >
            <LightOnIco />
          </div>
        }
      ></ReactSwitch>
    </>
  );
}
