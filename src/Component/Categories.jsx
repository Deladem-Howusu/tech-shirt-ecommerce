import { useEffect, useRef, useState } from "react";
import { shelves } from "../data/homeShelves";

/** Sticky list of departments that follows the shelf being read. */
function Categories() {
  const [active, setActive] = useState(null);
  const listRef = useRef(null);

  useEffect(() => {
    // A thin band below the bars decides which shelf counts as current.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else {
            setActive((current) =>
              current === entry.target.id ? null : current,
            );
          }
        }
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    for (const shelf of shelves) {
      const section = document.getElementById(shelf.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector('[aria-current="true"]');
    if (!link) return;
    list.scrollTo({
      left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <nav className="department-bar" aria-label="Departments">
      <div className="home-wrap department-list" ref={listRef}>
        {shelves.map((shelf) => (
          <a
            key={shelf.id}
            href={`#${shelf.id}`}
            aria-current={active === shelf.id ? "true" : undefined}
          >
            {shelf.name}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Categories;
