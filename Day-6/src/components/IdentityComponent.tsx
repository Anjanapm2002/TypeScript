import React, { useState } from "react";
import { Card, Button, Form } from "react-bootstrap";

// Generic identity function
function identity<T>(value: T): T {
  return value;
}

const IdentityComponent: React.FC = () => {
  const [input, setInput] = useState<string>("");
  const [output, setOutput] = useState<string>("");

  const handleSubmit = () => {
    const result = identity(input);
    setOutput(result);
    setInput(""); // clear input after submit
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  return (
    <Card className="p-4 shadow-sm">
      <Card.Body>
        <Card.Title>🔹 Generic Identity Function</Card.Title>
        <Form.Control
          type="text"
          placeholder="Enter something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="mb-3"
        />
        <div className="d-flex gap-2">
          <Button variant="primary" onClick={handleSubmit}>
            Show Identity
          </Button>
          <Button variant="secondary" onClick={handleClear}>
            Clear
          </Button>
        </div>
        {output && (
          <div className="mt-3">
            <b>Output:</b> {output}
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default IdentityComponent;
