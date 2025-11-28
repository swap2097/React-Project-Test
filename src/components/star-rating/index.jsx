import { useState } from "react"
import { FaStar } from "react-icons/fa"
// import './style.css'

export default function StarRating({noOfStars = 5}) {

    const [ranting, setRanting] = useState(0)
    const [hover, setHover] = useState(0)

    function handleClick(getCurrentIndex) {
        setRanting(getCurrentIndex)
    }
    function handleMouseMOve(getCurrentIndex) {
        setHover(getCurrentIndex)
    }
    function handleMouseLeave() {
        setHover(ranting)
    }
    return <div>
        {
            [...Array(noOfStars)].map((_, index) => {
                index += 1
                return <FaStar
                key={index}
                className={index <= (hover || ranting) ? 'active' : 'inactive'}
                onClick={() => handleClick(index)}
                onMouseMove={() => handleMouseMOve(index)}
                onMouseLeave={() => handleMouseLeave()}
                size={40}
                />
            })
        }
    </div>
}