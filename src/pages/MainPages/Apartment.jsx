import { useEffect, useState } from 'react';
import ApartmentCard from '../../Components/ApartmentComponents/ApartmentCard';
import useAxiosInstance from '../../Hooks/useAxiosInstance';
import { useQuery } from '@tanstack/react-query';
import ReactPaginate from 'react-paginate';
import Loading from '../../Components/SharedComponents/Loading'
import { ToastContainer } from 'react-toastify';

const Apartment = () => {
  const axiosInstance = useAxiosInstance();
  const [page, setPage] = useState(1);
  const [minRent, setMinRent] = useState(null);
  const [maxRent, setMaxRent] = useState(null);

  
  const { data, isLoading, isError,isFetched, refetch } = useQuery({
    queryKey: ['apartment', page],
    queryFn: async () => {
      const result = await axiosInstance.get(`/apartments?page=${page}&limit=6&minRent=${minRent}&maxRent=${maxRent}`);
      
      return result.data; // { data: [...], total: ... }
    }
  }); 


  useEffect(() => {
    refetch()
  }, [minRent, maxRent])


  if (isLoading) {
    return <Loading></Loading>
  }
  if (isError) {
    return <span>Error loading apartments.</span>
  }
  const apartments = data?.data || [];
  const total = data?.total || 0;

  const totalPage = Math.ceil(total / 6);
  const handlePageClick = (event) => {
    setPage(event.selected + 1); // ReactPaginate is 0-based, your API is 1-based
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-primary mb-8 text-center mt-8">Available Apartments</h2>
      <div className="mb-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-8 justify-center">
        <div>
          <label className="label text-sm m-1">Min Rent</label>
          <input
            type="number"
            value={minRent}
            onChange={(e) => setMinRent(e.target.value)}
            className="input input-bordered w-40"
            placeholder="Min USD"
          />
        </div>
        <div>
          <label className="label text-sm m-1">Max Rent</label>
          <input
            type="number"
            value={maxRent}
            onChange={(e) => setMaxRent(e.target.value)}
            className="input input-bordered w-40"
            placeholder="Max USD"
          />
        </div>
        <button
          onClick={() => {
            setMinRent("");
            setMaxRent("");
          }}
          className="btn btn-outline btn-sm mt-6 sm:mt-0"
        >
          Clear Filter
        </button>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apartments.map((apt, idx) => (
          <ApartmentCard key={idx} apartment={apt} />
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <ReactPaginate
          breakLabel="..."
          nextLabel="➡"
          onPageChange={handlePageClick}
          pageRangeDisplayed={3}
          marginPagesDisplayed={1}
          pageCount={totalPage}
          previousLabel="⬅"
          containerClassName="flex justify-center space-x-2 mt-4"
          pageClassName="border px-3 py-1 rounded cursor-pointer bg-gray-100 hover:bg-blue-100 transition"
          activeClassName="bg-blue-500 text-white"
          disabledClassName="opacity-50 cursor-not-allowed"
          previousClassName="border px-3 py-1 rounded cursor-pointer bg-gray-100 hover:bg-blue-100 transition"
          nextClassName="border px-3 py-1 rounded cursor-pointer bg-gray-100 hover:bg-blue-100 transition"
          breakClassName="border px-3 py-1 rounded bg-gray-100"
        />
      </div>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Apartment;
