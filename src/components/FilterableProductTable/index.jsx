// External Dependencies
import React, { Component } from 'react';

// Our Dependencies
import SearchBar from './SearchBar';
import ProductTable from './ProductTable';

class FilterableProductTable extends Component {
  // TODO: add `filterText` (string, default '') and `inStockOnly`
  // (bool, default false) to state, then pass them down to
  // SearchBar and ProductTable below.
  state = {};

  // TODO: implement a handler that updates `filterText` in state
  // and pass it to SearchBar as `onFilterTextInput`.
  handleFilterTextInput = (filterText) => {};

  // TODO: implement a handler that updates `inStockOnly` in state
  // and pass it to SearchBar as `onInStockInput`.
  handleInStockInput = (inStockOnly) => {};

  render() {
    const { products } = this.props;

    return (
      <div>
        <h1>Product Table</h1>
        <SearchBar
          filterText=""
          inStockOnly={false}
          onFilterTextInput={this.handleFilterTextInput}
          onInStockInput={this.handleInStockInput}
        />
        <ProductTable
          products={products}
          filterText=""
          inStockOnly={false}
        />
      </div>
    );
  }
}

export default FilterableProductTable;