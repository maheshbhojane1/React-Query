import React, { useEffect, useState } from "react";
import axios from "axios";
// import CustumHook from './CustumHook'

function App() {
  // const [products, loading, error] = CustumHook('/api/products')

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {

    const controller = new AbortController()


    ;(async () => {
      try {
        setError(false);
        setLoading(true);
        const response = await axios.get("/api/products?search=" + search, {signal: controller.signal});
        console.log(response.data);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        if(axios.isCancel(error)) {
          console.log("Request Cancled ", error.message)
          return
        }
        setError(true);
        setLoading(false);
      }
    })();

    return ()=> {
      controller.abort()
    }
  }, [search]);

  

  return (
    <div>
      <h2>React Query</h2>
      <input type="text" placeholder="Search your product" value={search} onChange={(e)=> setSearch(e.target.value)}/>
      {loading && <h2>Loading....</h2>}
      {error && <h2>Somthing went wrong....</h2>}
      {!error && <h2>Numbers of products: {products.length} </h2>}
    </div>
  );
}

export default App;
