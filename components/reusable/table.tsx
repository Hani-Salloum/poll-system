"use client";

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  hasMore: boolean;
  loading?: boolean;
  rtl?: boolean;
}

export function Table<T extends Record<string, any>>({
  data,
  columns,
  totalCount,
  page,
  pageSize,
  onPageChange,
  loading = false,
  rtl = false,
  hasMore = false,
}: TableProps<T>) {
  return (
    <div className="flex-1 bg-white rounded-4xl">
      <div className="w-full overflow-x-auto border-0 rounded-lg">
        <table
          className="min-w-full border-0"
          style={{ direction: rtl ? "rtl" : "ltr" }}
        >
          <thead className="">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-4 border-b-[1px] border-b-[#EDF1FA] text-left text-sm font-semibold text-[#71778E]`}
                >
                  <div className="flex items-center gap-2">{col.header}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  Loading...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  No data available
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-4 py-4 border-b-[1px] border-b-[#EDF1FA] text-sm text-[#14213D]"
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {hasMore && !loading && (
        <div className="flex items-center justify-center">
          <button
            onClick={() => onPageChange(page + 1)}
            className="cursor-pointer p-4 text-[#101E4A] text-sm font-medium"
          >
            عرض المزيد
          </button>
        </div>
      )}
    </div>
  );
}
