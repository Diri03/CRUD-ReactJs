import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  Button,
} from "react-bootstrap";
import ProductTable from "./components/ProductTable";
import ProductModal from "./components/ProductModal";
import DeleteModal from "./ui/DeleteModal";
import { getAllProducts, deleteProduct } from "./services/product.service";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productToDeleteId, setProductToDeleteId] = useState("");

  const fetchProducts = async () => {
    try {
      const data = await getAllProducts();
      setProducts(data || []);
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleDelete = (id) => {
    setProductToDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteProduct(productToDeleteId);
      toast.success("Produk berhasil dihapus!");
      fetchProducts();
      setIsDeleteModalOpen(false);
    } catch (error) {
      toast.error("Gagal menghapus produk");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <Container className="mt-5">
        <Row>
          <Col>
            <Card className="shadow-sm">
              <CardHeader className="d-flex justify-content-between align-items-center bg-white py-3">
                <h5 className="mb-0">Product Management</h5>
                <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                  + Add Product
                </Button>
              </CardHeader>
              <CardBody>
                <ProductTable
                  products={products}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />

                <ProductModal
                  product={selectedProduct}
                  onSuccess={fetchProducts}
                  isModalOpen={isModalOpen}
                  onClose={handleCloseModal}
                />

                <DeleteModal
                  isModalOpen={isDeleteModalOpen}
                  onClose={() => setIsDeleteModalOpen(false)}
                  onConfirm={handleDeleteConfirm}
                />
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
