"use client";

import { fetchListOfProducts } from "@/actions";
import { useEffect, useState } from "react";


function ClientPageExample() 
{
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


  // the function getListOfProducts() 
  // will run once before page losds
  // ------
  useEffect(() => {
    getListOfProducts();
  }, []);
  

  async function getListOfProducts() 
  {
    setLoading(true);
    const data = await fetchListOfProducts(); //call API actions
    console.log(data);
    
    if (data) 
    {
      setProducts(data);
      setLoading(false);
    }
    
  } //getListOfProducts()


  

  
  if (loading) return <h1>Loading data! Please wait</h1>;

  return (
    <div>
      <h1>Client page server actions example</h1>
      <ul>
        {products && products.length > 0 ? (
          products.map((item) => <li>{item.title}</li>)
        ) : (
          <h2>No products found</h2>
        )}
      </ul>
    </div>
  );

} //ClientPageExample()

export default ClientPageExample;
