import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "./Product";

const SearchItem = ({ cart, setCart }) => {
  const { term } = useParams();
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!term) {
      setFilterData([]);
      return;
    }

    const searchTerm = decodeURIComponent(term).toLowerCase();

    const fetchAndFilter = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();

        const formatted = data.map((p) => ({
          id: p.id,
          title: p.title,
          price: p.price,
          description:
            p.description.length > 60
              ? p.description.substring(0, 60) + "..."
              : p.description,
          imgSrc: p.image,
        }));

        const results = formatted.filter((item) =>
          item.title.toLowerCase().includes(searchTerm)
        );

        setFilterData(results);
        console.log(
          "[SearchItem] searchTerm:",
          searchTerm,
          "resultsCount:",
          results.length
        );
      } catch (err) {
        console.error("Search API Error:", err);
        setError("Failed to fetch products. Check console.");
      } finally {
        setLoading(false);
      }
    };

    fetchAndFilter();
  }, [term]);

  if (loading)
    return <h3 className="text-center my-5">Searching products...</h3>;
  if (error) return <h3 className="text-center my-5 text-danger">{error}</h3>;
  if (!filterData || filterData.length === 0)
    return (
      <h3 className="text-center my-5">
        No products found for "{decodeURIComponent(term || "")}"
      </h3>
    );

  return <Product cart={cart} setCart={setCart} items={filterData} />;
};

export default SearchItem;
