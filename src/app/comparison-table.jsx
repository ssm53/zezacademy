"use client";

const ComparisonTable = () => {
  return (
    <section
      id="comparison-table"
      className="bg-black text-white py-16 px-6 md:px-16"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold">
          Let's compare your options to get more leads
        </h2>

        {/* Table */}
        <div className="mt-12 overflow-x-auto">
          <table className="w-full border-collapse border-spacing-0 text-left text-sm md:text-base">
            {/* Table Header */}
            <thead>
              <tr>
                <th className="bg-gray-800 text-center py-4 px-2 rounded-tl-lg">
                  Options
                </th>
                <th className="bg-gray-800 text-center py-4 px-2">Zez AI</th>
                <th className="bg-gray-800 text-center py-4 px-2">
                  Hiring a Sales Rep
                </th>
                <th className="bg-gray-800 text-center py-4 px-2">
                  Marketing Agency
                </th>
                <th className="bg-gray-800 text-center py-4 px-2 rounded-tr-lg">
                  Do It Yourself
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {/* Row 1 */}
              <tr className="bg-gray-700">
                <td className="py-4 px-2">Time to get results</td>
                <td className="text-center">21-40 Days</td>
                <td className="text-center">3 Months</td>
                <td className="text-center">2-4 Weeks</td>
                <td className="text-center">3-6 Months</td>
              </tr>
              <tr className="bg-gray-700">
                <td className="py-4 px-2">Target International Clients</td>
                <td className="text-center">
                  {" "}
                  <span className="bg-green-500 text-white py-1 px-3 rounded-full inline-block">
                    ✅
                  </span>
                </td>
                <td className="text-center">
                  {" "}
                  <span className="bg-green-500 text-white py-1 px-3 rounded-full inline-block">
                    ✅
                  </span>
                </td>
                <td className="text-center">
                  {" "}
                  <span className="bg-red-500 text-white py-1 px-3 rounded-full inline-block">
                    ❌
                  </span>{" "}
                  Too Costly
                </td>
                <td className="text-center">
                  {" "}
                  <span className="bg-green-500 text-white py-1 px-3 rounded-full inline-block">
                    ✅
                  </span>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="bg-gray-800">
                <td className="py-4 px-2">Failure rate</td>
                <td className="text-center">Unlikely</td>
                <td className="text-center">Medium</td>
                <td className="text-center">High</td>
                <td className="text-center">Very High</td>
              </tr>

              {/* Row 3 */}
              <tr className="bg-gray-700">
                <td className="py-4 px-2">Price</td>
                <td className="text-center">One-time fee</td>
                <td className="text-center">+$1,000 - $2,000/month</td>
                <td className="text-center">+$5K+ Media Buying Budget</td>
                <td className="text-center">
                  $3K For Software, Tools + Time Wasted
                </td>
              </tr>

              {/* Row 4 */}
              <tr className="bg-gray-800">
                <td className="py-4 px-2">Guaranteed Results</td>
                <td className="text-center">
                  <span className="bg-green-500 text-white py-1 px-3 rounded-full inline-block">
                    ✅
                  </span>
                </td>
                <td className="text-center">
                  <span className="bg-red-500 text-white py-1 px-3 rounded-full inline-block">
                    ❌
                  </span>
                </td>
                <td className="text-center">Rarely</td>
                <td className="text-center">
                  <span className="bg-red-500 text-white py-1 px-3 rounded-full inline-block">
                    ❌
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
