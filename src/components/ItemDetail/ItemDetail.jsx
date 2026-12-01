import ItemCount from "../ItemCount/ItemCount";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router";
import "./itemdetail.css";

const ItemDetail = ({ product }) => {
  const { addProductInCart, isInCart } = useContext(CartContext);

  const addToCart = (count) => {
    const newProduct = { ...product, quantity: count };

    addProductInCart(newProduct);
  }

  //evaluamos si el producto esta en el carrito
  const productIsInCart = isInCart(product.id);

  return (
    <div className="item-detail">
      <div className="img-container-item-detail">
        <img className="img-item-detail" src={product.image} alt="" />
      </div>
      <div className="text-item-detail">
        <p className="title-item-detail">{product.name}</p>
        <p className="description-item-detail">{product.description}</p>
        <p className="price-item-detail">Precio: ${product.price}</p>
        {
          product.stock < 1
          ? <p>Producto sin stock momentaneamente</p>
          : productIsInCart === true
          ? <Link to="/cart">Terminar mi compra</Link>
          : <ItemCount stock={product.stock} addToCart={addToCart} />
        }
      </div>
    </div>
  )
}

export default ItemDetail