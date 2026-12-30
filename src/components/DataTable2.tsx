// // DataTable.tsx
// import {
//   type ColumnDef,
//   flexRender,
//   getCoreRowModel,
//   getPaginationRowModel,
//   getFilteredRowModel,
//   type SortingState,
//   useReactTable,
//   type ColumnFiltersState,
//   type OnChangeFn,
// } from "@tanstack/react-table";

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// interface DataTableProps<TData, TValue> {
//   columns: ColumnDef<TData, TValue>[];
//   data: TData[];
//   pageSize: number;
//   isLoading: boolean;
//   totalPages: number;
//   currentPage: number;
//   onPageChange: (page: number) => void;
//   onSearch: (search: string) => void;
//   sorting: SortingState;
//   setSorting: OnChangeFn<SortingState>;
//   setIsAdding: (isAdding: boolean) => void;
//   setOpenModal: (open: boolean) => void;
//   showAddBtn?: boolean;
//   children?: ReactNode;
//   userType?: "clients" | "admins";
//   setUserType?: (type: "clients" | "admins") => void;
// }

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { type ReactNode, useState } from "react";
// import { Card } from "@/components/ui/card";
// import loader from "@/assets/loading.svg";
// import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
// import { Label } from "@/components/ui/label";
// import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// // Helper function to format dates consistently
// const formatDate = (dateString?: string | null): string => {
//   if (!dateString) return "N/A";
//   try {
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return "Invalid Date";

//     // Format as dd/MM/yyyy
//     const day = date.getDate().toString().padStart(2, '0');
//     const month = (date.getMonth() + 1).toString().padStart(2, '0');
//     const year = date.getFullYear();

//     return `${day}/${month}/${year}`;
//   } catch (error) {
//     return "Invalid Date";
//   }
// };

// export function DataTable2<TData, TValue>({
//   columns,
//   data,
//   pageSize,
//   isLoading,
//   totalPages,
//   currentPage,
//   onPageChange,
//   onSearch,
//   sorting,
//   setSorting,
//   setIsAdding,
//   setOpenModal,
//   showAddBtn = true,
//   children,
//   userType,
//   setUserType,
// }: DataTableProps<TData, TValue>) {
//   const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
//   const [localSearch, setLocalSearch] = useState("");

//   // Debounced search handler
//   const handleSearch = (value: string) => {
//     setLocalSearch(value);
//     // Simple debounce
//     const timeoutId = setTimeout(() => {
//       onSearch(value);
//     }, 300);

//     return () => clearTimeout(timeoutId);
//   };

//   const table = useReactTable({
//     data,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     onSortingChange: setSorting,
//     onColumnFiltersChange: setColumnFilters,
//     manualSorting: true,
//     getFilteredRowModel: getFilteredRowModel(),
//     state: {
//       sorting,
//       columnFilters,
//       pagination: {
//         pageIndex: 0,
//         pageSize,
//       },
//     },
//   });

//   return (
//     <Card className="drop-shadow-lg px-4">
//       <div className="flex items-center justify-end py-1 *:ml-4">
//         {children}

//         {/* User Type Dropdown */}
//         {userType && setUserType && (
//           <div className="w-48">
//             <Select
//               value={userType}
//               onValueChange={(value: "clients" | "admins") => setUserType(value)}
//             >
//               <SelectTrigger className="w-full">
//                 <SelectValue placeholder="Select user type" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="clients">Clients</SelectItem>
//                 <SelectItem value="admins">Admins</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//         )}

//         {/* Search Input */}
//         <div className="relative">
//           <Label htmlFor="search" className="sr-only">
//             Search
//           </Label>
//           <Input
//             id="search"
//             placeholder="Type to search..."
//             className="h-9 pl-7"
//             value={localSearch}
//             onChange={(event) => handleSearch(event.target.value)}
//           />
//           <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 select-none opacity-50" />
//         </div>

