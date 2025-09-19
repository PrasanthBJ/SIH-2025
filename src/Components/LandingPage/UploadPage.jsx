import React, { useState, useRef, useEffect } from "react";
import Webcam from "react-webcam";
import "/src/Styles/UploadPage.css";

export default function UploadPage() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [singleFile, setSingleFile] = useState(null);
    const [bulkFiles, setBulkFiles] = useState([]);
    const [cameraFile, setCameraFile] = useState(null);
    const [cameraPreview, setCameraPreview] = useState(null);
    const [message, setMessage] = useState("");
    const [showCamera, setShowCamera] = useState(false);

    const singleRef = useRef();
    const bulkRef = useRef();
    const webcamRef = useRef();

    useEffect(() => {
        return () => {
            if (cameraPreview) URL.revokeObjectURL(cameraPreview);
        };
    }, [cameraPreview]);

    // ------------------ File Upload Handlers ------------------
    function validatePDF(file) {
        return (
            file &&
            (file.type === "application/pdf" ||
                file.name.toLowerCase().endsWith(".pdf"))
        );
    }

    function handleSingleChange(e) {
        setMessage("");
        const f = e.target.files?.[0];
        if (!f) return;
        if (!validatePDF(f)) {
            setMessage("Single upload accepts PDF only.");
            setSingleFile(null);
            singleRef.current.value = "";
            return;
        }
        setSingleFile(f);
    }

    function handleBulkChange(e) {
        setMessage("");
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        const valid = files.filter(validatePDF);
        if (valid.length !== files.length) {
            setMessage("Some files were skipped — only PDFs are accepted for bulk.");
        }
        setBulkFiles(valid);
    }

    // ------------------ Camera Handlers ------------------
    function captureCamera() {
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) {
            setCameraPreview(imageSrc);
            // Convert base64 → File for upload
            const byteString = atob(imageSrc.split(",")[1]);
            const mimeString = imageSrc.split(",")[0].split(":")[1].split(";")[0];
            const ab = new ArrayBuffer(byteString.length);
            const ia = new Uint8Array(ab);
            for (let i = 0; i < byteString.length; i++) {
                ia[i] = byteString.charCodeAt(i);
            }
            const file = new File([ab], "camera-capture.jpg", { type: mimeString });
            setCameraFile(file);
            setShowCamera(false);
        }
    }

    function removeBulk(index) {
        setBulkFiles((prev) => prev.filter((_, i) => i !== index));
    }

    function clearAll() {
        setSingleFile(null);
        setBulkFiles([]);
        setCameraFile(null);
        setCameraPreview(null);
        if (singleRef.current) singleRef.current.value = "";
        if (bulkRef.current) bulkRef.current.value = "";
        setMessage("");
    }

    function handleSubmit(e) {
        e.preventDefault();
        setMessage("");
        if (!singleFile && !bulkFiles.length && !cameraFile) {
            setMessage("Add at least one file (single, bulk or camera) before submitting.");
            return;
        }

        console.group("Upload payload (demo)");
        if (singleFile) console.log("Single:", singleFile.name);
        if (bulkFiles.length) console.log("Bulk:", bulkFiles.map((f) => f.name));
        if (cameraFile) console.log("Camera:", cameraFile.name);
        console.groupEnd();

        setMessage("Files prepared — (demo) upload successful.");
        setTimeout(() => clearAll(), 1200);
    }

    // ------------------ JSX ------------------
    return (
        <div className="upl-page">
            {/* Navbar */}
            <header className="upl-topbar">
                <div className="upl-logo">Doc-Verifier</div>

                <nav className="upl-nav">
                    <a href="/" className="upl-navlink">Home</a>
                    <a href="/about" className="upl-navlink">About</a>
                    <a href="/dashboard" className="upl-navlink">Dashboard</a>
                    <a href="/help" className="upl-navlink">Help</a>
                    <a href="/" className="upl-navlink logout">Logout</a>
                </nav>

                <button
                    className={`upl-hamb ${menuOpen ? "open" : ""}`}
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((s) => !s)}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </header>

            {/* Mobile menu */}
            <div className={`upl-mobile-menu ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
                <div className="upl-mobile-content" onClick={(e) => e.stopPropagation()}>
                    <a href="/" className="mobile-link">Home</a>
                    <a href="/about" className="mobile-link">About</a>
                    <a href="/dashboard" className="mobile-link">Dashboard</a>
                    <a href="/help" className="mobile-link">Help</a>
                    <a href="/" className="mobile-link logout">Logout</a>
                </div>
            </div>

            {/* Main */}
            <main className="upl-main">
                <section className="upl-card">
                    <h1 className="upl-title">Upload & Verify Certificates</h1>
                    <p className="upl-sub">
                        Upload certificate PDFs or capture directly with your device camera.
                    </p>

                    <form className="upl-form" onSubmit={handleSubmit}>
                        <div className="upl-grid">

                            {/* Single PDF */}
                            <div className="upl-box">
                                <h3>Single PDF</h3>
                                <p className="muted">Upload one PDF certificate</p>
                                <input
                                    ref={singleRef}
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handleSingleChange}
                                    id="singleInput"
                                    className="file-input"
                                />
                                <label className="primary-btn" htmlFor="singleInput">Choose PDF</label>
                                {singleFile && <p>{singleFile.name}</p>}
                            </div>

                            {/* Bulk PDFs */}
                            <div className="upl-box">
                                <h3>Bulk PDFs</h3>
                                <p className="muted">Upload multiple PDFs</p>
                                <input
                                    ref={bulkRef}
                                    type="file"
                                    accept="application/pdf"
                                    multiple
                                    onChange={handleBulkChange}
                                    id="bulkInput"
                                    className="file-input"
                                />
                                <label className="primary-btn" htmlFor="bulkInput">Choose PDFs</label>
                                {bulkFiles.length > 0 && (
                                    <ul>
                                        {bulkFiles.map((f, i) => (
                                            <li key={i}>
                                                {f.name} <button type="button" onClick={() => removeBulk(i)}>Remove</button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            {/* Camera Upload */}
                            <div className="upl-box">
                                <h3>Camera</h3>
                                <p className="muted">Capture a certificate photo</p>

                                {!cameraPreview && !showCamera && (
                                    <button
                                        type="button"
                                        className="primary-btn"
                                        onClick={() => setShowCamera(true)}
                                    >
                                        Open Camera
                                    </button>
                                )}

                                {showCamera && (
                                    <div>
                                        <Webcam
                                            ref={webcamRef}
                                            audio={false}
                                            screenshotFormat="image/jpeg"
                                            videoConstraints={{ facingMode: "environment" }}
                                            className="camera-feed"
                                        />
                                        <button type="button" className="primary-btn" onClick={captureCamera}>
                                            Capture
                                        </button>
                                        <button type="button" className="ghost-btn" onClick={() => setShowCamera(false)}>
                                            Cancel
                                        </button>
                                    </div>
                                )}

                                {cameraPreview && (
                                    <div className="camera-preview">
                                        <img src={cameraPreview} alt="Captured" />
                                        <button type="button" className="small-link" onClick={() => { setCameraPreview(null); setCameraFile(null); }}>
                                            Retake
                                        </button>
                                    </div>
                                )}
                            </div>

                        </div>

                        <div className="form-actions">
                            <button type="submit" className="submit-btn">Submit Uploads</button>
                            <button type="button" className="ghost-btn" onClick={clearAll}>Clear</button>
                        </div>

                        {message && <div className="upl-message">{message}</div>}
                    </form>
                </section>
            </main>
        </div>
    );
}
