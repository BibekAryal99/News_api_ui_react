import React, {  useEffect, useState } from 'react'
import Navabar from './components/Navabar'
import Home from './components/Home'
import Footer from './components/Footer'
import axios from "axios";
 import './App.css';
const App = () => {
  const [news, setNews] = useState([]);

  
    const filteredNews = async (category) => {
      let link = "";
      if(category && category !=="everything") {
        link = `https://newsapi.org/v2/top-headlines?country=np&category=${category}&apiKey=a9b81b5320eb48439a3ff3e54b248f1a`;
      } else {
        link = "https://newsapi.org/v2/everything?q=keyword&apiKey=a9b81b5320eb48439a3ff3e54b248f1a";
      }
      const {data} = await axios.get(link);
      setNews(data.articles);
      console.log(data.articles);
    }
  
  useEffect(() => {
    filteredNews();
  }, []);
  return (
    <>
    <Navabar filteredNews={filteredNews} />
    <Home news={news} />
    <Footer />
    </>
  )
}

export default App
