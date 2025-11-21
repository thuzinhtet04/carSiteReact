
import React, { useState, useMemo } from 'react';
import { useCars } from '../context/CarContext';
import { Car, User, Inquiry } from '../types';
import { 
  useReactTable, 
  getCoreRowModel, 
  getPaginationRowModel, 
  flexRender, 
  ColumnDef 
} from '@tanstack/react-table';
import { 
    LayoutDashboard, 
    Car as CarIcon, 
    Users, 
    MessageSquare, 
    Tag, 
    Plus, 
    Edit, 
    Trash2, 
    Ban, 
    Unlock, 
    KeyRound,
    CheckCircle,
    XCircle,
    Layers,
    History,
    Sparkles,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight
} from 'lucide-react';

// --- Shared Components ---

const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
        <div className={`p-3 rounded-full ${color}`}>
            <Icon size={24} className="text-white" />
        </div>
        <div>
            <p className="text-gray-500 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

// --- Reusable TanStack Table Component ---

const DataTable = <TData extends object>({
    data,
    columns,
}: {
    data: TData[];
    columns: ColumnDef<TData, any>[];
}) => {
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 10,
    });

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onPaginationChange: setPagination,
        state: {
            pagination,
        },
    });

    return (
        <div className="space-y-4">
            <div className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            {table.getHeaderGroups().map(headerGroup => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map(header => (
                                        <th key={header.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {table.getRowModel().rows.length > 0 ? (
                                table.getRowModel().rows.map(row => (
                                    <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                                        {row.getVisibleCells().map(cell => (
                                            <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={columns.length} className="px-6 py-10 text-center text-gray-500">
                                        No results found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
                    {/* Mobile View */}
                    <div className="flex-1 flex justify-between sm:hidden">
                        <button
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>

                    {/* Desktop View */}
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-700">
                                Page <span className="font-medium">{table.getState().pagination.pageIndex + 1}</span> of <span className="font-medium">{table.getPageCount()}</span>
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">Show</span>
                                <select
                                    value={table.getState().pagination.pageSize}
                                    onChange={e => {
                                        table.setPageSize(Number(e.target.value));
                                    }}
                                    className="block w-full pl-2 pr-8 py-1 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white"
                                >
                                    {[5, 10, 20, 30, 50].map(pageSize => (
                                        <option key={pageSize} value={pageSize}>
                                            {pageSize}
                                        </option>
                                    ))}
                                </select>
                                <span className="text-sm text-gray-600">rows</span>
                            </div>
                        </div>
                        <div>
                            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                <button
                                    onClick={() => table.setPageIndex(0)}
                                    disabled={!table.getCanPreviousPage()}
                                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronsLeft className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => table.previousPage()}
                                    disabled={!table.getCanPreviousPage()}
                                    className="relative inline-flex items-center px-2 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => table.nextPage()}
                                    disabled={!table.getCanNextPage()}
                                    className="relative inline-flex items-center px-2 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                                    disabled={!table.getCanNextPage()}
                                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronsRight className="h-5 w-5" />
                                </button>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main Admin Page ---

export const AdminPage: React.FC = () => {
  const { cars, users, inquiries, addCar, updateCar, deleteCar, updateUserStatus, resetUserPassword } = useCars();
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'all-inventory' | 'new-inventory' | 'used-inventory' | 'users' | 'inquiries' | 'tags'>('dashboard');
  
  // Tag Views
  const [tagView, setTagView] = useState<'Brand' | 'Body'>('Brand');

  // Modal State
  const [isCarModalOpen, setIsCarModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [formData, setFormData] = useState<Partial<Car>>({ 
      status: 'New', 
      make: '', 
      model: '', 
      year: 2024, 
      price: 0, 
      mileage: 0, 
      exteriorColor: '', 
      location: { city: 'Dallas', state: 'TX' }, 
      imageURL: 'https://picsum.photos/seed/new/400/300', 
      dealerRating: 5.0, 
      bodyType: 'Sedan', 
      fuelType: 'Gas', 
      drivetrain: 'FWD', 
      transmission: 'Automatic', 
      features: [],
      previousOwners: 0
  });

  // --- CRUD Handlers ---
  const openAddModal = () => { 
      setEditingCar(null); 
      // Smart default based on current view
      const defaultStatus = activeTab === 'used-inventory' ? 'Used' : 'New';
      setFormData({ 
          ...formData, 
          status: defaultStatus,
          year: defaultStatus === 'New' ? 2025 : 2019,
          mileage: defaultStatus === 'New' ? 5 : 45000
      }); 
      setIsCarModalOpen(true); 
  };

  const openEditModal = (car: Car) => { 
      setEditingCar(car); 
      setFormData({ ...car }); 
      setIsCarModalOpen(true); 
  };

  const handleCarSubmit = (e: React.FormEvent) => { 
      e.preventDefault(); 
      editingCar ? updateCar(editingCar.id, formData) : addCar(formData as Omit<Car, 'id'>); 
      setIsCarModalOpen(false); 
  };

  const handleFormChange = (field: string, value: any) => {
      if (field.includes('.')) {
          const [parent, child] = field.split('.');
          setFormData(prev => ({ ...prev, [parent]: { ...(prev as any)[parent], [child]: value } }));
      } else { setFormData(prev => ({ ...prev, [field]: value })); }
  };

  const handleResetPassword = (id: number) => {
      if(window.confirm("Send password reset to this user?")) {
          resetUserPassword(id);
          alert("Password reset initiated. User status updated to 'Reset Pending'.");
      }
  };

  // --- Views ---

  const InventoryView = () => {
      const filterStatus = activeTab === 'new-inventory' ? 'New' : activeTab === 'used-inventory' ? 'Used' : 'All';
      const filteredCars = useMemo(() => filterStatus === 'All' ? cars : cars.filter(c => c.status === filterStatus), [cars, filterStatus]);
      const currentYear = new Date().getFullYear();

      const columns = useMemo<ColumnDef<Car>[]>(() => [
          {
              header: 'Vehicle Info',
              accessorFn: row => `${row.year} ${row.make} ${row.model}`,
              cell: info => (
                  <div className="flex items-center">
                      <img className="h-10 w-10 rounded-md object-cover mr-3 border border-gray-200" src={info.row.original.imageURL} alt="" />
                      <div>
                          <div className="text-sm font-bold text-gray-900">{info.getValue() as string}</div>
                          <div className="text-xs text-gray-500">{info.row.original.status} • {info.row.original.exteriorColor}</div>
                      </div>
                  </div>
              )
          },
          {
              header: 'Type',
              accessorKey: 'bodyType',
              cell: info => (
                  <div className="flex flex-col">
                      <span>{info.getValue() as string}</span>
                      <span className="text-xs text-gray-400">{info.row.original.fuelType}</span>
                  </div>
              )
          },
          // Conditional Column for Usage
          ...(filterStatus !== 'New' ? [{
              header: 'Usage',
              accessorKey: 'mileage',
              cell: (info: any) => (
                  info.row.original.status === 'Used' ? (
                      <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-700">{Number(info.getValue()).toLocaleString()} mi</span>
                          <span className="text-xs text-orange-500 font-medium">{currentYear - info.row.original.year} yrs old</span>
                      </div>
                  ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">New</span>
                  )
              )
          }] : []),
          {
              header: 'Price',
              accessorKey: 'price',
              cell: info => <span className="text-sm font-bold text-gray-900">${Number(info.getValue()).toLocaleString()}</span>
          },
          {
              header: 'Actions',
              id: 'actions',
              cell: info => (
                  <div className="text-right">
                      <button onClick={() => openEditModal(info.row.original)} className="text-indigo-600 hover:text-indigo-900 mr-3 p-1 hover:bg-indigo-50 rounded"><Edit size={16} /></button>
                      <button onClick={() => { if(window.confirm('Delete?')) deleteCar(info.row.original.id) }} className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                  </div>
              )
          }
      ], [filterStatus, currentYear]);

      return (
        <div>
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                    {filterStatus === 'All' ? 'All Vehicles' : filterStatus === 'New' ? 'New Vehicle Inventory' : 'Used Vehicle Inventory'}
                </h2>
                <button onClick={openAddModal} className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-indigo-700 shadow-md transition-all">
                    <Plus size={16} /> 
                    Add {filterStatus === 'All' ? 'Vehicle' : filterStatus} Car
                </button>
             </div>
             <DataTable data={filteredCars} columns={columns} />
        </div>
      );
  };

  const UsersView = () => {
      const columns = useMemo<ColumnDef<User>[]>(() => [
          {
              header: 'User',
              accessorFn: row => row.name,
              cell: info => (
                  <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold border border-gray-300">{info.row.original.name.charAt(0)}</div>
                      <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{info.row.original.name}</div>
                          <div className="text-sm text-gray-500">{info.row.original.email}</div>
                      </div>
                  </div>
              )
          },
          {
              header: 'Role',
              accessorKey: 'role',
              cell: info => <span className="text-sm text-gray-500">{info.getValue() as string}</span>
          },
          {
              header: 'Status',
              accessorKey: 'status',
              cell: info => (
                  info.getValue() === 'Reset Pending' ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800 items-center gap-1">
                          <History size={10} /> Reset Pending
                      </span>
                  ) : (
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${info.getValue() === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {info.getValue() as string}
                      </span>
                  )
              )
          },
          {
              header: 'Actions',
              id: 'actions',
              cell: info => (
                  <div className="text-right space-x-3">
                      <button 
                          onClick={() => handleResetPassword(info.row.original.id)} 
                          className="text-gray-400 hover:text-indigo-600 transition-colors" 
                          title="Send Password Reset"
                      >
                          <KeyRound size={16} />
                      </button>
                      {info.row.original.status === 'Active' || info.row.original.status === 'Reset Pending' ? (
                          <button onClick={() => updateUserStatus(info.row.original.id, 'Banned')} className="text-gray-400 hover:text-red-600 transition-colors" title="Ban User"><Ban size={16} /></button>
                      ) : (
                          <button onClick={() => updateUserStatus(info.row.original.id, 'Active')} className="text-gray-400 hover:text-green-600 transition-colors" title="Unban User"><Unlock size={16} /></button>
                      )}
                  </div>
              )
          }
      ], []);

      return (
          <div>
              <h2 className="text-xl font-bold text-gray-800 mb-6">User Management</h2>
              <DataTable data={users} columns={columns} />
          </div>
      );
  };

  const InquiriesView = () => {
      const columns = useMemo<ColumnDef<Inquiry>[]>(() => [
          {
              header: 'Vehicle Interest',
              accessorFn: row => row.carName,
              cell: info => (
                  <div>
                      <div className="text-sm font-medium text-gray-900">{info.getValue() as string}</div>
                      <div className="text-xs text-gray-500">ID: #{info.row.original.carId}</div>
                  </div>
              )
          },
          {
              header: 'Potential Buyer',
              accessorFn: row => row.userName,
              cell: info => (
                  <div>
                      <div className="text-sm text-gray-900">{info.row.original.userName}</div>
                      <div className="text-xs text-gray-500">{info.row.original.userEmail}</div>
                      <div className="text-xs text-gray-500">{info.row.original.userPhone}</div>
                  </div>
              )
          },
          {
              header: 'Message',
              accessorKey: 'message',
              cell: info => (
                  <div className="text-sm text-gray-500 truncate max-w-xs" title={info.getValue() as string}>
                      {info.getValue() as string}
                  </div>
              )
          },
          {
              header: 'Date',
              accessorKey: 'date',
              cell: info => <span className="text-sm text-gray-500">{info.getValue() as string}</span>
          }
      ], []);

      return (
          <div>
              <h2 className="text-xl font-bold text-gray-800 mb-6">Buyer Inquiries</h2>
              <DataTable data={inquiries} columns={columns} />
          </div>
      );
  };

  const TagsView = () => {
      const data = useMemo(() => {
          const counts: Record<string, number> = {};
          cars.forEach(c => {
              const key = tagView === 'Brand' ? c.make : c.bodyType;
              counts[key] = (counts[key] || 0) + 1;
          });
          return Object.entries(counts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
      }, [cars, tagView]);

      const columns = useMemo<ColumnDef<{name: string, count: number}>[]>(() => [
          {
              header: 'Tag Name',
              accessorKey: 'name',
              cell: info => <span className="text-sm font-medium text-gray-900">{info.getValue() as string}</span>
          },
          {
              header: 'Count in Inventory',
              accessorKey: 'count',
              cell: info => <span className="text-sm text-gray-500">{info.getValue() as number} vehicles</span>
          }
      ], []);

      return (
          <div>
              <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">Tag Management</h2>
                  <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
                        <button onClick={() => setTagView('Brand')} className={`px-4 py-1 text-sm font-medium rounded-md ${tagView === 'Brand' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}>Brands</button>
                        <button onClick={() => setTagView('Body')} className={`px-4 py-1 text-sm font-medium rounded-md ${tagView === 'Body' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}>Body Types</button>
                  </div>
              </div>
              <DataTable data={data} columns={columns} />
          </div>
      );
  };

  const DashboardView = () => (
      <div>
          <h2 className="text-xl font-bold text-gray-800 mb-6">Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <StatCard title="Total Inventory" value={cars.length} icon={CarIcon} color="bg-blue-500" />
              <StatCard title="Active Users" value={users.filter(u => u.status === 'Active').length} icon={Users} color="bg-green-500" />
              <StatCard title="New Inquiries" value={inquiries.length} icon={MessageSquare} color="bg-indigo-500" />
              <StatCard title="Total Value" value={`$${(cars.reduce((acc, c) => acc + c.price, 0) / 1000000).toFixed(1)}M`} icon={Tag} color="bg-orange-500" />
          </div>
      </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white flex-shrink-0 flex flex-col min-h-[calc(100vh-4rem)]">
            <div className="p-6 border-b border-gray-800 flex items-center gap-2">
                <div className="bg-indigo-600 p-1 rounded">
                    <CheckCircle size={20} />
                </div>
                <span className="text-xl font-bold">TrueAdmin</span>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                <button onClick={() => setActiveTab('dashboard')} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                    <LayoutDashboard size={20} className="mr-3" /> Dashboard
                </button>
                
                <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Inventory</div>
                
                <button onClick={() => setActiveTab('all-inventory')} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'all-inventory' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                    <Layers size={20} className="mr-3" /> All Vehicles
                </button>
                <button onClick={() => setActiveTab('new-inventory')} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'new-inventory' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                    <Sparkles size={20} className="mr-3" /> New Cars
                </button>
                <button onClick={() => setActiveTab('used-inventory')} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'used-inventory' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                    <History size={20} className="mr-3" /> Used Cars
                </button>
                 <button onClick={() => setActiveTab('tags')} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'tags' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                    <Tag size={20} className="mr-3" /> Tags & Brands
                </button>
                
                <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">People</div>
                
                <button onClick={() => setActiveTab('inquiries')} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'inquiries' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                    <MessageSquare size={20} className="mr-3" /> Inquiries
                </button>
                <button onClick={() => setActiveTab('users')} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'users' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                    <Users size={20} className="mr-3" /> Users
                </button>
            </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto max-h-screen">
            {activeTab === 'dashboard' && <DashboardView />}
            {(activeTab === 'all-inventory' || activeTab === 'new-inventory' || activeTab === 'used-inventory') && <InventoryView />}
            {activeTab === 'users' && <UsersView />}
            {activeTab === 'inquiries' && <InquiriesView />}
            {activeTab === 'tags' && <TagsView />}
        </main>

        {/* Car Form Modal - DYNAMIC based on car Type */}
        {isCarModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setIsCarModalOpen(false)}>
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                  <div className="p-6 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
                      <div>
                          <h2 className="text-xl font-bold text-gray-900">{editingCar ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
                          <p className="text-sm text-gray-500">{formData.status} Car Details</p>
                      </div>
                      <button onClick={() => setIsCarModalOpen(false)}><XCircle size={24} className="text-gray-400 hover:text-gray-600" /></button>
                  </div>
                  
                  <form onSubmit={handleCarSubmit} className="p-8 space-y-6">
                      
                      {/* Core Details */}
                      <div>
                          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Core Information</h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Condition</label>
                                <select className="w-full border p-2 rounded-md" value={formData.status} onChange={e => handleFormChange('status', e.target.value)}>
                                    <option value="New">New</option>
                                    <option value="Used">Used</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Make</label>
                                <input placeholder="Toyota" required className="w-full border p-2 rounded-md" value={formData.make} onChange={e => handleFormChange('make', e.target.value)} />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Model</label>
                                <input placeholder="Camry" required className="w-full border p-2 rounded-md" value={formData.model} onChange={e => handleFormChange('model', e.target.value)} />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Year</label>
                                <input type="number" required className="w-full border p-2 rounded-md" value={formData.year} onChange={e => handleFormChange('year', Number(e.target.value))} />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Price</label>
                                <input type="number" required className="w-full border p-2 rounded-md" value={formData.price} onChange={e => handleFormChange('price', Number(e.target.value))} />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Body Type</label>
                                <input placeholder="Sedan" required className="w-full border p-2 rounded-md" value={formData.bodyType} onChange={e => handleFormChange('bodyType', e.target.value)} />
                              </div>
                          </div>
                      </div>

                      {/* Conditional Sections */}
                      {formData.status === 'Used' ? (
                           <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                               <h3 className="text-sm font-bold text-orange-800 uppercase tracking-wider mb-4 flex items-center gap-2"><History size={16} /> Used Car Details</h3>
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">Total Mileage</label>
                                        <input type="number" className="w-full border p-2 rounded-md" value={formData.mileage} onChange={e => handleFormChange('mileage', Number(e.target.value))} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">Previous Owners</label>
                                        <input type="number" className="w-full border p-2 rounded-md" value={formData.previousOwners || 1} onChange={e => handleFormChange('previousOwners', Number(e.target.value))} />
                                    </div>
                               </div>
                           </div>
                      ) : (
                          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                               <h3 className="text-sm font-bold text-green-800 uppercase tracking-wider mb-4 flex items-center gap-2"><Sparkles size={16} /> New Car Details</h3>
                               <p className="text-xs text-green-700 mb-2">This car will be listed with 0 previous owners and highlighted as New Arrival.</p>
                               <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Trim Level</label>
                                    <input placeholder="e.g. LE, XLE, Touring" className="w-full border p-2 rounded-md" />
                               </div>
                          </div>
                      )}

                      {/* Media */}
                      <div>
                          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Media</h3>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Image URL</label>
                          <input placeholder="https://..." className="w-full border p-2 rounded-md" value={formData.imageURL} onChange={e => handleFormChange('imageURL', e.target.value)} />
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 shadow-md">
                              {editingCar ? 'Save Changes' : 'Create Vehicle Listing'}
                          </button>
                      </div>
                  </form>
              </div>
          </div>
        )}
    </div>
  );
};
