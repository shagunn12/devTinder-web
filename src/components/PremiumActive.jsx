import { useSelector } from "react-redux";

const PremiumActive = () => {
  const user = useSelector((store) => store.user);

  const membershipType = user?.membershipType?.toLowerCase();
  const isGold = membershipType === "gold";

  const planName = isGold ? "Gold Membership" : "Silver Membership";

  const benefits = isGold
    ? [
        {
          icon: "👥",
          title: "Unlimited Connections",
          description: "Send as many connection requests as you want.",
        },
        {
          icon: "👁",
          title: "See Who Likes You",
          description: "View the list of people who are interested in you.",
        },
        {
          icon: "⚡",
          title: "Boosted Visibility",
          description: "Your profile gets more visibility and higher priority.",
        },
        {
          icon: "🏅",
          title: "Premium Badge",
          description: "Stand out with the premium badge on your profile.",
        },
        {
          icon: "💬",
          title: "Priority Support",
          description: "Get faster help whenever you need.",
        },
      ]
    : [
        {
          icon: "👥",
          title: "Unlimited Connections",
          description: "Send as many connection requests as you want.",
        },
        {
          icon: "👁",
          title: "See Who Likes You",
          description: "View people who are interested in you.",
        },
        {
          icon: "🏅",
          title: "Premium Badge",
          description: "Stand out with a premium badge on your profile.",
        },
        {
          icon: "✨",
          title: "Better Visibility",
          description: "Get better visibility across DevTinder.",
        },
      ];

  return (
    <div className="min-h-[80vh] bg-gray-950 text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">
        {/* TOP */}
        <div className="text-center mb-8">
          <div
            className={`mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
              isGold ? "bg-yellow-500/15" : "bg-gray-400/15"
            }`}
          >
            {isGold ? "👑" : "💎"}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold">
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
            Enjoy all the premium features unlocked for you.
          </p>
        </div>

        {/* MEMBERSHIP CARD */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-7 mb-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* LEFT */}
            <div className="flex-1 w-full">
              <p className="text-gray-400 text-sm">Current Plan</p>

              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <h2
                  className={`text-2xl md:text-3xl font-bold ${
                    isGold ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  {planName}
                </h2>

                <span className="px-3 py-1 text-sm rounded-md bg-green-500/20 text-green-400 font-medium">
                  ACTIVE
                </span>
              </div>

              <p className="text-gray-400 mt-3">
                {isGold
                  ? "You have full access to all premium features."
                  : "Enjoy all the features included in your Silver plan."}
              </p>

              <div className="flex gap-10 mt-7 flex-wrap">
                <div className="flex gap-3 items-center">
                  <span className="text-green-400 text-xl">▣</span>

                  <div>
                    <p className="text-gray-500 text-sm">Membership Type</p>

                    <p className="capitalize mt-1 font-medium">
                      {membershipType}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-green-400 text-xl">✓</span>

                  <div>
                    <p className="text-gray-500 text-sm">Membership Status</p>

                    <p className="text-green-400 mt-1 font-medium">
                      Premium Active
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PREMIUM LOGO */}
            <div
              className={`w-44 h-44 rounded-2xl flex flex-col items-center justify-center ${
                isGold ? "bg-yellow-500/10" : "bg-gray-500/10"
              }`}
            >
              <div className="text-6xl">{isGold ? "👑" : "💎"}</div>

              <div
                className={`mt-3 uppercase tracking-widest font-bold ${
                  isGold ? "text-yellow-400" : "text-gray-300"
                }`}
              >
                {membershipType}
              </div>
            </div>
          </div>
        </div>

        {/* BENEFITS */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-7 mb-5">
          <h3 className="text-xl font-bold mb-6">Your Premium Benefits</h3>

          <div
            className={`grid gap-5 ${
              benefits.length === 5 ? "md:grid-cols-5" : "md:grid-cols-4"
            }`}
          >
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className={
                  index !== benefits.length - 1
                    ? "md:border-r md:border-gray-800 md:pr-5"
                    : ""
                }
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center ${
                      isGold ? "bg-green-500/20" : "bg-gray-500/20"
                    }`}
                  >
                    {benefit.icon}
                  </div>

                  <h4 className="font-semibold text-sm">{benefit.title}</h4>
                </div>

                <p className="text-gray-400 text-sm leading-6">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* THANK YOU */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-2xl">
              🎁
            </div>

            <div>
              <h3 className="font-semibold">Thanks for being awesome! 🎉</h3>

              <p className="text-gray-400 text-sm mt-1">
                You're helping DevTinder grow and build a better community for
                developers to connect and grow together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumActive;
