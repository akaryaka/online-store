import { useRef } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import type { GalleryItem, ImageGalleryRef } from "react-image-gallery";
import product1 from "@images/product1.png";
import product2 from "@images/product2.png";
import product3 from "@images/product3.png";
// import product4 from "@images/product4.png";
import productOil from "@images/product-oil-big.png";

const images: GalleryItem[] = [
  {
    original: product1,
    thumbnail: productOil,
  },
  {
    original: product2,
    thumbnail: productOil,
  },
  {
    original: product3,
    thumbnail: productOil,
  },
];

const MyGallery = () => {
  const galleryRef = useRef<ImageGalleryRef>(null);

  return (
    <ImageGallery
      ref={galleryRef}
      items={images}
      infinite={false}
      showNav={false}
      showPlayButton={false}
      thumbnailPosition={"left"}
      showFullscreenButton={false}
      onSlide={(index) => console.log("Slid to", index)}
    />
  );
};

export default MyGallery;
