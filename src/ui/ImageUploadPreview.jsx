import { useRef } from "react";
import { Image } from "react-bootstrap";
import { FileArrowUpFill } from "react-bootstrap-icons";

const ImageUploadPreview = ({ value, onChange, className }) => {
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      onChange(file);
    }
  };

  return (
    <div className={className}>
      <div
        onClick={handleImageClick}
        className="border border-2 border-primary rounded-3 d-flex flex-column justify-content-center align-items-center cursor-pointer overflow-hidden bg-light"
        style={{
          height: "200px",
          borderStyle: "dashed !important",
          cursor: "pointer",
        }}
      >
        {value ? (
          <Image
            src={value}
            alt="preview product"
            fluid
            className="w-100 h-100"
            style={{ objectFit: "contain" }}
          />
        ) : (
          <div className="text-center">
            <FileArrowUpFill className="text-primary mb-2" size={32} />
            <div className="text-sm font-weight-bold text-muted">
              Click to Upload
            </div>
          </div>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        className="d-none"
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ImageUploadPreview;
