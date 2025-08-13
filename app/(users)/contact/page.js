const Contact = async() => {
  return (
    <>
      <h1>Hello Contact</h1>
<form className="max-w-sm mx-auto p-6 bg-gray-900 rounded-lg shadow-lg space-y-4">
  <div>
    <label htmlFor="email" className="block text-sm font-medium text-white mb-1">
      Email
    </label>
    <input
      id="email"
      type="text"
      className="w-full px-3 py-2 border border-gray-500 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <div>
    <label htmlFor="password" className="block text-sm font-medium text-white mb-1">
      Password
    </label>
    <input
      id="password"
      type="password"
      className="w-full px-3 py-2 border border-gray-500 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  <button
    type="submit"
    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
  >
    Submit
  </button>
</form>

    </>
  )
}

export default Contact
