import { useEffect, useState } from "react"

export default function UseLocalStorage(key, defaultValue) {

    const [value, setValue] = useState(() => {
        let currentValue

        try {
            currentValue = JSON.parse(
                localStorage.getItem(key) || String(defaultValue)
            )
        } catch (error) {
            console.log(error)
            currentValue = defaultValue
        }

        return currentValue
    })

    useEffect(() => {

        localStorage.setItem(key, JSON.stringify(value))
    },[key,value])

    // ✨ Apply theme as a body class
    useEffect(() => {
        if (key === "theme") {
        document.body.classList.remove("light", "dark");
        document.body.classList.add(value);
        }
    }, [key, value]);

    return [value, setValue]

}