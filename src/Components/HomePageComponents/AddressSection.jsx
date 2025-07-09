import Map from "./map";



const AddressSection = () => {
   

  return (
    <div className="bg-base-200 py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-center">
        
        {/* Left: Address Text */}
        <div className="md:w-1/2 text-center md:text-left space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Location</h2>
          <p className="text-base-content">
            Dream Home Residential Tower<br />
            Plot-22, Road-11, Sector-10<br />
            Uttara, Dhaka-1230<br />
            Bangladesh
          </p>
          <p className="text-sm text-gray-500">Office Hours: 9:00 AM - 6:00 PM (Sunday–Thursday)</p>
          <p className="text-sm text-gray-500">Contact: +8801XXXXXXXXX</p>
        </div>
        

        {/* Right: Map */}
        <div className="md:w-1/2 w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-md z-10">
         <Map></Map>
        </div>
      </div>
    </div>
  );
};

export default AddressSection;
