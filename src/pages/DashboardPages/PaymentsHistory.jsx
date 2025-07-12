import React from "react";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../Hooks/useAuth";

const PaymentsHistory = () => {
    const axiosSecure = useAxiosSecure();
    const {user}= useAuth()
    const { data: paymentsData } = useQuery({
        queryKey: ['paymentsData'],
        queryFn: async () => {
            const result = await axiosSecure.get(`/payments?email=${user.email}`);
            return result.data
        }
    })
  return (
    <div className="overflow-x-auto max-w-7xl mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-4 text-center">Payment History</h2>
      <table className="table table-zebra w-full">
        <thead>
          <tr className="bg-base-200 text-base font-semibold">
            <th>#</th>
            <th>Email</th>
            <th>Amount (USD)</th>
            <th>Discount</th>
            <th>Final Amount</th>
            <th>Coupon</th>
            <th>Transaction ID</th>
            <th>Paid At</th>
          </tr>
        </thead>
        <tbody>
          {paymentsData?.map((item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              <td className="text-sm">{item.email}</td>
              <td>${item.amountUSD}</td>
              <td>{item.discountPars || "—"}</td>
              <td className="font-semibold text-green-600">${item.discountedAmount}</td>
              <td>{item.couponCode || "—"}</td>
              <td className="text-xs break-all">{item.transactionId}</td>
              <td className="text-sm">
                {new Date(item.payAt).toLocaleString("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentsHistory;
