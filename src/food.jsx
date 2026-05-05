function Food(){


const food1="orange";
const food2="banana";
const food3="grape";

return(
<ul>
    <li>apple</li>
    <li>{food1.toLocaleLowerCase()}</li>
    <li>{food2.toUpperCase()}</li>
    <li>{food3.toUpperCase()}</li>
</ul>
);
}
export default Food;
