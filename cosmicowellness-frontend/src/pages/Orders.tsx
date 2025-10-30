import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Package, ChevronRight } from 'lucide-react';
import { orderService } from '../services/orderService';
import { Order } from '../types';
import Loading from '../components/Loading';
import { formatPrice } from '../utils/recommendations';
import clsx from 'clsx';

const Orders: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (id) {
          const order = await orderService.getOrderById(Number(id));
          setSelectedOrder(order);
        } else {
          const allOrders = await orderService.getUserOrders();
          setOrders(allOrders);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [id]);

  if (loading) return <Loading fullScreen />;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'CONFIRMED':
        return 'bg-blue-100 text-blue-800';
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Single Order View
  if (selectedOrder) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Order #{selectedOrder.id}</h1>
            <p className="text-gray-600 mt-2">
              Placed on {new Date(selectedOrder.createdAt).toLocaleDateString()}
            </p>
          </div>
          <span
            className={clsx(
              'px-4 py-2 rounded-full text-sm font-semibold',
              getStatusColor(selectedOrder.status)
            )}
          >
            {selectedOrder.status}
          </span>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Order Items</h2>

          <div className="space-y-4">
            {selectedOrder.items.map((item) => (
              <div key={item.id} className="flex items-center space-x-6 pb-4 border-b last:border-0">
                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.product?.imageUrl || 'https://via.placeholder.com/80'}
                    alt={item.product?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.product?.name || `Product #${item.productId}`}
                  </h3>
                  <p className="text-gray-600 text-sm">Quantity: {item.quantity}</p>
                  <p className="text-gray-600 text-sm">Price: {formatPrice(item.price)}</p>
                </div>
                <p className="text-xl font-bold text-gray-900">{formatPrice(item.total)}</p>
              </div>
            ))}
          </div>

          <div className="border-t mt-6 pt-6">
            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span className="text-primary-600">{formatPrice(selectedOrder.totalAmount)}</span>
            </div>
          </div>
        </div>

        <Link
          to="/orders"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold"
        >
          View All Orders
        </Link>
      </div>
    );
  }

  // Orders List View
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No orders yet</h2>
          <p className="text-gray-600 mb-6">Start shopping to create your first order</p>
          <Link
            to="/products"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-full hover:bg-primary-700"
          >
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/orders/${order.id}`}
              className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Order #{order.id}</h3>
                  <p className="text-gray-600 text-sm">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span
                    className={clsx(
                      'px-4 py-2 rounded-full text-sm font-semibold',
                      getStatusColor(order.status)
                    )}
                  >
                    {order.status}
                  </span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-gray-600">
                  {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                </p>
                <p className="text-xl font-bold text-gray-900">
                  {formatPrice(order.totalAmount)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
