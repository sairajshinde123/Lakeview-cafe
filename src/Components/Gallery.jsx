import "../styles/Gallery.css";

import gallery1 from "../assets/gallery1.jpg";
import gallery2 from "../assets/gallery2.jpg";
import gallery3 from "../assets/gallery3.jpg";
import gallery4 from "../assets/gallery4.jpg";
import gallery5 from "../assets/gallery5.jpg";
import gallery6 from "../assets/gallery6.jpg";

function Gallery() {
  return (
   <section className="gallery" id="gallery">
      <h4>OUR GALLERY</h4>

      <h2>Moments & Flavors</h2>

    <div className="gallery-grid">
  <img src={gallery1} alt="Restaurant Interior" />
  <img src={gallery2} alt="Signature Dish" />
  <img src={gallery3} alt="Cafe View" />
  <img src={gallery4} alt="Dessert" />
  <img src={gallery5} alt="Dining Area" />
  <img src={gallery6} alt="Coffee" />
</div>
    </section>
  );
}

export default Gallery;