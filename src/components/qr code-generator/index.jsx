import { useState } from "react"
import QRCode from "react-qr-code"
import "./styles.css"

export default function QRCodeGenerator() {

    const [qrCode, setQrCode] = useState("")
    const [input, setinput] = useState("")

    function handleGeneratedQRCode() {
        setQrCode(input)
    }

    return <div className="qr-container">
        <h1>QR Code Generator</h1>
        <div className="qr-input-area">
            <input onChange={(e) => setinput(e.target.value)} type="text" name="qr-code" placeholder="Enter your valur here"
            value={input} />
            <button disabled={input && input.trim() !== "" ? false : true} onClick={handleGeneratedQRCode}></button>
        </div>
        <div className="qr-display">
            <QRCode id="qr-code-value" value={qrCode} size={400} bgColor="#fff" />
        </div>
    </div>
}