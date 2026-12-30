import ShopMain from "../Component/ShopMain";
import { products } from "../data/products";

function Shop() {
  return (
    <div className=" ">
      <ShopMain shirts={products} />
    </div>
  );
}

export default Shop;
