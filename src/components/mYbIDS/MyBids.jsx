import React, { useEffect, useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = useContext(AuthContext);
  const [bids, setBids] = useState([]);
  console.log('token',user.accessToken)

  useEffect(() => {
    if (user?.email) {
     fetch(`http://localhost:3000/bids?email=${encodeURIComponent(user.email)}`, {
  headers: {
    authorization: `Bearer ${user.accessToken}`,
                  }
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("My Bids:", data);
          const sorted = [...data].sort((a, b) => b.bid_price - a.bid_price);
          setBids(sorted);
        })
        .catch((err) => console.error("Error fetching bids:", err));
    }
  }, [user]);

  const handleRemoveBid = (bidId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${bidId}`, {
          method: "DELETE",
        })
          .then((res) => {
            if (!res.ok) throw new Error("Failed to delete bid");
            setBids((prevBids) =>
              prevBids.filter((bid) => bid._id !== bidId)
            );
            Swal.fire({
              title: "Deleted!",
              text: "Your bid has been deleted.",
              icon: "success",
            });
          })
          .catch((err) => {
            console.error("Error removing bid:", err);
            Swal.fire({
              title: "Error!",
              text: "Failed to delete the bid.",
              icon: "error",
            });
          });
      }
    });
  };

  return (
    <div className="p-4">
      <h3 className="text-xl font-bold mb-4">My Bids: {bids.length}</h3>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Seller</th>
              <th>Bid Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {bids.length > 0 ? (
              bids.map((bid, index) => (
                <tr key={bid._id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={
                              bid.image ||
                              "https://img.daisyui.com/images/profile/demo/4@94.webp"
                            }
                            alt="Product"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold">{bid.title}</div>
                        <div className="text-sm opacity-50">
                          {bid.category || "N/A"}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-10 w-10">
                          <img
                            src={
                              bid.seller_image ||
                              "https://img.daisyui.com/images/profile/demo/3@94.webp"
                            }
                            alt="Seller"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-medium">
                          {bid.seller_name || "Unknown Seller"}
                        </div>
                        <div className="text-sm opacity-50">
                          {bid.location || "—"}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="font-bold text-blue-600">${bid.bid_price}</td>

                  <td>
                    <span
                      className={`badge ${
                        bid.status === "accepted"
                          ? "badge-success"
                          : bid.status === "rejected"
                          ? "badge-error"
                          : "badge-warning"
                      } badge-sm`}
                    >
                      {bid.status || "pending"}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() => handleRemoveBid(bid._id)}
                      className="btn btn-sm btn-error"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">
                  You haven’t placed any bids yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;
