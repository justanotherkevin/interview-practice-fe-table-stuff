# Interview Exercise: Filterable Product Table

45-minute React coding exercise, adapted from the classic ["Thinking in React"](https://react.dev/learn/thinking-in-react) product table.

## Setup

```shell
npm install
npm run dev
```

Open the printed local URL. You should see a heading, a search box, an "Only show products in stock" checkbox, and an empty table — none of it wired up yet.

## Scenario

You're given a partially-built product table:

- `SearchBar` (given, fully working) — renders the text input and checkbox, and calls `onFilterTextInput` / `onInStockInput` whenever the user types or toggles the checkbox.
- `ProductCategoryRow` and `ProductRow` (given, fully working) — presentational rows for a category heading and a single product.
- `FilterableProductTable` (**stub** — `src/components/FilterableProductTable/index.jsx`) — owns the filter state. Currently has no state and passes hardcoded empty values down.
- `ProductTable` (**stub** — `src/components/FilterableProductTable/ProductTable/index.jsx`) — should filter and group products into rows. Currently always renders an empty table body.

Your job is to fill in the two stubs so the table actually filters.

## Requirements (time-boxed to ~45 min)

**0–5 min** — Read through the given components, run the app, ask any clarifying questions.

**5–25 min — Core requirement 1: search filter**
In `FilterableProductTable`, track `filterText` in state and wire it up to `SearchBar` and `ProductTable`. In `ProductTable`, filter products to only those whose name contains `filterText` (case-insensitive).

**25–35 min — Core requirement 2: in-stock filter**
Track `inStockOnly` in state the same way. In `ProductTable`, when `inStockOnly` is true, exclude products where `stocked` is false. Both filters should combine (AND).

**35–45 min — Stretch goals** (pick any if time remains):
- Only render a `ProductCategoryRow` for a category if it has at least one visible product.
- Show a "No products found" message when the filtered list is empty.
- Debounce the search input so filtering doesn't run on every keystroke.

## Acceptance criteria

- [ ] Typing in the search box filters visible rows live, matching on product name, case-insensitive.
- [ ] Checking "Only show products in stock" hides any product where `stocked` is `false`.
- [ ] Both filters apply together.
- [ ] A category heading only appears above rows that belong to it.

## Notes

- The original repo's test suite was removed on purpose so it doesn't give away the implementation — this is meant to be practiced cold, the way it'd come up in an interview.
- No additional libraries are needed; plain `useState`/class state and array methods are enough.
