import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

function useFetch(URL){
    let [products, setproducts] = useState([]);
    let [error, seterror] = useState("");
    let [Isloading, setIsloading] = useState(true);

    useEffect(()=>{
        let fetchApi = async () =>{
            try{
                // let response = await fetch(URL);

                let response = await axios.get(URL);
                setproducts(response.data);

                // if(response.ok){
                // let data = await response.json();
                // setproducts(data);
                // }
                // else{
                //     throw new Error("Data not found");
                // }
            }
            catch(error){
                seterror(error.message);
            }
            finally{
                setIsloading(false);
            }
        }
        fetchApi()
    },[])
    return {products,error,Isloading,setproducts}
}

export default useFetch;