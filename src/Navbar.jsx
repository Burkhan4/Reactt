import { useState, useEffect } from 'react';

function Navbar() {
  const [products, setProducts] = useState([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=5')
      .then(response => response.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(error => {
        console.log("Xato bo‘ldi:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-4 bg-gray-100 min-h-screen mb-12">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Mahsulotlar
      </h1>

      <div className="flex flex-col gap-6">
        {products.map((product) => (
          <div 
            key={product.id}
            className="bg-white p-4 rounded-lg border border-gray-300"
          >
            <h2 className="text-xl font-semibold mb-2">
              {product.title}
            </h2>
            
            <p className="text-gray-600 mb-2">
              {product.description}
            </p>

            <div className="flex gap-4 text-sm">
              <div>Narxi: 
                <span className="font-bold text-green-700">
                  ${product.price}
                </span>
              </div>
              
              <div>Kategoriya: 
                <span className="text-blue-600">
                  {product.category}
                </span>
              </div>
            </div>

            <div className="mt-2 text-sm text-gray-500">
              Reyting: {product.rating} ⭐ | Omborda: {product.stock} dona
            </div>

            {product.images && product.images.length > 0 && (
              <img 
                src={product.images[0]}
                alt={product.title}
                className="mt-3 w-full h-48 object-contain rounded"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Navbar;
