import cart from './assets/cart.jpg'

function Header()
{
    return(
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'10px'}}>
        <img src={cart} style={{height:'50px',width:'50px'}}/>
        <h1 className="title">Simple shopping cart</h1>
        </div>
    );
}
export default Header