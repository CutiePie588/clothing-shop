import React from "react";
import { useParams } from "react-router-dom";
import img1 from "../assets/featured_img1.webp";
import img1_2 from "../assets/featured_img1-2.webp";
import img2 from "../assets/featured_img2.webp";
import img2_2 from "../assets/featured_img2-2.webp";
import img4 from "../assets/featured_img4.webp";
import img4_2 from "../assets/featured_img4-2.webp";
import img5 from "../assets/featured_img5.webp";
import img5_2 from "../assets/featured_img5-2.webp";

const featured_products = [
  {
    id: 1,
    title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
    price: "2,300",
    visible_image: img1,
    hover_image: img1_2,
    discount: "20% off",
    sold_out: "Sold Out",
    is_new: true,
  },
  {
    id: 2,
    title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
    price: "2,300",
    visible_image: img2,
    hover_image: img2_2,
    discount: "20% off",
    sold_out: "Sold Out",
    is_new: true,
  },
  {
    id: 3,
    title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
    price: "2,300",
    visible_image: img4,
    hover_image: img4_2,
    discount: "20% off",
    sold_out: "Sold Out",
    is_new: true,
  },
  {
    id: 4,
    title: "3 Piece Unstitched Printed Lawn Suit CLP-52068",
    price: "2,300",
    visible_image: img5,
    hover_image: img5_2,
    discount: "20% off",
    sold_out: "Sold Out",
    is_new: false,
  },
];

const SingleProduct = () => {
  const { id } = useParams();
  const productId = parseInt(id);
  const product = featured_products.find((p) => p.id === productId);

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }
  return (
    <div className="mx-10 my-10">
      <div className="flex flex-col">
        <div></div>
        <div className="flex md:flex-row flex-col gap-6">
          <div>
            <img src={product.visible_image} alt={product.title} />
          </div>
          <div>
            <div>
              <h2>{product.title}</h2>
              <div>
                <button>-</button>
                <p>1</p>
                <button>+</button>
              </div>
            </div>
            <div>
              <p>Price:</p>
              <p>{product.price}</p>
            </div>
            <hr />
            <div>
              <p>Discription:</p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Necessitatibus, eum.
              </p>
              <ul>
                <li>Lorem, ipsum dolor.</li>
                <li>Lorem, ipsum dolor.</li>
                <li>Lorem, ipsum dolor.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
