
const Item =({item,onDeleteItem,onhandleToggle}) => {
    return (
        <li>
            <input type="checkbox" value={item.packed} onChange={() =>onhandleToggle}/>
            <span style={item.packed ? {textDecoration:"line-through"} :{color:"red",background:"green"}}>{item.quantity} {item.description}</span>
            <button style={{color:"red"}} onClick={() =>onDeleteItem(item.id)}>X</button>
        </li>
    )
}

export default Item