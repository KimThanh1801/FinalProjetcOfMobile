// myDatabase.ts
import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

let db: SQLiteDatabase | null = null;

const getDb = async (): Promise<SQLiteDatabase> => {
  if (db) return db;
  db = await SQLite.openDatabase({ name: 'myDatabase.db', location: 'default' });
  return db;
};

//------------------Types------------------
export type Category = { id: number; name: string; };
export type Product = { id: number; name: string; price: number; img: string; categoryId: number; };
export type User = { id: number; username: string; password: string; role: string; };
export type OrderItem = {
  id?: number;
  orderId?: number;
  productId: number;
  quantity: number;
  price: number;
};

export type Order = {
  id?: number;
  userId: number;
  totalPrice: number;
  createdAt: string;
  status: string;       // thêm dòng này
  items: OrderItem[];
};

//------------------Initial Data------------------
const initialCategories: Category[] = [
  { id: 1, name: 'Áo' }, { id: 2, name: 'Giày' }, { id: 3, name: 'Balo' },
  { id: 4, name: 'Mũ' }, { id: 5, name: 'Túi' },
];
const initialProducts: Product[] = [
  { id: 1, name: 'Áo sơ mi', price: 250000, img: 'hinh1.jpg', categoryId: 1 },
  { id: 2, name: 'Giày sneaker', price: 1100000, img: 'hinh1.jpg', categoryId: 2 },
  { id: 3, name: 'Balo thời trang', price: 490000, img: 'hinh1.jpg', categoryId: 3 },
  { id: 4, name: 'Mũ lưỡi trai', price: 120000, img: 'hinh1.jpg', categoryId: 4 },
  { id: 5, name: 'Túi xách nữ', price: 980000, img: 'hinh1.jpg', categoryId: 5 },
];

//------------------Init Database------------------
export const initDatabase = async (onSuccess?: () => void): Promise<void> => {
  try {
    const database = await getDb();

    database.transaction(
      (tx) => {
        // Categories
        tx.executeSql('CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY, name TEXT)');
        initialCategories.forEach(cat => {
          tx.executeSql('INSERT OR IGNORE INTO categories (id, name) VALUES (?, ?)', [cat.id, cat.name]);
        });

        // Products
        tx.executeSql(`CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          price REAL,
          img TEXT,
          categoryId INTEGER,
          FOREIGN KEY (categoryId) REFERENCES categories(id)
        )`);
        initialProducts.forEach(p => {
          tx.executeSql('INSERT OR IGNORE INTO products (id, name, price, img, categoryId) VALUES (?, ?, ?, ?, ?)',
            [p.id, p.name, p.price, p.img, p.categoryId]
          );
        });

        // Users
        tx.executeSql(`CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT UNIQUE,
          password TEXT,
          role TEXT
        )`);
        tx.executeSql(`INSERT INTO users (username, password, role)
          SELECT 'admin', '123456', 'admin'
          WHERE NOT EXISTS (SELECT 1 FROM users WHERE username='admin')`
        );

        // Orders
        tx.executeSql(`CREATE TABLE IF NOT EXISTS orders (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          userId INTEGER,
          totalPrice REAL,
          createdAt TEXT,
          status TEXT DEFAULT 'Chưa xử lý',
          FOREIGN KEY (userId) REFERENCES users(id)
        )`);

        // Order items
        tx.executeSql(`CREATE TABLE IF NOT EXISTS order_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          orderId INTEGER,
          productId INTEGER,
          quantity INTEGER,
          price REAL,
          FOREIGN KEY (orderId) REFERENCES orders(id),
          FOREIGN KEY (productId) REFERENCES products(id)
        )`);
      },
      (err) => console.error('❌ Transaction error:', err),
      async () => {
        console.log('✅ Database initialized');
        // ✅ Thêm cột status nếu chưa tồn tại
        await addStatusColumnIfNotExists();
        if (onSuccess) onSuccess();
      }
    );

  } catch (error) {
    console.error('❌ initDatabase outer error:', error);
  }
};


//------------------Categories------------------
export const fetchCategories = async (): Promise<Category[]> => {
  try {
    const db = await getDb();
    const results = await db.executeSql('SELECT * FROM categories');
    const items: Category[] = [];
    const rows = results[0].rows;
    for (let i = 0; i < rows.length; i++) items.push(rows.item(i));
    return items;
  } catch (error) { console.error('❌ Error fetching categories:', error); return []; }
};

