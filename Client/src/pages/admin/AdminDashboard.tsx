import { useState , useEffect} from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  ShoppingBag, 
  TreePine, 
  Settings, 
  Plus,
  DollarSign,
  Package,
  Leaf
} from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios'; // Make sure axios is installed


// Admin Overview
function AdminOverview() {
  const stats = [
    { label: 'Total Revenue', value: '$24,580', change: '+12.5%', icon: DollarSign, color: 'text-green-600' },
    { label: 'Active Users', value: '1,205', change: '+8.2%', icon: Users, color: 'text-blue-600' },
    { label: 'Products Sold', value: '847', change: '+15.3%', icon: Package, color: 'text-purple-600' },
    { label: 'Trees Adopted', value: '156', change: '+22.1%', icon: TreePine, color: 'text-orange-600' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your platform.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className={`text-sm ${stat.color}`}>{stat.change} from last month</p>
              </div>
              <div className={`w-12 h-12 ${stat.color.replace('text-', 'bg-').replace('-600', '-100')} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((order) => (
              <div key={order} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-900">Order #ORD-00{order}</p>
                  <p className="text-sm text-gray-600">Customer Name</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">$45.99</p>
                  <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                    Completed
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tree Adoptions</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((adoption) => (
              <div key={adoption} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-900">Mediterranean Oak #{adoption}</p>
                  <p className="text-sm text-gray-600">Sierra Nevada, Spain</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">$45.00</p>
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Admin User 

type UserType = {
  _id: string;
  name: string;
  email: string;
  role: string;
  status?: string;
  createdAt: string;
};

function AdminUsers() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });

  const [editUser, setEditUser] = useState<UserType | null>(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    email: '',
    role: 'user',
  });

  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('http://localhost:7000/api/admin/users');
        setUsers(res.data.data);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage platform users and their permissions</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </button>
      </div>

      {feedbackMessage && (
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-md shadow-sm mb-4">
          {feedbackMessage}
        </div>
      )}


      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {user.status || 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      className="text-green-600 hover:text-green-900 mr-3"
                      onClick={() => {
                        setEditUser(user);
                        setEditFormData({
                          name: user.name,
                          email: user.email,
                          role: user.role,
                        });
                      }}
                    >
                      Edit
                  </button>
                  <button
                    className="text-red-600 hover:text-red-900"
                    onClick={async () => {
                      const confirmed = window.confirm(
                        `Are you sure you want to delete "${user.name}"?\nThis action cannot be undone.`
                      );
                      if (!confirmed) return;

                      try {
                        await axios.delete(`http://localhost:7000/api/admin/users/${user._id}`);
                        setUsers((prev) => prev.filter((u) => u._id !== user._id));
                        setFeedbackMessage(`✅ ${user.name} has been deleted successfully.`);
                      } catch (err: unknown) {
                        if (axios.isAxiosError(err)) {
                          setFeedbackMessage(
                            `❌ Could not delete ${user.name}. ${
                              err.response?.data?.error || 'Please try again later.'
                            }`
                          );
                        } else {
                          setFeedbackMessage('❌ An unexpected error occurred. Try again later.');
                        }
                      }

                      setTimeout(() => setFeedbackMessage(null), 4000); // Message disappears after 4s
                    }}
                  >
                    Delete
                  </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Add New User</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const res = await axios.post('http://localhost:7000/api/admin/users', formData);
                  setUsers((prev) => [...prev, res.data.data]);
                  setShowModal(false);
                  setFormData({ name: '', email: '', password: '', role: 'user' });
                } catch (error) {
                  console.error('Failed to add user:', error);
                }
              }}
              className="space-y-4"
            >
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border rounded px-3 py-2"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border rounded px-3 py-2"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full border rounded px-3 py-2"
                required
              />
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="farmer">Farmer</option>
              </select>

              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded bg-gray-200">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editUser && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Edit User</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const res = await axios.put(
                    `http://localhost:7000/api/admin/users/${editUser._id}/role`,
                    { role: editFormData.role }
                  );

                  setUsers((prev) =>
                    prev.map((u) =>
                      u._id === editUser._id ? { ...u, role: res.data.data.role } : u
                    )
                  );
                  setEditUser(null);
                } catch (error) {
                  console.error('Failed to update user:', error);
                }
              }}
              className="space-y-4"
            >
              <input
                type="text"
                value={editFormData.name}
                disabled
                className="w-full border rounded px-3 py-2 bg-gray-100"
              />
              <input
                type="email"
                value={editFormData.email}
                disabled
                className="w-full border rounded px-3 py-2 bg-gray-100"
              />
              <select
                value={editFormData.role}
                onChange={(e) => setEditFormData({ ...editFormData, role: e.target.value })}
                className="w-full border rounded px-3 py-2"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="farmer">Farmer</option>
              </select>

              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setEditUser(null)} className="px-4 py-2 rounded bg-gray-200">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Admin Product
type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'Active' | 'Out of Stock';
};

interface ServerProduct {
  _id: string;
  name: string;
  category: string;
  price: number;
  availableQty: number;
  inStock: boolean;
}

type FormData = {
  name: string;
  category: string;
  price: string;
  stock: string;
  status: 'Active' | 'Out of Stock';
};

function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [showModal, setShowModal] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<FormData>({
    name: '',
    category: 'olive_oil',
    price: '',
    stock: '',
    status: 'Active',
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:7000/api/admin/products');

        // Type-safe mapping
        const formatted = res.data.data.map((p: ServerProduct): Product => ({
          id: p._id,
          name: p.name,
          category: p.category,
          price: p.price,
          stock: p.availableQty,
          status: p.inStock ? 'Active' : 'Out of Stock',
        }));
        setProducts(formatted);
      } catch (err: unknown) {
        if (err instanceof Error) {
          console.error('❌ Failed to fetch products:', err.message);
        } else {
          console.error('❌ Unknown error while fetching products:', err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const resetForm = () => {
    setForm({
      name: '',
      category: 'olive_oil',
      price: '',
      stock: '',
      status: 'Active',
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleAdd = async () => {
    try {
      const payload = {
        name: form.name,
        description: 'Temporary description',
        price: parseFloat(form.price),
        availableQty: parseInt(form.stock),
        inStock: form.status === 'Active',
        category: form.category,
        images: ['https://via.placeholder.com/150'],
      };

      const res = await axios.post('http://localhost:7000/api/admin/products', payload);

      const newProduct: Product = {
        id: res.data.data._id,
        name: res.data.data.name,
        category: res.data.data.category,
        price: res.data.data.price,
        stock: res.data.data.availableQty,
        status: res.data.data.inStock ? 'Active' : 'Out of Stock',
      };

      setProducts((prev) => [...prev, newProduct]);
      setShowModal(false);
      resetForm();
      alert('✅ Product added successfully!');
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error('❌ Failed to add product:', err.message);
        alert('❌ Failed to add product: ' + err.message);
      }
    }
  };

  const handleEdit = async () => {
    try {
      const payload = {
        name: form.name,
        price: parseFloat(form.price),
        availableQty: parseInt(form.stock),
        inStock: form.status === 'Active',
        category: form.category,
      };

      const res = await axios.put(`http://localhost:7000/api/admin/products/${editingId}`, payload);

      const updated: Product = {
        id: res.data.data._id,
        name: res.data.data.name,
        category: res.data.data.category,
        price: res.data.data.price,
        stock: res.data.data.availableQty,
        status: res.data.data.inStock ? 'Active' : 'Out of Stock',
      };

      setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setShowModal(false);
      resetForm();
      alert('✅ Product updated successfully!');
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error('❌ Failed to update product:', err.message);
        alert('❌ Failed to update product: ' + err.message);
      }
    }
  };

  const openEditModal = (product: Product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      stock: product.stock.toString(),
      status: product.status,
    });
    setIsEditing(true);
    setEditingId(product.id);
    setShowModal(true);
  };

    // ✅ Delete product
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:7000/api/admin/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      alert('🗑️ Product deleted successfully!');
      // ❗ TODO: Come back and fix this export issue
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error('❌ Failed to delete product:', err.message);
      alert('❌ Failed to delete product: ' + err.message);
    }
  };



  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Management</h1>
          <p className="text-gray-600">Manage your marketplace products</p>
        </div>
        <button
          onClick={() => {
            setShowModal(true);
            resetForm();
          }}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">{isEditing ? 'Edit Product' : 'Add New Product'}</h2>

            <input placeholder="Name" className="w-full border mb-2 px-3 py-2 rounded" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <select className="w-full border mb-2 px-3 py-2 rounded" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="olive_oil">Olive Oil</option>
              <option value="handicraft">Handicraft</option>
            </select>
            <input placeholder="Price" type="number" className="w-full border mb-2 px-3 py-2 rounded" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <input placeholder="Stock" type="number" className="w-full border mb-2 px-3 py-2 rounded" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            <select
              className="w-full border mb-4 px-3 py-2 rounded"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as 'Active' | 'Out of Stock' })}
            >
              <option value="Active">Active</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>

            <div className="flex justify-end gap-3">
              <button onClick={() => { setShowModal(false); resetForm(); }} className="px-4 py-2 rounded bg-gray-200">Cancel</button>
              <button onClick={isEditing ? handleEdit : handleAdd} className="px-4 py-2 rounded bg-green-600 text-white">
                {isEditing ? 'Update' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <p className="p-4">Loading products...</p>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{product.name}</td>
                    <td className="px-6 py-4">{product.category}</td>
                    <td className="px-6 py-4">₪{product.price}</td>
                    <td className="px-6 py-4">{product.stock}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      <button onClick={() => openEditModal(product)} className="text-green-600 hover:text-green-900 mr-3">Edit</button>
                      <button onClick={() => handleDelete(product.id)}className="text-red-600 hover:text-red-900">Delete</button>

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

// AdminTree

interface Tree {
  _id: string;
  name: string;
  location: string;
  adopters: number;
  maxAdopters: number;
  status: string;
}

function AdminTrees() {
  const [trees, setTrees] = useState<Tree[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);


  useEffect(() => {
    const fetchTrees = async () => {
      try {
        const { data } = await axios.get('/api/admin/trees');
        setTrees(data.trees || []);
      } catch (error) {
        console.error('Failed to fetch trees:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrees();
  }, []);

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [adopters, setAdopters] = useState(0);
  const [maxAdopters, setMaxAdopters] = useState(0);
  const [status, setStatus] = useState('');

  const handleAddTree = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/admin/trees', {
        name, location, adopters, maxAdopters, status
      });
      console.log('Tree added:', response.data);

      // Optional: reload trees list
      setShowAddForm(false);
    } catch (err) {
      console.error('Error adding tree:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tree Management</h1>
          <p className="text-gray-600">Manage trees available for adoption</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Tree
        </button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAddTree}
          className="bg-gray-100 p-4 rounded-md space-y-3 mt-4"
        >
          <input type="text" placeholder="Name" onChange={e => setName(e.target.value)} className="w-full p-2 border rounded" required />
          <input type="text" placeholder="Location" onChange={e => setLocation(e.target.value)} className="w-full p-2 border rounded" required />
          <input type="number" placeholder="Adopters" onChange={e => setAdopters(+e.target.value)} className="w-full p-2 border rounded" required />
          <input type="number" placeholder="Max Adopters" onChange={e => setMaxAdopters(+e.target.value)} className="w-full p-2 border rounded" required />
          <select onChange={e => setStatus(e.target.value)} className="w-full p-2 border rounded" required>
            <option value="">Select Status</option>
            <option value="Available">Available</option>
            <option value="Fully Adopted">Fully Adopted</option>
          </select>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Submit</button>
        </form>
      )}


      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">

          
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tree</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Adoption Progress</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {trees.map((tree) => (
                <tr key={tree._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{tree.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {tree.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{tree.adopters}/{tree.maxAdopters} adopters</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${(tree.adopters / tree.maxAdopters) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    tree.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                      {tree.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-green-600 hover:text-green-900 mr-3">Edit</button>
                    <button className="text-blue-600 hover:text-blue-900 mr-3">Update</button>
                    <button className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const location = useLocation();
  
  const navigation = [
    { name: 'Overview', href: '/admin', icon: BarChart3, current: location.pathname === '/admin' },
    { name: 'Users', href: '/admin/users', icon: Users, current: location.pathname === '/admin/users' },
    { name: 'Products', href: '/admin/products', icon: ShoppingBag, current: location.pathname === '/admin/products' },
    { name: 'Trees', href: '/admin/trees', icon: TreePine, current: location.pathname === '/admin/trees' },
    { name: 'Settings', href: '/admin/settings', icon: Settings, current: location.pathname === '/admin/settings' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-sm border-r border-gray-200">
          <div className="p-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">Admin Panel</span>
            </div>
          </div>
          
          <nav className="mt-6">
            <div className="px-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md mb-1 ${
                    item.current
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 ${
                      item.current ? 'text-green-500' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/products" element={<AdminProducts />} />
            <Route path="/trees" element={<AdminTrees />} />
            <Route path="/settings" element={<div>Settings coming soon...</div>} />
          </Routes>
        </div>
      </div>
    </div>
  );
}