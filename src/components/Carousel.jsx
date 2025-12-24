import React, { useEffect, useState } from "react"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import ButtonSend from "../components/ButtonSend"
import ButtonRequest from "../components/ButtonRequest"
import Modal from "@mui/material/Modal"
import { IconButton } from "@mui/material"
import CloseIcon from "@mui/icons-material/Close"
import { useSpring, animated } from "@react-spring/web"

const Carousel = () => {
  const [images, setImages] = useState([])
  const [open, setOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  const modalFade = useSpring({
    opacity: open ? 1 : 0,
    config: { duration: 300 },
  })

  // 👉 Di sinilah kamu paste useEffect
  useEffect(() => {
    const imageURLs = [
      "/gallery1.jpeg",
      "/gallery2.jpeg",
      "/gallery3.jpeg",
      "/gallery4.jpeg",
      "/gallery5.jpeg",
      "/gallery6.jpeg",
      "/gallery7.jpeg",
      "/gallery8.jpeg",
      "/gallery9.jpeg",
      "/gallery10.jpeg",
      "/gallery11.jpeg",
      "/gallery12.jpeg",
      "/gallery13.jpeg",
      "/gallery14.jpeg",
      "/gallery15.jpeg",
      "/gallery16.jpeg",
      "/gallery17.jpeg",
      "/gallery18.jpeg",
      "/gallery19.jpeg",
      "/gallery20.jpeg",
      "/gallery21.jpeg",
      "/gallery22.jpeg",
      "/gallery23.jpeg",
      "/gallery24.jpeg",
      "/gallery25.jpeg",
      "/gallery26.jpeg",
      "/gallery27.jpeg",
      "/gallery28.jpeg",
      "/gallery29.jpeg",
      "/gallery30.jpeg",
    ]
    setImages(imageURLs)
  }, [])

  const settings = {
    centerMode: true,
    centerPadding: "30px",
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    dots: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: "50px",
          slidesToShow: 1,
          dots: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: "70px",
          slidesToShow: 1,
          dots: false,
        },
      },
    ],
  }

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl)
    setOpen(true)
  }

  const handleCloseModal = () => {
    setOpen(false)
    setSelectedImage(null)
  }

  return (
    <>
      <div className="text-white text-center text-3xl font-bold mt-10 mb-6">
        Class Gallery
      </div>
      <div id="Carousel">
        <Slider {...settings}>
          {images.map((imageUrl, index) => (
            <img
              key={index}
              src={imageUrl}
              alt={`Image ${index}`}
              onClick={() => handleImageClick(imageUrl)}
              style={{ cursor: "pointer" }}
            />
          ))}
        </Slider>
      </div>

      <div className="flex justify-center items-center gap-6 text-base mt-5 lg:mt-8">
        <ButtonSend />
        <ButtonRequest />
      </div>

      <Modal
        open={open}
        onClose={handleCloseModal}
        className="flex justify-center items-center"
      >
        <animated.div
          style={{
            ...modalFade,
            maxWidth: "90vw",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
          className="p-2 rounded-lg"
        >
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleCloseModal}
            aria-label="close"
            sx={{
              position: "absolute",
              top: "12px",
              right: "23px",
              backgroundColor: "white",
              borderRadius: "50%",
            }}
          >
            <CloseIcon />
          </IconButton>
          <div className="w-full">
            <img
              src={selectedImage}
              alt="Selected Image"
              style={{ maxWidth: "100%", maxHeight: "100vh" }}
            />
          </div>
        </animated.div>
      </Modal>
    </>
  )
}

export default Carousel