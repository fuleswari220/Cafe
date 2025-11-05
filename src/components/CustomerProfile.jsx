import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCoins, FaShoppingBag, FaUpload, FaSave } from "react-icons/fa";
import Navbar from './Navbar'; // Navbar কম্পোনেন্ট ইমপোর্ট করা হয়েছে

function CustomerProfile({ user }) {
  const [profile, setProfile] = useState({
    email: "",
    phone: "",
    address: "",
    profilePic: "",
  });
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [previewProfilePic, setPreviewProfilePic] = useState(null);
  const [orders, setOrders] = useState([]);

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    setProfile({
      email: user.email,
      phone: user.phone || "",
      address: user.address || "",
      profilePic: user.profilePic || "",
    });
    fetchOrders();
  }, [user]);

  useEffect(() => {
    if (profileImageFile) {
      const objectUrl = URL.createObjectURL(profileImageFile);
      setPreviewProfilePic(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [profileImageFile]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/order/my-orders`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfileImageFile(e.target.files[0]);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("email", profile.email);
      formData.append("phone", profile.phone);
      formData.append("address", profile.address);

      if (profileImageFile) {
        formData.append("profilePic", profileImageFile);
      }

      await axios.put(
        `${process.env.REACT_APP_API_URL}/auth/profile`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfilePicClick = () => {
    fileInputRef.current.click();
  };

  return (
    <> {/* নেভিগেশন বার এবং প্রোফাইল সেকশনকে একসাথে রেন্ডার করতে একটি React Fragment ব্যবহার করা হয়েছে */}
      <Navbar /> {/* নতুন Navbar কম্পোনেন্টটি এখানে যোগ করা হয়েছে */}
      <div className="container mx-auto p-6 pt-24 space-y-8">
        {/* Profile Section */}
        <div className="bg-white shadow-xl rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            <div
              className="relative w-32 h-32 group cursor-pointer"
              onClick={handleProfilePicClick}
            >
              <img
                src={previewProfilePic || profile.profilePic || "https://via.placeholder.com/150"}
                alt="Profile"
                className="w-full h-full rounded-full object-cover border-4 border-indigo-500/50 shadow-md transition-all duration-300 group-hover:opacity-75"
              />
              <div className="absolute bottom-0 right-0 p-1 bg-white rounded-full border border-gray-200 shadow">
                <FaUserCircle className="text-3xl text-indigo-500" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-full opacity-0 transition-all duration-300 group-hover:opacity-100">
                <FaUpload className="text-4xl text-white" />
              </div>
              <input
                type="file"
                id="profilePic"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-800">Your Profile</h2>
              <p className="text-gray-600">Update your personal details and contact information.</p>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <FaEnvelope className="text-gray-400" />
                <input
                  type="email"
                  id="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full bg-transparent outline-none text-gray-800"
                  placeholder="Email Address"
                />
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <FaPhone className="text-gray-400" />
                <input
                  type="tel"
                  id="phone"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full bg-transparent outline-none text-gray-800"
                  placeholder="Phone Number"
                />
              </div>
            </div>
            
            <div className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <FaMapMarkerAlt className="text-gray-400 mt-2" />
              <textarea
                id="address"
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                className="w-full bg-transparent outline-none text-gray-800 resize-none h-24"
                placeholder="Your Address"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-300"
            >
              <FaSave /> Update Profile
            </button>
          </form>
        </div>

        {/* Reward Coins & Order History Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-gradient-to-r from-teal-500 to-teal-600 shadow-xl rounded-2xl p-8 flex flex-col items-center justify-center text-white text-center">
            <FaCoins className="text-5xl mb-4 text-white" />
            <h3 className="text-2xl font-bold mb-1">Your Rewards</h3>
            <p className="text-5xl font-extrabold">{user?.rewardCoins || 0}</p>
            <p className="mt-1 text-sm opacity-90">Coins to spend on your next order!</p>
          </div>

          <div className="lg:col-span-2 bg-white shadow-xl rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <FaShoppingBag className="text-3xl text-gray-600" />
              <h3 className="text-2xl font-bold text-gray-800">Order History</h3>
            </div>
            {orders.length > 0 ? (
              <ul className="space-y-4">
                {orders.map((order) => (
                  <li
                    key={order._id}
                    className="p-5 border border-gray-200 rounded-xl hover:bg-gray-50 transition duration-200"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-lg text-gray-800">Order #{order._id.substring(0, 8)}</span>
                      <span className="text-xl font-bold text-gray-700">${order.amount.toFixed(2)}</span>
                    </div>
                    <div className="text-gray-500 text-sm">
                      {order.items
                        ?.map(
                          (item) => `${item.quantity}x ${item.menuItem?.name || "Item"}`
                        )
                        .join(", ")}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-center py-8">You haven't placed any orders yet.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomerProfile;