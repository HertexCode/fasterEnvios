import React from "react";
import Header from "../components/Header.jsx";
import Banner from "../components/Banner.jsx";

const Home = ({titulo}) => {
return(
<div className="m-0 bg-[#F2F2F2] font-[Poppins,sans-serif]">
    <Header titulo={titulo} />
    <Banner />
</div>
);
}
export default Home;
