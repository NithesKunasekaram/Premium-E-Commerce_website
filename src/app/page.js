import Image from "next/image";
import Navbar from "./Componens/Navbar";
import Hero from "./Componens/Hero";
import About from "./Componens/About";
import Footer from "./Componens/Footer";
import Cards from "./Componens/Cards";
import MainCard from "./Componens/MainCard";
import AddToCard from "./Componens/AddToCard";
import OrderSummery from "./Componens/OrderSummery";

export default function Home() {
  return (
    <>

    <div className="">

      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Cards></Cards>
      <Footer></Footer>
      <MainCard></MainCard>
      <AddToCard></AddToCard>
      <OrderSummery></OrderSummery>

    </div>

    
    </>
  );
}
