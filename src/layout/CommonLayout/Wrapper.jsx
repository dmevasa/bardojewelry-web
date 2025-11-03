import { Outlet } from "react-router-dom";
import Footer from "./footer";
import Header from "./header";
import Navbar from "./header/Subheader";
import { productget } from "../../Redux/Slice/product";
import { getwishlist } from "../../Redux/Slice/wishlist";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

const Wrapper = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(productget());
        dispatch(getwishlist());
      }, [dispatch]);
      
    return (
        <div>
            <Header />
            <Navbar />
            <div>
                <Outlet />
            </div>
            <Footer />
        </div>
    )
};

export default Wrapper;
