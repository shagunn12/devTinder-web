import axios from "axios";
import { BASE_URL } from "../utils/constants";
import PremiumActive from "./PremiumActive";
import { useEffect, useState } from "react";

const Premium = () => {
  useEffect(() => {
    verifyPremiumUser();
  }, []);
  const [premiumUser, setPremiumUser] = useState(null);

  const verifyPremiumUser = async () => {
    const res = await axios.get(BASE_URL + "/premium/verify", {
      withCredentials: true,
    });

    if (res.data.isPremium) {
      setPremiumUser(res.data);
    }
  };

  const handleBuyClick = async (type) => {
    const order = await axios.post(
      BASE_URL + "/payment/create",
      { membershipType: type },
      { withCredentials: true },
    );

    const { amount, currency, orderId, notes, keyId } = order.data;
    const options = {
      key: keyId,
      amount,
      currency,
      name: "DevTinder",
      description: "Connect with developers",
      order_id: orderId,
      prefill: {
        name: notes.firstName + " " + notes.lastName,
        email: notes.emailId,
        contact: "9999900000",
      },
      theme: {
        color: "#F37254",
      },
      handler: verifyPremiumUser,
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return premiumUser?.isPremium ? (
    <PremiumActive user={premiumUser} />
  ) : (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-3">
        Choose Your Premium Plan
      </h1>

      <p className="text-gray-400 text-center mb-10">
        Upgrade your DevTinder experience with premium features.
      </p>

      <div className="flex flex-wrap justify-center gap-8">
        <div className="card bg-gray-900 text-white w-80 shadow-xl border border-gray-700 hover:bg-[#1a2430]">
          <div className="card-body">
            <h2 className="text-2xl font-bold">Silver</h2>

            <p className="text-4xl font-bold my-4">
              ₹999
              <span className="text-sm text-gray-400 font-normal">
                {" "}
                / month
              </span>
            </p>

            <div className="space-y-3 text-gray-300">
              <p>✓ Unlimited connection requests</p>
              <p>✓ See who is interested in you</p>
              <p>✓ Premium badge</p>
              <p>✓ Better profile visibility</p>
            </div>

            <button
              className="btn btn-primary w-full mt-7"
              onClick={() => handleBuyClick("silver")}
            >
              Buy Silver
            </button>
          </div>
        </div>

        <div className="card bg-gray-900 text-white w-80 shadow-xl border border-yellow-500 hover:bg-[#1a2430]">
          <div className="card-body">
            <div className="badge badge-warning mb-2">Most Popular</div>

            <h2 className="text-2xl font-bold">Gold</h2>

            <p className="text-4xl font-bold my-4">
              ₹1999
              <span className="text-sm text-gray-400 font-normal">
                {" "}
                / month
              </span>
            </p>

            <div className="space-y-3 text-gray-300">
              <p>✓ Everything in Silver</p>
              <p>✓ Priority matching</p>
              <p>✓ Highlighted profile</p>
              <p>✓ Premium support</p>
            </div>

            <button
              className="btn btn-warning w-full mt-7"
              onClick={() => handleBuyClick("gold")}
            >
              Buy Gold
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
