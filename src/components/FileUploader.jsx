import React from "react";

function FileUploader({ onFileSelect }) {
  const handleChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    onFileSelect(file);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="file"
        accept="image/*,.pdf"
        onChange={handleChange}
      />
    </div>
  );
}

export default FileUploader;