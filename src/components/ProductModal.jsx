import { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col, Spinner } from "react-bootstrap";
import ImageUploadPreview from "../ui/ImageUploadPreview";
import { createProduct, updateProduct } from "../services/product.service";
import { toast } from "react-toastify";

const ProductModal = ({ isModalOpen, onClose, onSuccess, product }) => {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [dataProduct, setDataProduct] = useState({
    title: "",
    price: 0,
    description: "",
    category: "",
  });

  const isEditMode = !!product;

  const handleChange = (e) => {
    const { id, value } = e.target;
    setDataProduct((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const data = {
        title: dataProduct.title,
        price: parseFloat(dataProduct.price),
        description: dataProduct.description,
        image: imageFile || null,
        category: dataProduct.category,
      };

      if (isEditMode) {
        await updateProduct(product.id, data);
      } else {
        await createProduct(data);
      }

      setDataProduct({
        title: "",
        price: 0,
        category: "",
        description: "",
      });
      setImageFile(null);
      setImagePreview(null);

      toast.success(
        isEditMode
          ? "Product Update Successfully!!"
          : "Product Create Successfully!!",
      );

      onSuccess?.();
      onClose?.();
    } catch (error) {
      console.error(
        isEditMode ? "Failed to Update Product" : "Failed to Create Product",
        error,
      );
      toast.error(
        isEditMode
          ? "Failed to Update Product!!"
          : "Failed to Create Product!!",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isEditMode && isModalOpen && product) {
      setDataProduct({
        title: product.title,
        description: product.description,
        price: product.price,
        category: product.category,
      });
      setImagePreview(product.image ? product.image : null);
    } else if (isModalOpen) {
      setDataProduct({
        title: "",
        price: 0,
        category: "",
        description: "",
      });
      setImageFile(null);
      setImagePreview(null);
    }
  }, [isModalOpen, product, isEditMode]);

  return (
    <Modal show={isModalOpen} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {isEditMode ? "Edit Product" : "Add New Product"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={4} className="mb-3">
              <Form.Label className="small fw-bold">Image Product</Form.Label>
              <ImageUploadPreview
                value={imagePreview}
                onChange={(file) => {
                  setImageFile(file);
                  setImagePreview(URL.createObjectURL(file));
                }}
              />
            </Col>

            <Col md={8}>
              <Form.Group className="mb-3" controlId="title">
                <Form.Label>Product Name</Form.Label>
                <Form.Control
                  type="text"
                  value={dataProduct.title}
                  onChange={handleChange}
                  placeholder="Product Name"
                  required
                />
              </Form.Group>

              <Row>
                <Col>
                  <Form.Group className="mb-3" controlId="price">
                    <Form.Label>Price</Form.Label>
                    <Form.Control
                      type="number"
                      value={dataProduct.price}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3" controlId="category">
                <Form.Label>Category</Form.Label>
                <Form.Control
                  type="text"
                  value={dataProduct.category}
                  onChange={handleChange}
                  placeholder="Category Product"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3" controlId="description">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={dataProduct.description}
              onChange={handleChange}
              placeholder="Product Detail..."
            />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2 mt-3">
            <Button variant="light" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Spinner animation="border" size="sm" className="me-1" />{" "}
                  Loading...
                </>
              ) : isEditMode ? (
                "Save Change"
              ) : (
                "Create Product"
              )}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ProductModal;
