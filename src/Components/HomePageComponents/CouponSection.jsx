import { toast, ToastContainer } from "react-toastify";

const coupons = [
  {
    code: "DREAM10",
    discount: "10% OFF",
    condition: "For new tenants only",
    expire: "Valid till Aug 31, 2025",
  },
  {
    code: "LOYAL15",
    discount: "15% OFF",
    condition: "Loyal members (1+ year)",
    expire: "Valid till Sep 15, 2025",
  },
  {
    code: "SUMMER2025",
    discount: "৳500 OFF",
    condition: "Min rent ৳5000",
    expire: "Valid till Aug 10, 2025",
  },
];

const CouponSection = () => {
  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.info(`Coupon "${code}" copied!`);
  };

  return (
    <div className="bg-base-100 py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-10">
          Save on Your Rent
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coupons.map((coupon, index) => (
            <div key={index} className="card bg-base-100 shadow-md border border-primary/10">
              <div className="card-body">
                <h3 className="text-xl font-semibold text-primary">{coupon.discount}</h3>
                <p className="text-sm text-gray-600">{coupon.condition}</p>
                <p className="text-xs text-gray-400">{coupon.expire}</p>

                <div className="mt-4 flex items-center justify-between">
                  <code className="bg-primary/10 text-primary px-3 py-1 rounded font-mono text-sm">
                    {coupon.code}
                  </code>
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="btn btn-sm btn-outline btn-primary"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 text-gray-500 text-sm">
          Apply coupons during rent payment to reduce your monthly costs!
        </p>
          </div>
          <ToastContainer></ToastContainer>
    </div>
  );
};

export default CouponSection;
