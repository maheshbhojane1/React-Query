import React, { useEffect, useState } from "react";
import axios from "axios"


function CustumHook(urlPath) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setError(false);
        setLoading(true);
        const response = await axios.get(urlPath);
        console.log(response.data);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        setError(true);
      }
    })();
  }, []);

  return [products, loading, error];
}

export default CustumHook;