//------------------Products------------------
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const db = await getDb();
    const results = await db.executeSql('SELECT * FROM products');
    const items: Product[] = [];
    const rows = results[0].rows;
    for (let i = 0; i < rows.length; i++) items.push(rows.item(i));
    return items;
  } catch (error) { console.error('❌ Error fetching products:', error); return []; }
};

export const addProduct = async (user: User, product: Omit<Product, 'id'>) => {
  if (user.role !== 'admin') { console.error('❌ Only admin can add products'); return false; }
  try {
    const db = await getDb();
    await db.executeSql(
      'INSERT INTO products (name, price, img, categoryId) VALUES (?, ?, ?, ?)',
      [product.name, product.price, product.img, product.categoryId]
    );
    console.log('✅ Product added');
    return true;
  } catch (error) { console.error('❌ Error adding product:', error); return false; }
};

export const updateProduct = async (user: User, product: Product) => {
  if (user.role !== 'admin') { console.error('❌ Only admin can update products'); return false; }
  try {
    const db = await getDb();
    await db.executeSql(
      'UPDATE products SET name = ?, price = ?, categoryId = ?, img = ? WHERE id = ?',
      [product.name, product.price, product.categoryId, product.img, product.id]
    );
    console.log('✅ Product updated with image');
    return true;
  } catch (error) { console.error('❌ Error updating product:', error); return false; }
};

export const deleteProduct = async (user: User, id: number) => {
  if (user.role !== 'admin') { console.error('❌ Only admin can delete products'); return false; }
  try {
    const db = await getDb();
    await db.executeSql('DELETE FROM products WHERE id = ?', [id]);
    console.log('✅ Product deleted');
    return true;
  } catch (error) { console.error('❌ Error deleting product:', error); return false; }
};

export const fetchProductsByCategory = async (categoryId: number): Promise<Product[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql('SELECT * FROM products WHERE categoryId = ?', [categoryId]);
    const items: Product[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) items.push(rows.item(i));
    return items;
  } catch (error) { console.error('❌ Error fetching products by category:', error); return []; }
};

export const searchProductsByNameOrCategory = async (keyword: string): Promise<Product[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql(
      `SELECT products.* FROM products
       JOIN categories ON products.categoryId = categories.id
       WHERE products.name LIKE ? OR categories.name LIKE ?`,
      [`%${keyword}%`, `%${keyword}%`]
    );
    const items: Product[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) items.push(rows.item(i));
    return items;
  } catch (error) { console.error('❌ Error searching by name or category:', error); return []; }
};

//------------------Users------------------
export const addUser = async (username: string, password: string, role: string): Promise<boolean> => {
  try {
    const db = await getDb();
    await db.executeSql('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, password, role]);
    console.log('✅ User added');
    return true;
  } catch (error) { console.error('❌ Error adding user:', error); return false; }
};

export const restoreAdmin = async () => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql('SELECT * FROM users WHERE username = ?', ['admin']);
    if (results.rows.length === 0) {
      await db.executeSql('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', ['admin', '123456', 'admin']);
      console.log('✅ Admin restored');
    } else {
      await db.executeSql('UPDATE users SET role = ?, password = ? WHERE username = ?', ['admin', '123456', 'admin']);
      console.log('✅ Admin role & password reset');
    }
  } catch (error) { console.error('❌ Error restoring admin:', error); }
};

export const updateUser = async (user: User) => {
  try {
    const db = await getDb();
    if (user.role === 'admin') {
      const [results] = await db.executeSql('SELECT * FROM users WHERE role = ? AND id != ?', ['admin', user.id]);
      if (results.rows.length > 0) { console.error('❌ Chỉ được có 1 admin trong hệ thống'); return false; }
    }
    await db.executeSql('UPDATE users SET username = ?, password = ?, role = ? WHERE id = ?', [user.username, user.password, user.role, user.id]);
    console.log('✅ User updated');
    return true;
  } catch (error) { console.error('❌ Error updating user:', error); return false; }
};

export const deleteUser = async (id: number) => {
  try {
    const db = await getDb();
    await db.executeSql('DELETE FROM users WHERE id = ?', [id]);
    console.log('✅ User deleted');
  } catch (error) { console.error('❌ Error deleting user:', error); }
};

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql('SELECT * FROM users');
    const users: User[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) users.push(rows.item(i));
    return users;
  } catch (error) { console.error('❌ Error fetching users:', error); return []; }
};

export const getUserByCredentials = async (username: string, password: string): Promise<User | null> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);
    return results.rows.length > 0 ? results.rows.item(0) : null;
  } catch (error) { console.error('❌ Error getting user by credentials:', error); return null; }
};

