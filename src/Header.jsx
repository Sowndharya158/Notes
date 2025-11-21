import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faNoteSticky } from "@fortawesome/free-regular-svg-icons";
export default function Header() {
  return (
    <header>
      <div style={{ display: "flex", alignItems: "center" }}>
        <FontAwesomeIcon
          icon={faNoteSticky}
          size="2xl"
          style={{ color: "#833AB4" }}
        />

        <h1
          style={{
            background:
              "linear-gradient(90deg, rgba(131, 58, 180, 1) 0%, rgba(253, 29, 29, 1) 50%, rgba(252, 176, 69, 1) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          NOTES
        </h1>
      </div>
      <div>
        <nav>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>User Info</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
