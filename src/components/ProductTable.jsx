import { Badge, Button, Image, Stack, Table } from "react-bootstrap";
import { Trash } from "react-bootstrap-icons";
import { PencilSquare } from "react-bootstrap-icons";
import priceFormatter from "../utils/priceFormatter";

const ProductTable = ({ products, onEdit, onDelete }) => {
  return (
    <Table responsive hover className="shadow-sm align-middle">
      <thead className="table-secondary">
        <tr>
          <th>Product</th>
          <th>Category</th>
          <th>Price</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>
              <div className="d-flex gap-2 align-items-center">
                <div
                  className="bg-light rounded-2 d-flex align-items-center justify-content-center"
                  style={{ width: "52px", height: "52px", overflow: "hidden" }}
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <span
                  className="fw-medium text-truncate"
                  style={{ maxWidth: "200px" }}
                >
                  {product.title}
                </span>
              </div>
            </td>
            <td>
              <Badge bg="secondary" className="text-dark bg-opacity-25">
                {product.category}
              </Badge>
            </td>
            <td>{priceFormatter(product.price)}</td>
            <td
              className="text-truncate"
              style={{ maxWidth: "450px", textAlign: "justify" }}
            >
              {product.description}
            </td>
            <td>
              <Stack direction="horizontal" gap={2}>
                <Button
                  onClick={() => onEdit?.(product)}
                  variant="light"
                  size="sm"
                >
                  <PencilSquare />
                </Button>
                <Button
                  onClick={() => onDelete?.(product.id)}
                  variant="light"
                  size="sm"
                >
                  <Trash />
                </Button>
              </Stack>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default ProductTable;
