import image from "../public/images/Notes.avif";
import { useState } from "react";
import rightImage from "../public/images/RightImage.jpg";
export default function NewNotes() {
  const [glow, setGlow] = useState(false);

  return (
    <>
      <section style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ height: "400px", width: "20%", margin: "1rem" }}>
          <img src={image} alt="Notes" width="100%" height="100%" />
        </div>
        <div
          className={"Board" + `${glow ? " rowmode" : ""}`}
          style={{
            backgroundColor: "black",
            width: "40%",
            height: "300px",
            margin: "1rem",
            borderRadius: "2rem",
            color: "#fff",
            padding: "2rem",
            alignItems: "center",
            textAlign: "center",
            position: "relative",
            zIndex: "2",
            boxShadow: "0 0 50px rgba(255, 255, 255, 0.1)",
          }}
        >
          <div style={{ width: `${glow ? "50%" : "100%"}` }}></div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
              flexWrap: "wrap",
              width: `${glow ? "50%" : "100%"}`,
            }}
          >
            {" "}
            <h2>Keep Notes</h2>
            <p className={glow ? "glow" : ""}>
              Capture Brilliance, Unleash Creativity, Elevate Your Productivity
            </p>
            <h3>
              ✨ Turn Notes into Action
              <br /> “Every great journey starts with a single note.”
              <br /> To add a new note -
              <span>
                <button
                  style={{
                    backgroundColor: "#fcb045",
                    padding: "0.4rem",
                    borderRadius: "2px",
                    margin: "1rem",
                  }}
                  
                >
                  Add Note
                </button>
              </span>
            </h3>
          </div>
        </div>

        <div style={{ height: "400px", width: "25%", margin: "1rem" }}>
          <img src={rightImage} alt="Notes" width="100%" height="100%" />
        </div>
      </section>
      <section style={{ display: "flex" }}>
        <div
          className="robo"
          onMouseEnter={() => setGlow(true)}
          onMouseLeave={() => setGlow(false)}
          style={{
            marginLeft: "10%",
            position: "relative",
            width: "250px", // moved here
            height: "200px", // moved here
          }}
        >
          <div
            style={{
              width: "250px",
              height: "200px",
              zIndex: 2,
              position: "absolute",
            }}
          >
            <img
              src="../public/images/robo.avif"
              width="250px"
              height="200px"
              alt="robo"
              className="roboimg"
            />
          </div>
        </div>
        <div className="bubble tri-right left-top">
          <div className="bubbleText">
            Hello there! I’m here to help you capture all your amazing ideas.
            Whether it’s a quick thought, a big plan, or just something you
            don’t want to forget, we can save it all together. Taking notes is a
            small step that leads to big accomplishments, and I’m here to make
            sure nothing slips away. So go ahead, create a note, and let your
            creativity flow—I’ve got your back!
          </div>
        </div>
      </section>
    </>
  );
}
