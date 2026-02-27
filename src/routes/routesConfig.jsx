import Home from "../pages/Home";
import Cart from "../pages/Cart";
import ProductDetail from "../pages/ProductDetail";
import Wishlist from "../pages/Wishlist";
import Checkout from "../pages/Checkout";
import NotFound from "../pages/NotFound";

export const routesConfig = [
  { path: "/", element: <Home /> },
  { path: "/cart", element: <Cart /> },
  { path: "/wishlist", element: <Wishlist /> },
  { path: "/checkout", element: <Checkout /> },
  { path: "/product/:id", element: <ProductDetail /> },
  { path: "*", element: <NotFound /> },
];