//         {/* Add Button */}
//         {showAddBtn && (
//           <Button
//             className="ml-4 font-semibold flex items-center"
//             onClick={() => {
//               setIsAdding(true);
//               setOpenModal(true);
//             }}
//           >
//             <Plus size={20} className="mr-0" />
//             Add
//           </Button>
//         )}
//       </div>
//       <div className="rounded-md border">
//         {isLoading ? (
//           <div className="flex justify-center items-center h-24">
//             <img src={loader} alt="Loading..." />
//           </div>
//         ) : (
//           <>
//             <ScrollArea
//               className="*:data-radix-scroll-area-viewport:max-h-[calc(100vh-275px)]
//     *:data-radix-scroll-area-viewport:min-h-[calc(100vh-275px)] rounded-md border"
//             >
//               <Table className="bg-white rounded-lg">
//                 <TableHeader className="bg-[#055AAA]">
//                   {table.getHeaderGroups().map((headerGroup) => (
//                     <TableRow key={headerGroup.id} className="hover:bg-inherit">
//                       {headerGroup.headers.map((header) => (
//                         <TableHead
//                           key={header.id}
//                           style={{
//                             minWidth: header.column.columnDef.size,
//                             maxWidth: header.column.columnDef.size,
//                             color: "white",
//                           }}
//                         >
//                           {header.isPlaceholder
//                             ? null
//                             : flexRender(
//                                 header.column.columnDef.header,
//                                 header.getContext()
//                               )}
//                         </TableHead>
//                       ))}
//                     </TableRow>
//                   ))}
//                 </TableHeader>
//                 <TableBody>
//                   {table.getRowModel().rows?.length ? (
//                     table.getRowModel().rows.map((row) => {
//                       return (
//                         <TableRow
//                           key={row.id}
//                           data-state={row.getIsSelected() && "selected"}
//                         >
//                           {row.getVisibleCells().map((cell) => (
//                             <TableCell key={cell.id} className="py-[0.1rem]">
//                               {flexRender(
//                                 cell.column.columnDef.cell,
//                                 cell.getContext()
//                               )}
//                             </TableCell>
//                           ))}
//                         </TableRow>
//                       );
//                     })
//                   ) : (
//                     <TableRow>
//                       <TableCell
//                         colSpan={columns.length}
//                         className="h-24 text-center"
//                       >
//                         {localSearch ? "No results found" : "No data available"}
//                       </TableCell>
//                     </TableRow>
//                   )}
//                 </TableBody>
//               </Table>
//               <ScrollBar orientation="horizontal" />
//             </ScrollArea>
//             <div className="flex items-center justify-center space-x-2 py-2">
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => onPageChange(currentPage - 1)}
//                 disabled={currentPage <= 1}
//               >
//                 <ChevronLeft /> Previous
//               </Button>
//               <span className="text-sm font-medium">{`Page ${currentPage} of ${totalPages}`}</span>
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => onPageChange(currentPage + 1)}
//                 disabled={currentPage >= totalPages}
//               >
//                 Next <ChevronRight />
//               </Button>
//             </div>
//           </>
//         )}
//       </div>
//     </Card>
//   );
// }

// // Export the date formatting helper
// export { formatDate };

// DataTable.tsx
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  type SortingState,
  useReactTable,
  type ColumnFiltersState,
  type OnChangeFn,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type ReactNode, useState } from "react";
import { Card } from "@/components/ui/card";
import loader from "@/assets/loading.svg";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { Label } from "@/components/ui/label";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FilterDrawer } from "../pages/admin/clients/FilterDrawer";
import { FilterBadges } from "../pages/admin/clients/FilterBadges";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pageSize: number;
  isLoading: boolean;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onSearch: (search: string) => void;
  sorting: SortingState;
  setSorting: OnChangeFn<SortingState>;
  setIsAdding: (isAdding: boolean) => void;
  setOpenModal: (open: boolean) => void;
  showAddBtn?: boolean;
  children?: ReactNode;
  userType?: "clients" | "admins";
  setUserType?: (type: "clients" | "admins") => void;
  // New props for filters
  filters?: any;
  onFilterChange?: (filters: any) => void;
  onApplyFilters?: () => void;
  plans?: any[];
}

