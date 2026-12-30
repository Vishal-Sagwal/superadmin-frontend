
import {
  Users,
  TrendingUp,
  Building,
  Briefcase,
} from "lucide-react";


/* ---------------- DUMMY DATA ---------------- */
const dashboardStats = [
  { label: "Total Users", value: "0", icon: Users },
  { label: "Active Deals", value: "0", icon: TrendingUp },
  { label: "Companies", value: "0", icon: Building },
  { label: "Designations", value: "0", icon: Briefcase },
];



/* ---------------- COMPONENT ---------------- */
const AdminDashboard = () => {
  // const [sorting, setSorting] = useState<SortingState>([]);

  // const columns = useMemo<ColumnDef<TDesignation>[]>(() => [
  //   {
  //     accessorKey: "name",
  //     header: "Designation",
  //   },
  //   {
  //     accessorKey: "department",
  //     header: "Department",
  //   },
  //   {
  //     accessorKey: "createdAt",
  //     header: "Created Date",
  //   },
  //   {
  //     id: "actions",
  //     header: "Actions",
  //     cell: () => (
  //       <div className="flex gap-2">
  //         <Button size="icon" variant="ghost">
  //           <Edit2 size={16} />
  //         </Button>
  //         <Button size="icon" variant="ghost" className="text-red-600">
  //           <Trash2 size={16} />
  //         </Button>
  //       </div>
  //     ),
  //   },
  // ], []);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* ---------------- HEADER ---------------- */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          CRM overview & management
        </p>
      </div>

      {/* ---------------- STATS ---------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white border rounded-xl p-5 flex items-center justify-between shadow-sm"
            >
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <h2 className="text-2xl font-semibold text-gray-800">
                  {stat.value}
                </h2>
              </div>
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center">
                <Icon className="text-blue-600" size={22} />
              </div>
            </div>
          );
        })}
      </div>

  
    </div>
  );
};

export default AdminDashboard;
