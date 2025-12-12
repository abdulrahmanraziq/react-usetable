import React from 'react'
import Form from 'react-bootstrap/Form';

function ColumnFilter({column}) {
    const {filterValue, setFilter} = column;
  return (
    <div>
      <Form>
        <Form.Group className="mb-3" controlId="formSearch">
          <Form.Label>Search</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Your Search"
            value={filterValue || ''}
            onChange={(e) => setFilter(e.target.value)}
          />
        </Form.Group>
      </Form>
    </div>
  )
}

export default ColumnFilter
