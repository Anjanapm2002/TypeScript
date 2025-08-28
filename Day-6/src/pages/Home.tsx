import React from "react";
import { Container, Card } from "react-bootstrap";

const Home: React.FC = () => {
  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-sm text-center">
        <h2>✨ TypeScript Generics Demo ✨</h2>
      </Card>
    </Container>
  );
};

export default Home;
