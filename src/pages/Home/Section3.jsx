import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import Image1 from "../../assets/menu/menu1.jpeg";
import Image2 from "../../assets/menu/menu2.jpeg";
import Image3 from "../../assets/menu/menu3.jpeg";
import Image4 from "../../assets/menu/menu4.jpeg";
import Image5 from "../../assets/menu/menu5.jpeg";
import Image6 from "../../assets/menu/menu6.jpeg";
import Image7 from "../../assets/menu/menu7.jpeg";
import Image8 from "../../assets/menu/menu8.jpeg";
import Image9 from "../../assets/menu/menu9.jpeg";
import Image10 from "../../assets/menu/menu10.jpeg";
import Image11 from "../../assets/menu/menu11.jpeg";
import Image12 from "../../assets/menu/menu12.jpeg";
import Image13 from "../../assets/menu/menu13.jpeg";
import Image14 from "../../assets/menu/menu14.png";
import Image15 from "../../assets/menu/menu15.jpeg";
import Image16 from "../../assets/menu/menu16.webp";
import Cards from '../../components/Layouts/Cards';

const menuData = [
  {
    id: "0001",
    image: Image1,
    title: "🔥 Ultimate Beef Burger",
    description: "Juicy grilled beef with spicy chilli sauce, fresh tomatoes, crunchy pickles, and creamy coleslaw — a rich & bold flavor.",
    rating: 5.0,
    price: 550,
  },
  {
    id: "0002",
    image: Image2,
    title: "🍔 Classy Chicken Burger",
    description: "Crispy golden chicken layered with cheddar, smoked bacon, onion, and tangy mustard — a perfect bite.",
    rating: 4.5,
    price: 599,
  },
  {
    id: "0003",
    image: Image3,
    title: "🌶️ Spicy Zinger Burger",
    description: "A fiery fusion of zesty relish, avocado, fresh lettuce, and melty American cheese — big on taste, light on your wallet.",
    rating: 4.0,
    price: 500,
  },
  {
    id: "0004",
    image: Image4,
    title: "🍕 Signature Beef Pizza",
    description: "Savory beef, crispy bacon, onions, and cheddar cheese on a perfectly baked crust — indulgence redefined.",
    rating: 4.5,
    price: 3999,
  },
  {
    id: "0005",
    image: Image5,
    title: "🧀 Cheesy Chicken Pizza",
    description: "Double patties, extra cheddar, mustard & garden-fresh toppings — a cheesy delight worth.",
    rating: 3.5,
    price: 3500,
  },
  {
    id: "0006",
    image: Image6,
    title: "🔥 Smoky BBQ Pizza",
    description: "Tender turkey, rich BBQ sauce, cheddar, and crisp veggies — a smoky, sweet combo.",
    rating: 4.0,
    price: 4299,
  },
  {
    id: "0007",
    image: Image7,
    title: "🌯 Bihari Roll Pizza Fusion",
    description: "A creative twist with spicy patty, fresh veggies, and melty cheddar — desi vibes in every slice.",
    rating: 3.5,
    price: 4599,
  },
  {
    id: "0008",
    image: Image8,
    title: "🍝 Creamy Chicken Pasta",
    description: "Creamy and rich with cheddar, tangy sauces, and fresh onions — comfort food at its best.",
    rating: 4.3,
    price: 350,
  },
  {
    id: "0009",
    image: Image9,
    title: "🍝 Italian-Style Spaghetti",
    description: "Classic spaghetti loaded with cheesy flavor, pickles, and zingy sauces — taste of Italy.",
    rating: 4.0,
    price: 499,
  },
  {
    id: "0010",
    image: Image10,
    title: "🥘 Authentic Beef Karahi",
    description: "Richly spiced tender beef cooked in traditional masala — full desi flavor packed.",
    rating: 4.8,
    price: 2900,
  },
  {
    id: "0011",
    image: Image11,
    title: "🐔 Desi Chicken Karahi",
    description: "Juicy chicken simmered in classic tomato-onion gravy — bold flavors at a pocket-friendly price.",
    rating: 5.0,
    price: 1900,
  },
  {
    id: "0012",
    image: Image12,
    title: "🔥 Grilled BBQ Special",
    description: "Perfectly grilled and smoky BBQ bites with spicy notes and cheddar — a sizzling meal.",
    rating: 4.5,
    price: 6999,
  },
  {
    id: "0013",
    image: Image13,
     title: "🥙 Grilled Seekh Kebab",
    description: "Juicy minced meat kebabs grilled to perfection, served with mint chutney and naan — a smoky delight.",
    rating: 4.0,
    price: 1950,
  },
  {
    id: "0014",
    image: Image14, 
    title: "🥪 Classic Club Sandwich",
    description: "Triple-layered toasted sandwich with chicken, egg, lettuce, and mayo — served with fries for a hearty meal.",
    rating: 3.5,
    price: 650,
  },
  {
    id: "0015",
    image: Image15, 
    title: "🐂 Heritage Beef Mandi",
    description: "Fragrant basmati rice cooked with traditional Yemeni spices and served with tender grilled chicken — a feast in every bite.",
    rating: 5.0,
    price: 2899,
  },
  {
    id: "0016",
    image: Image16, 
    title: "🧀 Loaded Cheesy Fries",
    description: "Crispy golden fries smothered in rich melted cheese, jalapeños, and secret house sauce — the ultimate comfort snack.",
    rating: 4.5,
    price: 450,
  },
];

const renderRatingIcons = (rating) => {
  const stars = [];
  var i;

  for (i = 0; i < 5; i++)
  {
    if(rating>0.5)
    {
      stars.push(<i key={i} className='bi bi-star-fill'></i>);
      rating--;
    }

    else if(rating>0 && rating<1)
    {
      stars.push(<i key={"half"} className='bi bi-star-half'></i>);
      rating--;
    }

    else
    {
      stars.push(<i key={`empty${i}`} className='bi bi-star'></i>);
    }
  }

  return stars;
};

function Section3() {
  return (
    <section className='menu-section'>
        <Container>
            <Row>
                <Col lg={{span:8, offset:2}}  className="text-center mb-5">
                   <h2>Our Crazy Menu</h2>
                   <p className='para'> From hearty meals to light bites, our menu is crafted to satisfy every craving. Discover a variety of flavorful dishes made with fresh, high-quality ingredients.
                   </p>
                </Col>
            </Row>

            <Row>{menuData.map((cardData, index) => (
                <Cards
                  key = {index}
                  image = {cardData.image}
                  rating = {cardData.rating}
                  title = {cardData.title}
                  description = {cardData.description}
                  price = {cardData.price}
                  renderRatingIcons = {renderRatingIcons}
                />
            ))}</Row>

        </Container>
      
    </section>

  )
}

export default Section3
