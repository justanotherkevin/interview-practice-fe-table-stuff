// External Dependencies
import React from 'react';
import PropTypes from 'prop-types';

// Our Dependencies
import ProductCategoryRow from './ProductCategoryRow';
import ProductRow from './ProductRow';

const ProductTable = ({ products, filterText, inStockOnly }) => {
  // TODO: build up `rows` from `products`:
  // - skip products whose name doesn't match `filterText` (case-insensitive)
  // - skip products that aren't stocked when `inStockOnly` is true
  // - insert a <ProductCategoryRow> whenever the category changes
  // - insert a <ProductRow> for each remaining product
  const rows = [];

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

ProductTable.propTypes = {
  products: PropTypes.array.isRequired,
  filterText: PropTypes.string.isRequired,
  inStockOnly: PropTypes.bool.isRequired,
}

export default ProductTable;