// Helper function to format dates consistently
const formatDate = (dateString?: string | null): string => {
  if (!dateString) return "N/A";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid Date";

    // Format as dd/MM/yyyy
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  } catch (error) {
    return "Invalid Date";
  }
};

export function DataTable2<TData, TValue>({
  columns,
  data,
  pageSize,
  isLoading,
  totalPages,
  currentPage,
  onPageChange,
  onSearch,
  sorting,
  setSorting,
  setIsAdding,
  setOpenModal,
  showAddBtn = true,
  children,
  userType,
  setUserType,
  filters = {},
  onFilterChange = () => {},
  onApplyFilters = () => {},
  plans = [],
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [localSearch, setLocalSearch] = useState("");

  // Count active filters
  const activeFilterCount = Object.keys(filters).filter(
    (key) => filters[key] !== undefined && filters[key] !== ""
  ).length;

  const handleSearch = (value: string) => {
    setLocalSearch(value);
    const timeoutId = setTimeout(() => {
      onSearch(value);
    }, 300);

    return () => clearTimeout(timeoutId);
  };

  const handleClearFilter = (filterKey: keyof typeof filters) => {
    onFilterChange({ ...filters, [filterKey]: "" });
    onApplyFilters();
  };

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    manualSorting: true,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      pagination: {
        pageIndex: 0,
        pageSize,
      },
    },
  });

  return (
    <Card className="drop-shadow-lg px-4">
      <div className="flex items-center justify-end py-1 *:ml-4">
        {children}

        {/* User Type Dropdown */}
        {userType && setUserType && (
          <div className="w-48">
            <Select
              value={userType}
              onValueChange={(value: "clients" | "admins") =>
                setUserType(value)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select user type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="clients">Clients</SelectItem>
                <SelectItem value="admins">Admins</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Search Input */}
        <div className="relative">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <Input
            id="search"
            placeholder="Type to search..."
            className="h-9 pl-7"
            value={localSearch}
            onChange={(event) => handleSearch(event.target.value)}
          />
          <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 select-none opacity-50" />
        </div>

        {/* Filter Button */}
        {userType === "clients" && (
          <FilterDrawer
            filters={filters}
            onFilterChange={onFilterChange}
            onApplyFilters={onApplyFilters}
            plans={plans}
            activeFilterCount={activeFilterCount}
          />
        )}

        {/* Add Button */}
        {showAddBtn && (
          <Button
            className="ml-4 font-semibold flex items-center"
            onClick={() => {
              setIsAdding(true);
              setOpenModal(true);
            }}
          >
            <Plus size={20} className="mr-0" />
            Add
          </Button>
        )}
      </div>

      {userType === "clients" && activeFilterCount > 0 && (
        <div className="border-b">
          <FilterBadges
            filters={filters}
            onClearFilter={handleClearFilter}
            plans={plans}
          />
        </div>
      )}

      <div className="rounded-md border">
        {isLoading ? (
          <div className="flex justify-center items-center h-24">
            <img src={loader} alt="Loading..." />
          </div>
        ) : (
          <>
            <ScrollArea
              className="*:data-radix-scroll-area-viewport:max-h-[calc(100vh-275px)]
    *:data-radix-scroll-area-viewport:min-h-[calc(100vh-275px)] rounded-md border"
            >
              <Table className="bg-white rounded-lg">
                <TableHeader className="bg-[#f8f9fa]">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id} className="hover:bg-inherit">
                      {headerGroup.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          style={{
                            minWidth: header.column.columnDef.size,
                            maxWidth: header.column.columnDef.size,
                          }}
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row) => {
                      return (
                        <TableRow
                          key={row.id}
                          data-state={row.getIsSelected() && "selected"}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <TableCell key={cell.id} className="py-[0.1rem]">
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext()
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length}
                        className="h-24 text-center"
                      >
                        {localSearch ? "No results found" : "No data available"}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <div className="flex items-center justify-center space-x-2 py-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                <ChevronLeft /> Previous
              </Button>
              <span className="text-sm font-medium">{`Page ${currentPage} of ${totalPages}`}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
              >
                Next <ChevronRight />
              </Button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}

// Export the date formatting helper
export { formatDate };
