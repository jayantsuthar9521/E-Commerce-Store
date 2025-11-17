import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Product = ({ cart, setCart, items: searchItems }) => {
  const location = useLocation();

  const [items, setItems] = useState([]);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  const isSearchPage = location.pathname.startsWith("/search");

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products/categories");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.log("Category Error:", error);
    }
  };

  const fetchProducts = async () => {
    if (isSearchPage) return;

    setLoading(true);
    try {
      let url =
        selectedCategory === "all"
          ? "https://fakestoreapi.com/products"
          : `https://fakestoreapi.com/products/category/${selectedCategory}`;

      const res = await fetch(url);
      const data = await res.json();

      const formatted = data.map((p) => ({
        id: p.id,
        title: p.title,
        price: p.price,
        description: p.description.substring(0, 60) + "...",
        imgSrc: p.image,
      }));

      setItems(formatted);
    } catch (error) {
      console.log("Product Fetch Error:", error);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (!isSearchPage) {
      fetchCategories();
      fetchProducts();
    } else {
      setLoading(false);
    }
  }, [isSearchPage]);

  useEffect(() => {
    if (!isSearchPage) {
      fetchProducts();
    }
  }, [selectedCategory]);

  const addToCart = (id, price, title, description, imgSrc) => {
    const obj = { id, price, title, description, imgSrc };
    setCart([...cart, obj]);

    toast.success("Item added to cart!", {
      position: "top-right",
      autoClose: 1500,
      theme: "dark",
    });
  };

  const finalItems = isSearchPage ? searchItems : items;

  return (
    <>
      <ToastContainer />
      <div className="container my-4">
        {!isSearchPage && (
          <select
            className="form-select mb-4"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All</option>

            {categories.map((c) => (
              <option key={c} value={c}>
                {c.toUpperCase()}
              </option>
            ))}
          </select>
        )}

        {loading ? (
          <h3 className="text-center">Loading products...</h3>
        ) : finalItems.length === 0 ? (
          <h3 className="text-center">No products found</h3>
        ) : (
          <div className="row">
            {finalItems.map((product) => (
              <div
                key={product.id}
                className="col-lg-4 col-md-6 my-3 text-center"
              >
                <div className="card" style={{ width: "18rem" }}>
                  <Link
                    to={`/product/${product.id}`}
                    style={{ display: "flex", justifyContent: "center" }}
                  >
                    <img
                      src={product.imgSrc}
                      alt="product"
                      className="card-img-top"
                      style={{ width: "150px", height: "150px" }}
                    />
                  </Link>

                  <div className="card-body">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">{product.description}</p>

                    <button className="btn btn-primary mx-3">
                      ₹ {product.price}
                    </button>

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
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Product;
