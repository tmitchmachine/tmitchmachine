export default function HomePage() {
  return (
    <>
      <div className="hero-full-container background-image-container white-text-container" style={{ backgroundImage: "url('./static/assets/images/space.jpg')" }}>
        <div className="container">
          <div className="row">
            <div className="col-xs-12">
              <div className="hero-full-wrapper">
                <div className="text-content">
                  <h1>
                    <br />
                    {" "}
                    <span id="typed-strings">
                      {" "}
                      <span>Hello, I'm Travis Mitchell</span>
                      {" "}
                      <span>I'm a College Student Researcher</span>
                      {" "}
                      {/* <span>I build and launch apps in two weeks</span> */}
                      {" "}
                    </span>
                    {" "}
                    <span id="typed"></span>
                  </h1>
                  {/* Services page hidden:
                  <p style={{ marginTop: 28 }}>
                    <a
                      href="./services"
                      style={{ display: "inline-block", padding: "12px 22px", border: "1px solid #fff", color: "#fff", fontWeight: 700, background: "rgba(0, 0, 0, 0.6)" }}
                    >
                      Hire me: services and prices
                    </a>
                  </p>
                  */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
