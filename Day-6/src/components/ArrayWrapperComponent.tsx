import React, { useState } from "react";
import { Card, Button, Form, ListGroup } from "react-bootstrap";

// Generic Array Wrapper Class
class ArrayWrapper<T> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  remove(index: number): void {
    this.items.splice(index, 1);
  }

  getAll(): T[] {
    return this.items;
  }
}

const ArrayWrapperComponent: React.FC = () => {
  const [wrapper] = useState(new ArrayWrapper<string>());
  const [input, setInput] = useState("");
  const [list, setList] = useState<string[]>([]);

  const handleAdd = () => {
    if (!input.trim()) return;
    wrapper.add(input);
    setList([...wrapper.getAll()]);
    setInput("");
  };

  const handleRemove = (index: number) => {
    wrapper.remove(index);
    setList([...wrapper.getAll()]);
  };

  return (
    <Card className="p-4 shadow-sm">
      <Card.Body>
        <Card.Title>🔹 Generic Array Wrapper Class</Card.Title>
        <div className="d-flex gap-2 mb-3">
          <Form.Control
            type="text"
            placeholder="Add item..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button variant="success" onClick={handleAdd}>
            Add
          </Button>
        </div>

        <ListGroup>
          {list.map((item, index) => (
            <ListGroup.Item
              key={index}
              className="d-flex justify-content-between align-items-center"
            >
              {item}
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleRemove(index)}
              >
                ❌
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default ArrayWrapperComponent;
