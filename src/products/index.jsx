import { useEffect } from "react";
import { useCounter } from "../store"


function Products()
{
    const fetching=useCounter(state=>state.fetching);
    useEffect(()=>{
        fetching();
    },[]);
    const data=useCounter(state=>state.product.products);
    console.log(data);
    
    return(
        <div>
            <p>Products</p>
            <ul style={{
                display:"flex", flexWrap:"wrap"
            }}>
                {
                    data&&data.length>0?data.map(item=>{
                        return(
                            <li key={item.id} style={{
                                margin:"20px"
                            }}>{item.title}</li>
                        )
                    }):null
                }
            </ul>
        </div>
    )
}
export default Products