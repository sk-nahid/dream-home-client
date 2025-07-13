import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const COLORS = ['#34D399', '#EF4444']; // green for available, red for unavailable

const AdminProfile = ({ profile }) => {
  const axiosSecure = useAxiosSecure();

  // Get apartment count data
  const { data: apartmentCount = {} } = useQuery({
    queryKey: ['apartmentCount'],
    queryFn: async () => {
      const res = await axiosSecure.get('/apartments/count/apartment');
      return res.data;
    }
  });

  // Get user count data
  const { data: userCount = [],refetch } = useQuery({
    queryKey: ['userData'],
    queryFn: async () => {
      const res = await axiosSecure.get('/users/count/users');
      return res.data;
    }
  });

  const { name, email, imageUrl } = profile || {};

  const chartData = [
    { name: 'Available', value: apartmentCount.availableCount || 0 },
    { name: 'Unavailable', value: apartmentCount.unavailableCount || 0 },
  ];

  const getCountByRole = (role) => {
  refetch()
  if (!Array.isArray(userCount)) return 0;
  const found = userCount.find((user) => user.role === role);
  return found?.count || 0;
};
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      {/* Profile Card */}
      <div className="bg-base-100 shadow-md rounded-lg p-6 text-center">
        <div className="avatar mb-4">
          <div className="w-24 rounded-full mx-auto ring ring-primary ring-offset-base-100 ring-offset-2">
            <img src={imageUrl || "/default-profile.png"} alt="Admin" />
          </div>
        </div>
        <h2 className="text-xl font-semibold text-primary">{name}</h2>
        <p className="text-sm text-gray-500">{email}</p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-base-200 p-4 shadow">
          <h3 className="text-lg font-semibold mb-2">Total Apartments</h3>
          <p className="text-3xl text-primary font-bold">{apartmentCount.total || 0}</p>
        </div>

        <div className="card bg-base-200 p-4 shadow">
          <h3 className="text-lg font-semibold mb-2">Available (%)</h3>
          <p className="text-2xl text-green-500 font-bold">
            {apartmentCount.availablePercentage || 0}%
          </p>
        </div>

        <div className="card bg-base-200 p-4 shadow">
          <h3 className="text-lg font-semibold mb-2">Unavailable (%)</h3>
          <p className="text-2xl text-red-500 font-bold">
            {apartmentCount.unavailablePercentage || 0}%
          </p>
        </div>

        <div className="card bg-base-200 p-4 shadow">
          <h3 className="text-lg font-semibold mb-2">Total Users</h3>
          <p className="text-3xl font-bold">{getCountByRole('user')}</p>
        </div>

        <div className="card bg-base-200 p-4 shadow">
          <h3 className="text-lg font-semibold mb-2">Total Members</h3>
          <p className="text-3xl font-bold">{getCountByRole('member')}</p>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-base-100 rounded shadow p-6 mt-10">
        <h3 className="text-lg font-semibold text-center mb-4">
          Apartment Availability
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminProfile;
