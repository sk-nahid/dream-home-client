import ApartmentCard from "../components/ApartmentCard";
import apartments from "../data/apartments";
import useAxiosSecure from '../../Hooks/useAxiosSecure'
const Apartment = () => {
   
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-primary mb-8 text-center">Available Apartments</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* {apartments.map((apt, idx) => (
          <ApartmentCard key={idx} apartment={apt} />
        ))} */}
      </div>
    </div>
  );
};

export default Apartment;
