import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

function Productsform({ show, handleClose, onSave, editingProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
   const [category, setCategory] = useState("");
 useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(editingProduct.price);
      setDescription(editingProduct.description);
      setStatus(editingProduct.status );
       setCategory(editingProduct.category );
    } else {
      setName("");
      setPrice("");
      setDescription("");
      setStatus("");
       setCategory("");
    }
  }, [editingProduct]);

  const handleSubmit = () => {
    if (!name || !price || !description || ! status || ! category) {
      alert("Please fill in all fields!");
      return;
    }

    const newProduct = {
      id: editingProduct ? editingProduct.id : Date.now(),
      name,
      price,
      description,
      status,
      category,
    };

    onSave(newProduct);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="sm"  className="modaltable">
      <Modal.Header >

        <Modal.Title>
          {editingProduct ? "Edit Product" : "Add Product"}                 <Button  onClick={handleClose} >×</Button>
        </Modal.Title>          
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group >
            <Form.Label>Product Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>
             <Form.Group >
            <Form.Label>Status</Form.Label>
          <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
    <option value="">-- Select Category --</option>
    <option value="available">available</option>
    <option value="outofstock">out of stock</option>
   
  </Form.Select>
          </Form.Group>

          <Form.Group >
            <Form.Label>Price (DA)</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </Form.Group>

          <Form.Group >
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter product description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>
      <Form.Group>
  <Form.Label>Category</Form.Label>
  <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
    <option value="">-- Select Category --</option>
    <option value="Bouquet">Bouquet</option>
    <option value="Arrangement">Arrangement</option>
    <option value="Plant">Plant</option>
    <option value="Special">Special</option>
  </Form.Select>
</Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="success" onClick={handleSubmit}>
          {editingProduct ? "Update" : "Add"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default Productsform