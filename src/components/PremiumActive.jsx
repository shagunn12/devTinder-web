const PremiumActive = ({ user }) => {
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
          description:
            "Get faster help from our support team whenever you need.",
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
          description: "View the list of people who are interested in you.",
        },
        {
          icon: "🏅",
          title: "Premium Badge",
          description: "Stand out with the premium badge on your profile.",
        },
        {
          icon: "✨",
          title: "Better Visibility",
          description: "Get better profile visibility across DevTinder.",
        },
      ];

  return (
    <div className="min-h-[80vh] bg-[#090d15] text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">
        {/* HERO */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-green-500/20 flex items-center justify-center mb-4">
            <span className="text-3xl">👑</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold">
            You're a <span className="text-green-400">Premium</span> Member!
          </h1>

          <p className="text-gray-300 mt-4">
            Thank you for supporting DevTinder.
          </p>

          <p className="text-gray-400 mt-1">
            Enjoy all the premium features unlocked for you.
          </p>
        </div>

        {/* PLAN CARD */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl px-8 py-8 mb-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex-1 w-full">
              <p className="text-gray-400 text-sm">Current Plan</p>

              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <h2
                  className={`text-3xl font-bold ${
                    isGold ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  {planName}
                </h2>

                <span className="px-3 py-1 text-xs font-semibold rounded-md bg-yellow-500/15 text-yellow-400">
                  ACTIVE
                </span>
              </div>

              <p className="text-gray-400 mt-3">
                {isGold
                  ? "You have full access to all premium features."
                  : "Enjoy all the features included in your Silver plan."}
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-green-400 text-lg">◫</span>

                  <div className="flex items-center gap-10">
                    <span className="text-gray-400">Membership Type</span>

                    <span className="font-medium capitalize">
                      {membershipType}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-green-400 text-lg">✓</span>

                  <div className="flex items-center gap-10">
                    <span className="text-gray-400">Membership Status</span>

                    <span className="text-green-400 font-medium">
                      Premium Active
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT BADGE */}
            <div
              className={`w-48 h-48 rounded-2xl flex flex-col items-center justify-center ${
                isGold ? "bg-yellow-500/10" : "bg-gray-500/10"
              }`}
            >
              <div className="text-7xl">{isGold ? "👑" : "💎"}</div>

              <div
                className={`mt-3 font-bold uppercase tracking-widest ${
                  isGold ? "text-yellow-400" : "text-gray-300"
                }`}
              >
                {membershipType}
              </div>
            </div>
          </div>
        </div>

        {/* BENEFITS */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl px-8 py-7 mb-5">
          <h3 className="text-2xl font-bold mb-7">Your Premium Benefits</h3>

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
                    ? "md:border-r md:border-gray-700 md:pr-5"
                    : ""
                }
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-xl">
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
        <div className="bg-[#111827] border border-gray-800 rounded-2xl px-7 py-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center text-3xl">
              🎁
            </div>

            <div>
              <h3 className="text-lg font-semibold">
                Thanks for being awesome! 🎉
              </h3>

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
