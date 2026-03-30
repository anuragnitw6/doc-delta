import { useState } from "react";

export default function InvoiceUploadCard({ onFiles, disabled }) {
    const [isDragging, setIsDragging] = useState(false);

    const handleFiles = (files) => {
        if (!files || files.length === 0) return;
        onFiles(Array.from(files));
    };

    const prevent = (event) => {
        event.preventDefault();
        event.stopPropagation();
    };

    return (
        <div
            className={`invoice-dropzone ${isDragging ? 'dragging' : ''}`}
            onDragEnter={(e) => { prevent(e); setIsDragging(true); }}
            onDragOver={prevent}
            onDragLeave={(e) => { prevent(e); setIsDragging(false); }}
            onDrop={(e) => {
                prevent(e);
                setIsDragging(false);
                handleFiles(e.dataTransfer.files);
            }}
        >
            <div className="dropzone-content">
                <h3>Upload invoices</h3>
                <p>Drag & drop PDF, image, or text invoices here.</p>
                <label className="upload-button">
                    Choose files
                    <input
                        type="file"
                        accept=".pdf,.txt,.png,.jpg,.jpeg"
                        multiple
                        onChange={(e) => handleFiles(e.target.files)}
                        hidden
                        disabled={disabled}
                    />
                </label>
            </div>
        </div>
    );
}
