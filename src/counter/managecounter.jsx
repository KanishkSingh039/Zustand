import { useCounter } from "../store"

function Count()
{
    const count=useCounter(state=>state.count);
    return(
        <div>
            <p>counting is {count}</p>
        </div>
    )
}
export default Count