export const getUserById = async (id: number): Promise<User | null> => {
  try {
    const db = await getDb();
    const [results] = await db.executeSql('SELECT * FROM users WHERE id = ?', [id]);
    return results.rows.length > 0 ? results.rows.item(0) : null;
  } catch (error) { console.error('❌ Error getting user by id:', error); return null; }
};

//------------------Orders------------------
export const createOrder = async (
  user: User,
  items: { productId: number; quantity: number; price: number }[]
): Promise<boolean> => {
  if (!user) {
    console.error('❌ User not logged in');
    return false;
  }

  try {
    const db = await getDb();
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const createdAt = new Date().toISOString();

    await new Promise<void>((resolve, reject) => {
      db.transaction(
        (tx) => {
          tx.executeSql(
            'INSERT INTO orders (userId, totalPrice, createdAt) VALUES (?, ?, ?)',
            [user.id, totalPrice, createdAt],
            (tx, result) => {
              const orderId = result.insertId;
              items.forEach(item => {
                tx.executeSql(
                  'INSERT INTO order_items (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)',
                  [orderId, item.productId, item.quantity, item.price]
                );
              });
            }
          );
        },
        (err) => reject(err),
        () => resolve()
      );
    });

    console.log('✅ Order created');
    return true;
  } catch (error) {
    console.error('❌ Error creating order:', error);
    return false;
  }
};
export const fetchAllOrders = async (): Promise<Order[]> => {
  try {
    const db = await getDb();
    const [ordersResult] = await db.executeSql('SELECT * FROM orders ORDER BY createdAt DESC');
    console.log('ordersResult.rows.length:', ordersResult.rows.length);

    const orders: Order[] = [];

    for (let i = 0; i < ordersResult.rows.length; i++) {
      const orderRow = ordersResult.rows.item(i);
      console.log('orderRow:', orderRow);
      const [itemsResult] = await db.executeSql('SELECT * FROM order_items WHERE orderId = ?', [orderRow.id]);
      const items: OrderItem[] = [];
      for (let j = 0; j < itemsResult.rows.length; j++) items.push(itemsResult.rows.item(j));
      orders.push({ ...orderRow, items, status: orderRow.status ?? 'Chưa xử lý' });
    }

    console.log('Fetched orders:', orders);
    return orders;
  } catch (error) {
    console.error('❌ Error fetching all orders:', error);
    return [];
  }
};

export const addStatusColumnIfNotExists = async () => {
  try {
    const db = await getDb();
    await db.executeSql(`ALTER TABLE orders ADD COLUMN status TEXT DEFAULT 'Chưa xử lý'`);
    console.log('✅ Column status added');
  } catch (err) {
    if (String(err).includes('duplicate column name')) {
      console.log('ℹ️ Column status already exists');
    } else {
      console.error('❌ Error adding status column:', err);
    }
  }
};


export const updateOrderStatus = async (orderId: number, status: string): Promise<boolean> => {
  if (!orderId) return false;  // thêm check
  try {
    const db = await getDb();
    await db.executeSql('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
    console.log(`✅ Order ${orderId} status updated to ${status}`);
    return true;
  } catch (error) {
    console.error('❌ Error updating order status:', error);
    return false;
  }
};


export const fetchOrdersByUser = async (userId: number): Promise<Order[]> => {
  try {
    const db = await getDb();
    const [ordersResult] = await db.executeSql('SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC', [userId]);
    const orders: Order[] = [];
    for (let i = 0; i < ordersResult.rows.length; i++) {
      const orderRow = ordersResult.rows.item(i);
      const [itemsResult] = await db.executeSql('SELECT * FROM order_items WHERE orderId = ?', [orderRow.id]);
      const items: OrderItem[] = [];
      for (let j = 0; j < itemsResult.rows.length; j++) items.push(itemsResult.rows.item(j));
      orders.push({ ...orderRow, items });
    }
    return orders;
  } catch (error) { console.error('❌ Error fetching orders:', error); return []; }
};

export const deleteOrder = async (orderId: number): Promise<boolean> => {
  try {
    const db = await getDb();
    await db.transaction(async (tx) => {
      await tx.executeSql('DELETE FROM order_items WHERE orderId = ?', [orderId]);
      await tx.executeSql('DELETE FROM orders WHERE id = ?', [orderId]);
    });
    console.log('✅ Order deleted');
    return true;
  } catch (error) { console.error('❌ Error deleting order:', error); return false; }
};
