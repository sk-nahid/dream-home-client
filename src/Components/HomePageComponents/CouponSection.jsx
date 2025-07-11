import { toast, ToastContainer } from "react-toastify";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import { FaPercent, FaRegCopy, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const CouponSection = () => {
  const axiosSecure = useAxiosSecure();

  const { data: coupons = [], isLoading } = useQuery({
    queryKey: ['coupons'],
    queryFn: async () => {
      const result = await axiosSecure.get('/coupons/valid');
      return result.data;
    }
  });

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.info(`Coupon "${code}" copied!`);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-100 py-16 px-4 md:px-10 min-h-[60vh]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-primary text-center mb-10 drop-shadow-lg">
          🎁 Save More With Our Coupons!
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coupons.length === 0 && (
            <div className="col-span-3 text-center text-gray-400">No coupons available.</div>
          )}
          {coupons.map((coupon, index) => (
            <div
              key={index}
              className={`relative card shadow-xl border-2 transition-all duration-300 ${
                coupon.valid
                  ? "border-green-400 bg-white hover:shadow-green-200"
                  : "border-gray-300 bg-gray-100 opacity-70"
              }`}
            >
              <div className="absolute top-3 right-3">
                {coupon.valid ? (
                  <FaCheckCircle className="text-green-500 text-xl" title="Valid" />
                ) : (
                  <FaTimesCircle className="text-gray-400 text-xl" title="Invalid" />
                )}
              </div>
              <div className="card-body flex flex-col items-center">
                <div className="flex items-center gap-2 mb-2">
                  {/* <FaPercent className="text-3xl text-primary" /> */}
                  <span className="text-3xl font-bold text-primary drop-shadow">{coupon.percentage}% OFF</span>
                </div>
                <div className="mb-2 text-gray-600 text-center font-medium">{coupon.description}</div>
                <div className="mt-2 flex items-center gap-2">
                  <code className="bg-primary/10 text-primary px-4 py-2 rounded font-mono text-lg tracking-widest border border-primary/20">
                    {coupon.code}
                  </code>
                  <button
                    onClick={() => handleCopy(coupon.code)}
                    className="btn btn-sm btn-outline btn-primary flex items-center gap-1"
                    disabled={!coupon.valid}
                  >
                    <FaRegCopy /> Copy
                  </button>
                </div>
                {!coupon.valid && (
                  <span className="mt-3 text-xs text-red-500 font-semibold">This coupon is invalid</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-gray-500 text-base font-medium">
          💡 Apply coupons during rent payment to reduce your monthly costs!
        </p>
      </div>
      <ToastContainer />
    </div>
  );
};

export default CouponSection;
