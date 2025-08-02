import { useContext, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import Header from "./Components/Header";
import Blogs from "./Components/Blogs";
import Footer from "./Components/Footer";

export default function App() {

  const {apiFetch} = useContext(AppContext);
  
  useEffect(() => {
    console.log("Calling Api");
    apiFetch();
    // console.log(apiFetch());
  },[apiFetch]);

  return(
<div className="wrapper">

<Header/>
<Blogs />
<Footer />

</div>
  );
}
