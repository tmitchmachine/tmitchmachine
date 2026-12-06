export default function AboutPage() {
  return (
    <>
      <div className="section-container">
        <div className="container">
          <div className="row">
            <div className="col-xs-12">
              <div className="section-container-spacer text-center">
                <h1 className="h2">04 : About</h1>
              </div>
              <div className="row">
                <div className="col-md-10 col-md-offset-1">
                  <div className="row">
                    <div className="col-xs-12 col-md-12">
                      <h3>T Mitch Machine</h3>
                      <p>Hi! My name is Travis Mitchell. I&apos;m a college student researcher, and I build and ship software.</p>
                      <p>
                        I&apos;ve launched the Heavenya and GenPlan apps on iOS and Android, built Pinmia and Reimagine on
                        the web, and built the store tools behind New Living Style and Teywin.
                      </p>
                      {/* Services page hidden:
                      <p>
                        I take on fixed-price builds for founders and small businesses. See{" "}
                        <a href="./services">services and prices</a>, or reach out for a collaboration.
                      </p>
                      */}
                      <p>Feel free to reach out for a collaboration opportunity!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
