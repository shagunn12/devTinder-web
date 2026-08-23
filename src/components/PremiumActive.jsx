import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const PremiumActive = () => {
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();

  const isGold = user?.membershipType === "gold";

  const planName = isGold ? "Gold Membership" : "Silver Membership";

  const planText = isGold
    ? "You have full access to all premium features."
    : "You have access to your Silver premium benefits.";

  const benefits = isGold
    ? [
        "Unlimited connection requests",
        "See who is interested in you",
        "Priority profile visibility",
        "Premium badge on your profile",
      ]
    : [
        "More connection requests",
        "See who is interested in you",
        "Premium profile access",
        "Silver membership badge",
      ];

  return (
    <div className="min-h-[80vh] bg-gray-950 text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">{isGold ? "👑" : "💎"}</div>

          <h1 className="text-4xl font-bold">
            You're a{" "}
            <span className={isGold ? "text-yellow-400" : "text-gray-300"}>
              Premium
            </span>{" "}
            Member!
          </h1>

          <p className="text-gray-400 mt-3">
            Thank you for supporting DevTinder.
          </p>

          <p className="text-gray-500 mt-1">
            Enjoy the premium features unlocked for you.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-6">
          <div className="flex flex-col md:flex-row justify-between gap-8 items-center">
            <div className="w-full">
              <p className="text-gray-400 mb-2">Current Plan</p>

              <div className="flex items-center gap-3 flex-wrap">
                <h2
                  className={`text-3xl font-bold ${
                    isGold ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  {planName}
                </h2>

                <span className="badge badge-success">Active</span>
              </div>

              <p className="text-gray-400 mt-3">{planText}</p>

              <div className="mt-6 flex gap-10 flex-wrap">
                <div>
                  <p className="text-gray-500 text-sm">Membership Type</p>

                  <p className="font-semibold capitalize mt-1">
                    {user?.membershipType}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Membership Status</p>

                  <p className="text-green-400 font-semibold mt-1">
                    Premium Active
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`w-40 h-40 rounded-full flex items-center justify-center text-7xl ${
                isGold
                  ? "bg-yellow-500/10 border border-yellow-500/30"
                  : "bg-gray-500/10 border border-gray-500/30"
              }`}
            >
              {isGold ? "👑" : "💎"}
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-6">
          <h3 className="text-2xl font-semibold mb-6">Your Premium Benefits</h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-gray-800 rounded-xl p-4"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    isGold
                      ? "bg-yellow-500/15 text-yellow-400"
                      : "bg-gray-600/30 text-gray-300"
                  }`}
                >
                  ✓
                </div>

                <p className="text-gray-200">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold">
              Thanks for being awesome! 🎉
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              You're helping DevTinder grow and build a better community for
              developers.
            </p>
          </div>

          <button
            onClick={() => navigate("/profile")}
            className={`btn ${
              isGold
                ? "bg-yellow-500 hover:bg-yellow-600 text-black border-none"
                : "btn-outline"
            }`}
          >
            View Profile →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PremiumActive;
