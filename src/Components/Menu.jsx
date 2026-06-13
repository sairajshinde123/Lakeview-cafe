import pastaImg from "../assets/pasta.jpg";
import pizzaImg from "../assets/pizza.jpg";
import dessertImg from "../assets/dessert.jpg";
import "../styles/Menu.css";


function Menu() {
  return (
    <section className="menu" id="menu">
      <h4>OUR SPECIALS</h4>

      <h2>Featured Dishes</h2>

      <div className="menu-cards">

        <div className="card">
          <img src={pastaImg} alt="Truffle Pasta" />
          <h3>Truffle Pasta</h3>
          <p>
            Handmade pasta served with creamy truffle sauce.
          </p>
          <button>View</button>
        </div>

        <div className="card">
        <img src={pizzaImg} alt="Signature Pizza" />
          <h3>Signature Pizza</h3>
          <p>
            Stone-baked pizza topped with fresh ingredients.
          </p>
          <button>View</button>
        </div>


        <div className="card">
         <img src={dessertImg} alt="Chocolate Dessert" />
          <h3>Chocolate Dessert</h3>
          <p>
            Rich chocolate delight crafted by our pastry chef.
          </p>
          <button>View</button>
        </div>

      </div>
    </section>
  );
}

export default Menu;