import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const ProductDetail = () => {
  const { _id: productId } = useLoaderData();
  const [bids, setBids] = useState([]);
  const bidModalRef = useRef(null);
  const { user } = use(AuthContext);

  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${productId}`,{
      headers:{
        authorization:`Bearer ${user.accessToken}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("bids fot product", data);
        setBids(data);
      });
  }, [productId,user]);

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };
  const handleBidSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = parseFloat(e.target.bid_price.value); // ensure number

    const image = e.target.image.value;
    const contact = e.target.contact.value;

    console.log({ productId, name, email, bid, image, contact });
    const newBid = {
      product: productId,
      buyer_name: name,
      buyer_email: email,
      buyer_image: user?.photoURL,
      bid_price: bid,
      status: "pending",
    };
    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            title: "Your bid has been placed!",
            icon: "success",
            draggable: true,
            timer: 1500,
          });

          //add new bid to state
          newBid._id = data.insertedId;
          setBids((prevBids) =>
            [...prevBids, newBid].sort((a, b) => b.bid_price - a.bid_price)
          );
        }
        // console.log('after placing bid',data)
      });
  };

  return (
    <div className="p-4">
      {/* Product info */}

      <div>
        <button onClick={handleBidModalOpen} className="btn btn-primary mt-4">
          I want to Bid This Product
        </button>

        <dialog
          ref={bidModalRef}
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <h3 className="font-bold text-lg">Place Your Bid</h3>
            <p className="py-2">Fill in your details and place your bid</p>

            <form
              onSubmit={handleBidSubmit}
              className="space-y-4 p-4 bg-base-100 rounded shadow-md"
            >
              <fieldset className="border border-gray-300 p-4 rounded">
                <legend className="text-lg font-bold">Bid Form</legend>

                {/* Name + Email */}
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    name="name"
                    readOnly
                    defaultValue={user?.displayName || ""}
                    className="input input-bordered w-1/2"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    readOnly
                    defaultValue={user?.email || ""}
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

      {/* bids for this product */}

      <div>
        <h3>bids for this product: {bids.length}</h3>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>sl no.</th>
                <th>Buyer name</th>
                <th>Buyer email</th>
                <th>Bid Price</th>
                <th>Actions</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}

              {bids.map((bid, index) => {
                return (
                  <tr>
                    <th>{index + 1}</th>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-12 w-12">
                            <img
                              src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                              alt="Avatar Tailwind CSS Component"
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold">{bid.buyer_name}</div>
                          <div className="text-sm opacity-50">
                            United States
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{bid.buyer_email}</td>
                    <td>{bid.bid_price}</td>
                    <th>
                      <button className="btn btn-ghost btn-xs">details</button>
                    </th>
                  </tr>
                );
              })}
            </tbody>
            {/* foot */}
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
