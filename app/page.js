"use client";
import useSWR from "swr";
import axios from "axios";

const fetcher = (url) => axios.get(url).then((res) => res.data);

export default function Page() {
  const { data, error } = useSWR("/api/import-logs", fetcher, {
    refreshInterval: 5000,
  });

  if (error)
    return <div className="text-red-500 text-center mt-10">Error loading</div>;

  if (!data)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-4">Import History</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border  border-gray-200 shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 text-left text-gray-700 font-medium border-b">
                Timestamp
              </th>
              <th className="py-2 px-4 text-left text-gray-700 font-medium border-b">
                Feed URL
              </th>
              <th className="py-2 px-4 text-right text-gray-700 font-medium border-b">
                Total
              </th>
              <th className="py-2 px-4 text-right text-gray-700 font-medium border-b">
                New
              </th>
              <th className="py-2 px-4 text-right text-gray-700 font-medium border-b">
                Updated
              </th>
              <th className="py-2 px-4 text-right text-gray-700 font-medium border-b">
                Failed
              </th>
            </tr>
          </thead>
          <tbody>
            {data.logs.map((log) => (
              <tr
                key={log._id}
                className="hover:bg-gray-50 transition-colors duration-150"
              >
                <td className="py-2 px-4 border-b border-gray-200">
                  {new Date(log.timestamp).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false,
                  })}
                </td>

                <td className="py-2 px-4 border-b border-gray-200">
                  {log.feedUrl}
                </td>
                <td className="py-2 px-4 text-right border-b border-gray-200 text-orange-400">
                  {log.totalFetched}
                </td>
                <td
                  className={`py-2 px-4 text-right border-b border-gray-200 ${
                    log.newJobs === 1 ? "text-orange-400" : ""
                  }`}
                >
                  {log.newJobs}
                </td>
                <td
                  className={`py-2 px-4 text-right border-b border-gray-200 ${
                    log.updatedJobs !== 0 ? "text-orange-400" : ""
                  }`}
                >
                  {log.updatedJobs}
                </td>
                <td className="py-2 px-4 text-right border-b border-gray-200">
                  {log.failedJobs?.length || 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
