import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";

const Premium = () => {
  const[isSubscribed,setIsSubscribed]=useState(false);
  useEffect(()=>{
    verifyMembershipUser()
  },[])
  const plans = [
    {
      name: "silver",
      //   price: 299,
      description: "A great start for your networking journey.",
      features: ["Basic Premium Access", "Connect with Developers"],
      color: "border-gray-400",
    },
    {
      name: "gold",
      //   price: 599,
      description: "Get more opportunities to grow your network.",
      features: ["All Silver Benefits", "Priority Profile Access"],
      color: "border-yellow-500",
      popular: true,
    },
    {
      name: "platinum",
      //   price: 999,
      description: "The ultimate experience for serious developers.",
      features: ["All Gold Benefits", "Exclusive Premium Access"],
      color: "border-purple-500",
    },
  ];

  const verifyMembershipUser=async()=>{
    const res=await axios.get(BASE_URL+"/payment/verify",{
      withCredentials:true
    });
    if(res.data.message==="Subscribed"){
      setIsSubscribed(true);
    }
  }


  const handleClickToBuyPlan = async (type) => {
    try {
      const order = await axios.post(
        BASE_URL + "/payment/create",
        { type },
        { withCredentials: true },
      );
      console.log(order)

      const{amount,currency,orderId,notes}=order.data.data

    const options = {
        key: order.data.keyId,
        amount: amount, 
        currency: currency,
        name: "Tincher",
        description: 'Connect to millions Developer',
        order_id: orderId, 
        prefill: {
          name: notes.fName+" "+notes.lName,
          // contact: '+919999999999'
        },
        theme: {
          color: '#F37254'
        },
        handler:verifyMembershipUser,
      };
      console.log(options.prefill);


      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {}
  };

  return isSubscribed ?("You are already member of Tincher.....🔥🔥👨🏿‍💻👨‍💻⭐"): (
    <div className="min-h-screen bg-base-200 px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold">Choose Your Membership</h1>
          <p className="mt-3 text-base-content/70">
            Unlock premium features and take your networking to the next level.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border-2 ${plan.color} bg-base-100 p-8 shadow-lg transition hover:-translate-y-2`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-yellow-500 px-4 py-1 text-sm font-semibold text-black">
                  Most Popular
                </span>
              )}

              <h2 className="text-2xl font-bold text-center">{plan.name}</h2>

              <p className="mt-3 text-center text-sm text-base-content/70">
                {plan.description}
              </p>

              <div className="mb-8 space-y-4">
                {plan.features.map((feature) => (
                  <p key={feature} className="flex items-center gap-3">
                    <span className="text-success">✓</span>
                    {feature}
                  </p>
                ))}
              </div>

              <button
                onClick={() => {
                  handleClickToBuyPlan(plan.name);
                  console.log(plan.name);
                }}
                className="btn btn-primary w-full"
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Premium;
