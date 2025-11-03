const products = [
    { id: "1", name: 'Steak', price: 15.99, img: 'steak.jpg', imageUrl: '/steak.jpg', category: 'Steak' },
    { id: "2", name: 'Salad', price: 5.14, img: 'salad.jpg', imageUrl: '/salad.jpg', category: 'Salad' },
    { id: "3", name: 'Pizza', price: 10.73, img: 'pizza.jpg', imageUrl: '/pizza.jpg', category: 'Pizza' },
    { id: "4", name: 'IceCream', price: 3.50, img: 'icecream.jpg', imageUrl: '/icecream.jpg', category: 'Dessert' },
    { id: "5", name: 'Cake', price: 6.28, img: 'cake.jpg', imageUrl: '/cake.jpg', category: 'Dessert' },
    { id: "6", name: 'Avacado', price: 2.29, img: 'avacado.jpg', imageUrl: '/avacado.jpg', category: 'Fruit' },
];

function getProducts() {
    return products;
};

function addProduct(productName, productPrice) {
    const newId = String(products.length + 1);
    const defaultImage = 'http://placehold.co/400x300?text=' + encodeURIComponent(productName);
  
    const newProduct = {
      id: newId,
      name: productName,
      price: parseFloat(productPrice),
      img: defaultImage,
      imageUrl: defaultImage,
      category: 'Other',
    };
  
    products.push(newProduct);
    return newProduct;
  }
  
function getCategories() {
    const set = new Set(products.map(p => p.category || 'Other'));
    return ['All', ...Array.from(set).sort()];
}

function queryProducts({ category = 'All', page = 1, pageSize = 12 } = {}) {
    const pageNum = Math.max(1, Number(page) || 1);
    const sizeNum = Math.min(50, Math.max(1, Number(pageSize) || 12));

    let filtered = products;
    if (category && category !== 'All') {
        filtered = products.filter(p => (p.category || 'Other') === category);
    }

    const total = filtered.length;
    const start = (pageNum - 1) * sizeNum;
    const end = start + sizeNum;
    const items = filtered.slice(start, end);

    return { products: items, page: pageNum, pageSize: sizeNum, total, categories: getCategories() };
}

export default { getProducts, addProduct, getCategories, queryProducts };


