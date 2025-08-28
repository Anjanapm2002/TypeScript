import React from "react";

type Props = {
  value: string | number;
};

const TypeHandler: React.FC<Props> = ({ value }) => {
  if (typeof value === "string") {
    return <p className="text-success">You entered a string: "{value.toUpperCase()}"</p>;
  }

  if (typeof value === "number") {
    return <p className="text-warning">You entered a number. Square: {value * value}</p>;
  }

  return <p className="text-danger">Unknown type</p>;
};

export default TypeHandler;
