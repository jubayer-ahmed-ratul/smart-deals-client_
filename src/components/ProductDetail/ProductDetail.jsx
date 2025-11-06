import React, { use,useRef } from "react";
import { useLoaderData } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const ProductDetail = () => {
  const {_id:productId} = useLoaderData();
  const bidModalRef = useRef(null);
  const{user}=use(AuthContext);

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };
const handleBidSubmit = (e) => {
  e.preventDefault();

  const name = e.target.name.value;
  const email = e.target.email.value;
  const bid = e.target.bid_price.value;
  const image = e.target.image.value;
  const contact = e.target.contact.value;

  console.log({ productId,name, email, bid, image, contact });
  const newBid={
    product:productId,
    buyer_name:name,
    buyer_email:email,
    bid_price:bid,
    status:'pending',
  }
  fetch('http://localhost:3000/bids',{
    method:'POST',
    headers:{
      'content-type':'application/json'
    },
    body:JSON.stringify(newBid)
  })
  .then(res=>res.json())
  .then(data=>{
    console.log('after placing bid',data)
  })


};


  return (
    <div className="p-4">
      {/* Product info */}
      

      <button
        onClick={handleBidModalOpen}
        className="btn btn-primary mt-4"
      >
        I want to Bid This Product
      </button>

      <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Place Your Bid</h3>
          <p className="py-2">
            Fill in your details and place your bid
          </p>

          <form onSubmit={handleBidSubmit} className="space-y-4 p-4 bg-base-100 rounded shadow-md">
            <fieldset className="border border-gray-300 p-4 rounded">
              <legend className="text-lg font-bold">Bid Form</legend>

              {/* Name + Email */}
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  name="name"
                  readOnly defaultValue={user?.displayName || ""}
                  className="input input-bordered w-1/2"
                  required
                />
                <input
                  type="email"
                  name="email"
                  readOnly defaultValue={user?.email || ""}
                  className="input input-bordered w-1/2"
                  required
                />
              </div>

              {/* Buyer Image URL */}
              <input
                type="text"
                name="image"
                placeholder="Buyer Image URL"
                className="input input-bordered w-full mt-2"
              />

              {/* Bid Price */}
              <input
                type="number"
                name="bid_price"
                placeholder="Place Your Price"
                className="input input-bordered w-full mt-2"
                required
              />

              {/* Contact Number */}
              <input
                type="text"
                name="contact"
                placeholder="Contact Number"
                className="input input-bordered w-full mt-2"
                required
              />

              {/* Buttons */}
              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => bidModalRef.current.close()}
                >
                  Close
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Bid
                </button>
              </div>
            </fieldset>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default ProductDetail;
