import UseLocalStorage from "./useLocalStroage"
import "./styles.css"

export default function LightDarkMode() {

    const [theme, settheme] = UseLocalStorage("theme", "dark")

    function handleToggleTheme() {
        settheme(theme === "light" ? "dark" : "light")
    }

    console.log(theme)

    return <div className="light-dark-mode">
        <div className="container">
            <p>Hello World!</p>
            <button onClick={handleToggleTheme}>Change Theme</button>
        </div>
    </div>
}