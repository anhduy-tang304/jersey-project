# Cart Architecture (DB-ready)

This project currently stores cart data in browser local storage, but it is structured so we can later switch to a database-backed cart with minimal UI changes.

## Current implementation

- Provider: `src/context/CartContext.js`
- Route page: `src/pages/Cart.js`
- UI integrations:
  - `src/components/Navbar.js` (cart count badge)
  - `src/components/JerseyCard.js` (add to cart)
  - `src/pages/Product.js` (add to cart)

## Cart item schema

Each cart row uses a stable normalized shape:

- `productId` (string)
- `name`
- `team`
- `price` (number)
- `image`
- `category`
- `quantity` (number)

Normalization is done in `toCartItem()`. This prevents data inconsistencies between pages.

## Why this is easy to migrate later

All cart operations are centralized in one API surface:

- `addItem(product, qty)`
- `updateQuantity(productId, quantity)`
- `removeItem(productId)`
- `clearCart()`

When switching to DB:

1. Keep this API surface unchanged.
2. Replace local storage reads/writes with backend calls.
3. Optionally add optimistic updates for better UX.

## Suggested future backend endpoints

- `GET /api/cart`
- `POST /api/cart/items` (add item)
- `PATCH /api/cart/items/:productId` (quantity)
- `DELETE /api/cart/items/:productId`
- `DELETE /api/cart` (clear)

## Debug checklist

If cart actions do not work:

1. Verify `CartProvider` wraps `<App />` in `src/index.js`.
2. Check React console for `useCart must be used inside CartProvider`.
3. Confirm product has `_id` (needed to derive `productId`).
4. Check local storage key `ftbl_cart_v1` value in browser dev tools.
5. Verify numbers (`price`, `quantity`) are valid numeric values.
