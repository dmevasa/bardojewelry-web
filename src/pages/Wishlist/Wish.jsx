import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { X } from 'lucide-react'
import Bright from '../../assets/icons/Bright'
import MarqueeStrip from '../../assets/icons/Marquee'
import { getwishlist, removewishlist } from '../../Redux/Slice/wishlist'
import wishlistimage from '../../assets/images/wish.png'
import { wishcreatecart } from '../../Redux/Slice/cart'  // Remove unused createcart
import { useNavigate } from 'react-router-dom'

function Wish() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const wishlist = useSelector((state) => state.wishlist.wishlist.wishlist)

  useEffect(() => {
    dispatch(getwishlist())
  }, [dispatch])

  const removewishlistproduct = (id) => {
    dispatch(removewishlist(id)).then(() => {
      dispatch(getwishlist())
    })
  }

  const addtocart = (productId) => {
    console.log(productId, "productId being sent to cart")
    dispatch(wishcreatecart(productId))
  }

  // Extract products safely
  const wishlistItems = wishlist?.length > 0 ? wishlist[0]?.product || [] : []

  // Condition to check if wishlist is empty
  const isWishlistEmpty =
    !wishlist ||
    wishlist.length === 0 ||
    (wishlist[0]?.product && wishlist[0]?.product.length === 0) ||
    (wishlist[0]?.product?.length === 1 && !wishlist[0]?.product[0]?.productimage?.length)

  return (
    <div className="space-y-6">
      {isWishlistEmpty ? (
        // === EMPTY WISHLIST VIEW ===
        <div className="flex flex-col justify-center items-center h-[400px]">
          <img
            src={wishlistimage}
            alt="Empty Wishlist"
            className="w-[200px] h-auto"
          />
          <p className="text-gray-600 mt-4 text-sm">Your wishlist is empty</p>
          <p className="mt-3">Explore more and shortlist some items.</p>
          <button className="bg-[#b4853e] text-white px-8 py-3 rounded-md cursor-pointer mt-4" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          {/* === WISHLIST HEADER === */}
          <div className="flex items-center border-b border-gray-200 pb-[10px]">
            <h2 className="text-[22px] text-gray-900">My Wishlist</h2>
            <span className="text-sm ml-[10px] text-[#b4853e]">
              {wishlistItems.length} items
            </span>
          </div>

          {/* === WISHLIST ITEMS === */}
          {wishlistItems.map((item, index) => (
            <div key={item._id || index} className="border-b border-gray-300 pb-[15px]">
              <div className="flex items-start justify-between">
                <div className="flex space-x-4 flex-1">
                  {/* Product Image */}
                  <img
                    src={item?.productimage?.[0]}
                    alt={item?.tital || 'Product'}
                    className="w-[100px] h-[120px] object-cover rounded"
                  />

                  <div className="flex-1">
                    {/* SKU + Special Deal */}
                    <div className="flex items-center space-x-2">
                      <p className="text-[#696661] text-[12px]">
                        SKU: {item?.sku || "N/A"}
                      </p>
                      {item?.specialdeal && (
                        <span className="bg-green-600 text-white text-[12px] px-2 py-[2px] inline-flex items-center space-x-1 rounded">
                          <Bright className="text-[15px]" />
                          <span>Special Deal</span>
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h4 className="text-[14px] mt-1 font-medium text-gray-800">
                      {item?.tital}
                    </h4>

                    {/* Price Section */}
                    <div className="flex items-center space-x-2 mt-1 flex-wrap">
                      <span className="text-[14px] font-semibold text-gray-900">
                        ₹{item?.price}
                      </span>
                      {item?.originalprice && (
                        <span className="text-gray-600 line-through text-[14px]">
                          ₹{item?.originalprice}
                        </span>
                      )}
                      {item?.discount && (
                        <span className="text-[#b4853e] text-[12px]">
                          ({item?.discount}% OFF)
                        </span>
                      )}
                    </div>

                    {/* Dynamic Offer Marquee */}
                    {item?.offerdescription && (
                      <div className="mt-2 w-[200px] overflow-hidden">
                        <MarqueeStrip items={[` ${item.offerdescription}`]} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Buttons for Desktop */}
                <div className="items-center space-x-5 md:flex hidden">
                  <button 
                    className="bg-[#b4853e] text-white px-2 py-2 text-[12px] rounded" 
                    onClick={() => addtocart(item.productid)}  // Fixed: use item.productid
                  >
                    Add to Cart
                  </button>
                  <button
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    onClick={() => removewishlistproduct(item._id)}
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Buttons for Mobile */}
              <div className="md:hidden w-full border-y py-1 justify-around border-gray-300 text-[#696661] text-[14px] flex">
                <button onClick={() => removewishlistproduct(item._id)}>Remove</button>
                <span className="text-[#696661]">|</span>
                <button onClick={() => addtocart(item.productid)}>Add To Cart</button>  // Fixed: use item.productid
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export default Wish