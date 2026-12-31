import "../home.css";
import "../my-pages.css";
import EmptyRail from "./EmptyRail";
import Navbar from "./Navbar";

function NotFound() {
  return (
    <>
      <Navbar />
      <main className="my-page">
        <div className="home-wrap">
          <header className="my-head">
            <h1>Page not found</h1>
          </header>
          <EmptyRail
            title="This one's blank"
            text="The link may be old, or the address may have a typo. The shirts are all still in the shop."
            action="Go to shop"
          />
        </div>
      </main>
    </>
  );
}

export default NotFound;
