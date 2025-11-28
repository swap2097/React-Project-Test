import { useState } from "react";
import MenuList from "./menu-list";
import "./styles.css"

export default function MenuItem({ item }) {
    const [displayCurrentChildren, setDisplayCurrentChildren] = useState({});

    function handleToggleChildren(getCurrentLabel) {
        setDisplayCurrentChildren({
        ...displayCurrentChildren,
        [getCurrentLabel]: !displayCurrentChildren[getCurrentLabel],
        });
    }

    return (
        <ol>
        <div className="menu-item">
            <p className="menu-label">{item.label}</p>
            {item.children && item.children.length > 0 && (
            <span
                className="toggle-icon"
                onClick={() => handleToggleChildren(item.label)}
            >
                {displayCurrentChildren[item.label] ? "−" : "+"}
            </span>
            )}
        </div>

        {item.children && item.children.length > 0 && displayCurrentChildren[item.label] && (
            <div className="child-menu">
            <MenuList list={item.children} />
            </div>
        )}
        </ol>
    );
}
