'use client'
import Image from "next/image";
import Header from "./_components/Header";
import Banner from "./_components/Banner";
import Information from "./_components/Information";
import Articles from "./_components/Articles";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <div>
      <Header></Header>
      <Banner></Banner>
      <Information></Information>
      <Articles></Articles>
      <Footer></Footer>
    </div>
  );
}
