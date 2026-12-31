import LazyImage from "./LazyImage";

const about = [
  {
    image: "/home/delivery.webp",
    head: "Free and Fast Delivery",
    detail: "Free delivery on UCC campus",
  },
  {
    image: "/home/secure.webp",
    head: "Secure Payment",
    detail: "100% secure payment with SSL encryption",
  },
  {
    image: "/home/quality.webp",
    head: "Premium Quality",
    detail: "High-quality materials for lasting comfort",
  },
];

function About() {
  return (
    <section className="home-wrap perks" aria-label="Why CampusTees">
      {about.map((item) => (
        <div key={item.head}>
          <LazyImage src={item.image} alt="" />
          <div>
            <h3>{item.head}</h3>
            <p>{item.detail}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default About;
