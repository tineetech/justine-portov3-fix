import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");

  const uploadFile = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:8000/api/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    setUrl(data.data.url);
  };

  return (
    <div className="p-6 text-white">
      <input type="file" onChange={(e) => setFile(e.target.files[0] ?? null)} />
      <button
        className="bg-blue-600 px-4 py-2 mt-3"
        onClick={uploadFile}
      >
        Upload
      </button>

      {url && (
        <div className="mt-4">
          <p>Result:</p>
          <img src={url} className="w-64 mt-2 rounded" />
        </div>
      )}
    </div>
  );
}
