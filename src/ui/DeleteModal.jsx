import { Modal, Button } from "react-bootstrap";

const DeleteModal = ({ isModalOpen, onClose, onConfirm }) => {
  return (
    <Modal show={isModalOpen} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Delete Product</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>
          Are you sure you want to delete this item? If you click delete, it
          will <strong>permanently</strong> removed.
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="light" onClick={onClose} className="w-25">
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} className="w-25">
          Yes, Delete it
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DeleteModal;
