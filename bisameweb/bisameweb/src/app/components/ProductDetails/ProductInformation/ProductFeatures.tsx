import { FaAward, FaShippingFast, FaUndoAlt, FaHeadset, FaLock } from 'react-icons/fa';

const ProductFeatures = () => {
  const features = [
    { icon: <FaAward />, text: 'Free 1 Year Warranty' },
    { icon: <FaShippingFast />, text: 'Free Shipping & Fastest Delivery' },
    { icon: <FaUndoAlt />, text: '100% Money-back guarantee' },
    { icon: <FaHeadset />, text: '24/7 Customer support' },
    { icon: <FaLock />, text: 'Secure payment method' }
  ];

  return (
    <div className="lg:col-span-1 lg:border-l lg:pl-8 border-gray-200">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">Features</h2>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center group">
            <span className="text-orange-500 mr-3 text-lg group-hover:text-orange-600 transition-colors">
              {feature.icon}
            </span>
            <span className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors">
              {feature.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductFeatures;
