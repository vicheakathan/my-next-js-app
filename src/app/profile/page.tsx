
const ProfilePage = () => {
  return (
    <div className="p-8 space-y-8">
      {/* Profile Header Section */}
      <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-6">
        <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-6xl font-bold">
          J
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Jane Doe</h1>
          <p className="text-gray-500">UX/UI Designer at Acme Inc.</p>
        </div>
      </div>

      {/* Basic Information Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-500">Email Address</label>
            <p className="text-gray-800 font-semibold">jane.doe@example.com</p>
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-500">Phone Number</label>
            <p className="text-gray-800 font-semibold">(555) 123-4567</p>
          </div>
          <div className="col-span-1 md:col-span-2">
            <label className="text-sm font-medium text-gray-500">Bio</label>
            <p className="text-gray-800 mt-1">
              Experienced designer with a passion for creating intuitive and beautiful digital products. I specialize in user-centered design, prototyping, and design systems.
            </p>
          </div>
        </div>
      </div>

      {/* Social Links Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Social Links</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl text-blue-600">
              {/* You would use an icon here, e.g., from React Icons */}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.809 1.305 3.493.998.108-.778.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.09 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            </span>
            <a href="https://github.com/janedoe" className="text-blue-600 hover:underline">github.com/janedoe</a>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl text-blue-400">
                {/* Twitter Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.565 0-6.467 2.902-6.467 6.467 0 .505.057.995.167 1.468-5.385-.27-10.198-2.845-13.402-6.793-.556.958-.874 2.072-.874 3.255 0 2.254 1.14 4.249 2.873 5.412-.84-.027-1.623-.257-2.315-.639-.02.66-.02 1.284.008 1.902 0 3.504 2.493 6.435 5.792 7.107-.602.164-1.235.249-1.884.249-.46 0-.909-.045-1.344-.129.923 2.868 3.593 4.966 6.762 5.022-2.476 1.935-5.594 3.14-9.013 3.14-.588 0-1.16-.035-1.723-.102 3.155 2.039 6.892 3.224 10.941 3.224 13.102 0 20.3-10.89 20.3-20.301 0-.306-.007-.611-.02-.914.831-.629 1.559-1.42 2.13-2.339z" /></svg>
            </span>
            <a href="https://twitter.com/janedoe" className="text-blue-400 hover:underline">@janedoe</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;