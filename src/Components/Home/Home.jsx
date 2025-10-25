import React, { use } from "react";
import { AuthContex } from "../../contex/AuthContex/AuthContex";

const Home = () => {
  const authInfo = use(AuthContex);
  console.log(authInfo);

  return <div>This is Home</div>;
};

export default Home;
