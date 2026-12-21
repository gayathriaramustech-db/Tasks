function Button()
{
const handleClick = (e) => {
    e.target.textContent="ouch!";
};
return(<button onClick={handleClick}> Click Me </button>);
}
export default Button;