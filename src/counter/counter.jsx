import { useCounter } from "../store"

function Button()
{
    const increaser=useCounter(state=>state.increasecounter)
    return (
        <button onClick={increaser}>increase count</button>
    )
}
export default Button