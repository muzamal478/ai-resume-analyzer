"use client";
import React from "react";
import Navbar from "./components/Navbar";
import UploadResume from "./components/UploadResume";
import Result from "./components/Result";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./globals.css";

export default function Page() {
  return (
    <>
      <Navbar />
      <UploadResume />
      <Result />
      <Contact />
      <Footer />
    </>
  );
}
