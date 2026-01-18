export default function FileUpload({ label, onLoad }) {
    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => onLoad(reader.result);
        reader.readAsText(file);
    };

    return (
        <div className="upload-box">
            <label>{label}</label>
            <input type="file" accept=".txt" onChange={handleFile} />
        </div>
    );
}
