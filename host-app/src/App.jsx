import React, { Suspense } from "react";

const Header = React.lazy(() => import("header/Header"));

function App() {
  return (
    <div>
      <Suspense fallback={<p>Loading Header...</p>}>
        <Header />
      </Suspense>
      <h1 style={{ textAlign: "center", marginTop: "2rem" }}>
        Host App Content
      </h1>
    </div>
  );
}

export default App;
