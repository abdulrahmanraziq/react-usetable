import React, { useState, useEffect } from "react";
import Form from "react-bootstrap/Form";

function GlobalFilter({ filter, setFilter }) {
  const [value, setValue] = useState(filter);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilter(value || undefined);
    }, 500); // debounce delay

    return () => clearTimeout(timeout);
  }, [value, setFilter]);

  return (
    <div>
      <Form>
        <Form.Group className="mb-3" controlId="formSearch">
          <Form.Label>Search</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Your Search"
            value={value || ""}
            onChange={(e) => setValue(e.target.value)}
          />
        </Form.Group>
      </Form>
    </div>
  );
}

export default GlobalFilter;
