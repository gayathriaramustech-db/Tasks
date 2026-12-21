function List(props)
{
   const itemList=props.items;
    itemList.sort((a,b)=>b.name.localeCompare(a.name));

    const listitems=itemList.map((item)=><li key={item.id}>
                                    {item.name}: &nbsp;
                                    <b>{item.calories}</b>
                                    </li>)
    return (
    <>
    <h3>{props.category}</h3>
    <ol>{listitems} </ol>
    </>
    )
}
export default List;