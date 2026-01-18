export default function UploadCard({ title, onLoad }) {
    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => onLoad(reader.result);
        reader.readAsText(file);
    };

    return (
        <label className="upload-card">
            <div>
                <h3>{title}</h3>
                <p>Upload a .txt file</p>
            </div>
            <input type="file" accept=".txt" onChange={handleFile} hidden />
        </label>
    );
}
