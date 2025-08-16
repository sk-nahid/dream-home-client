import { useEffect, useState } from "react";
import ApartmentCard from "../../Components/ApartmentComponents/ApartmentCard";
import useAxiosInstance from "../../Hooks/useAxiosInstance";
import { useQuery } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import Loading from "../../Components/SharedComponents/Loading";
import { ToastContainer } from "react-toastify";

const Apartment = () => {
  const axiosInstance = useAxiosInstance();
  const [page, setPage] = useState(0); // ReactPaginate is 0-based
  const [minRent, setMinRent] = useState(null);
  const [maxRent, setMaxRent] = useState(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["apartment", page, minRent, maxRent],
    queryFn: async () => {
      const result = await axiosInstance.get(
        `/apartments?page=${page + 1}&limit=6&minRent=${minRent || ""}&maxRent=${maxRent || ""}`
      );
      return result.data; // { data: [...], total: ... }
    },
    keepPreviousData: true, // prevent flicker when switching pages
  });

  useEffect(() => {
    refetch();
  }, [minRent, maxRent, refetch]);

  if (isLoading) {
    return <Loading />;
  }
  if (isError) {
    return <span>Error loading apartments.</span>;
  }

  const apartments = data?.data || [];
  const total = data?.total || 0;
  const totalPage = Math.ceil(total / 6);

  const handlePageClick = (event) => {
    setPage(event.selected);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-primary mb-8 text-center mt-8">
        Available Apartments
      </h2>

      {/* Rent Filters */}
      <div className="mb-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-8 justify-center">
        <div>
          <label className="label text-sm m-1">Min Rent</label>
          <input
            type="number"
            value={minRent || ""}
            onChange={(e) => setMinRent(e.target.value)}
            className="input input-bordered w-40"
            placeholder="Min USD"
          />
        </div>
        <div>
          <label className="label text-sm m-1">Max Rent</label>
          <input
            type="number"
            value={maxRent || ""}
            onChange={(e) => setMaxRent(e.target.value)}
            className="input input-bordered w-40"
            placeholder="Max USD"
          />
        </div>
        <button
          onClick={() => {
            setMinRent(null);
            setMaxRent(null);
          }}
          className="btn btn-outline btn-sm mt-6 sm:mt-0"
        >
          Clear Filter
        </button>
      </div>

      {/* Apartments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apartments.map((apt, idx) => (
          <ApartmentCard key={idx} apartment={apt} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-10">
        <ReactPaginate
          breakLabel="..."
          nextLabel="➡"
          previousLabel="⬅"
          onPageChange={handlePageClick}
          pageCount={totalPage}
          forcePage={page} // ✅ keeps page in sync
          marginPagesDisplayed={1}
          pageRangeDisplayed={3}
          containerClassName="flex items-center space-x-2"
          pageClassName="w-10 h-10 flex items-center justify-center rounded-lg border bg-base-200 hover:bg-primary hover:text-primary-content transition cursor-pointer"
          activeClassName="bg-primary text-primary-content"
          previousClassName="px-3 py-1 rounded-lg border bg-base-200 hover:bg-primary hover:text-primary-content transition cursor-pointer"
          nextClassName="px-3 py-1 rounded-lg border bg-base-200 hover:bg-primary hover:text-primary-content transition cursor-pointer"
          disabledClassName="opacity-50 cursor-not-allowed"
          breakClassName="px-3 py-1 rounded-lg border bg-base-200"
        />
      </div>

      <ToastContainer />
    </div>
  );
};

export default Apartment;
