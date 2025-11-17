import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "./Product";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();

      const formatted = {
        id: data.id,
        title: data.title,
        price: data.price,
        description: data.description,
        imgSrc: data.image,
        category: data.category,
      };

      setProduct(formatted);

      fetchRelatedProducts(data.category, data.id);
    } catch (err) {
      console.log("Product Detail Error:", err);
    }
    setLoading(false);
  };

  const fetchRelatedProducts = async (category, currentID) => {
    try {
      const res = await fetch(
        `https://fakestoreapi.com/products/category/${category}`
      );
      const data = await res.json();

      const formatted = data
        .filter((p) => p.id !== Number(currentID))
        .map((p) => ({
          id: p.id,
          title: p.title,
          price: p.price,
          description: p.description.substring(0, 60) + "...",
          imgSrc: p.image,
        }));

      setRelatedProducts(formatted);
    } catch (err) {
      console.log("Related products error:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const addToCart = (id, price, title, description, imgSrc) => {
    const obj = { id, price, title, description, imgSrc };
    setCart([...cart, obj]);

    toast.success("Item added to cart!", {
      position: "top-right",
      autoClose: 1500,
      theme: "dark",
    });
  };

  if (loading || !product) {
    return <h2 className="text-center mt-5">Loading product...</h2>;
  }

  return (
    <>
      <ToastContainer />

      {/* Main Product */}
      <div className="container con">
        <div className="img">
          <img src={product.imgSrc} alt="" />
        </div>

        <div className="text-center">
          <h1 className="card-title">{product.title}</h1>
          <p className="card-text">{product.description}</p>

          <button className="btn btn-primary mx-3">₹ {product.price}</button>

          <button
            onClick={() =>
              addToCart(
                product.id,
                product.price,
                product.title,
                product.description,
                product.imgSrc
              )
            }
            className="btn btn-warning"
          >
            Add To Cart
          </button>
        </div>
      </div>

      <h1 className="text-center mt-5">Related Products</h1>
      <Product cart={cart} setCart={setCart} items={relatedProducts} />
    </>
  );
};

export default ProductDetail;
