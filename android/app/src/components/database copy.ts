// //file myDatabase.db nằm ở /data/data/com.libraryappsqlite/databases/myDatabase.db
// import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

// SQLite.enablePromise(true);

// let db: SQLiteDatabase | null = null;

// const getDb = async (): Promise<SQLiteDatabase> => {
//   if (db) return db;
//   db = await SQLite.openDatabase({ name: 'myDatabase.db', location: 'default' });
//   return db;
// };

// export type Category = {
//   id: number;
//   name: string;
// };

// export type Product = {
//   id: number;
//   name: string;
//   price: number;
//   img: string;
//   categoryId: number;
// };

// export type User = {
//   id: number;
//   username: string;
//   password: string;
//   role: string;
// };

// const initialCategories: Category[] = [
//   { id: 1, name: 'Áo' },
//   { id: 2, name: 'Giày' },
//   { id: 3, name: 'Balo' },
//   { id: 4, name: 'Mũ' },
//   { id: 5, name: 'Túi' },
// ];
// const initialProducts: Product[] = [
//   { id: 1, name: 'Áo sơ mi', price: 250000, img: 'hinh1.jpg', categoryId: 1 },
//   { id: 2, name: 'Giày sneaker', price: 1100000, img: 'hinh1.jpg', categoryId: 2 },
//   { id: 3, name: 'Balo thời trang', price: 490000, img: 'hinh1.jpg', categoryId: 3 },
//   { id: 4, name: 'Mũ lưỡi trai', price: 120000, img: 'hinh1.jpg', categoryId: 4 },
//   { id: 5, name: 'Túi xách nữ', price: 980000, img: 'hinh1.jpg', categoryId: 5 },
// ];

// //async: Khai báo đây là một hàm bất đồng bộ, cho phép sử dụng await bên trong
// // onSuccess?: () => void: Tham số truyền vào là một callback tùy chọn, gọi khi quá trình khởi tạo thành công.
// // Promise<void>: Hàm trả về một Promise, không trả giá trị cụ thể (kiểu void), nhằm đảm bảo có thể chờ quá trình khởi tạo hoàn tất.
// export const initDatabase = async (onSuccess?: () => void): Promise<void> => {
//   try {
//     const database = await getDb();

//     database.transaction((tx) => {
//       //chỉ để test không dùng 2 câu lệnh này
//       // tx.executeSql('DROP TABLE IF EXISTS products');
//       // tx.executeSql('DROP TABLE IF EXISTS categories');

//       tx.executeSql('CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY, name TEXT)');
//       initialCategories.forEach((category) => {
//         tx.executeSql('INSERT OR IGNORE INTO categories (id, name) VALUES (?, ?)', [category.id, category.name]);
//       });

//       tx.executeSql(`CREATE TABLE IF NOT EXISTS products (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           name TEXT,
//           price REAL,
//           img TEXT,
//           categoryId INTEGER,
//           FOREIGN KEY (categoryId) REFERENCES categories(id)
//         )`);

//       initialProducts.forEach((product) => {
//         tx.executeSql('INSERT OR IGNORE INTO products (id, name, price, img, categoryId) VALUES (?, ?, ?, ?, ?)',
//           [product.id, product.name, product.price, product.img, product.categoryId]);
//       });

//       tx.executeSql(
//         `CREATE TABLE IF NOT EXISTS users (
//               id INTEGER PRIMARY KEY AUTOINCREMENT,
//               username TEXT UNIQUE,
//               password TEXT,
//               role TEXT
//             )`,
//         [],
//         () => console.log('✅ Users table created'),
//         (_, error) => console.error('❌ Error creating users table:', error)
//       );

//       tx.executeSql(
//         `INSERT INTO users (username, password, role)
//             SELECT 'admin', '123456', 'admin'
//             WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'admin')`,
//         [],
//         () => console.log('✅ Admin user added'),
//         (_, error) => console.error('❌ Error inserting admin:', error)
//       );

//     },
//       (error) => console.error('❌ Transaction error:', error),
//       () => {  // Hàm khi thành công
//         console.log('✅ Database initialized');
//         if (onSuccess) onSuccess(); // onSuccess là tên biến đại diện cho hàm callback (có thể đặt tên bất kỳ). Nếu biến onSuccess tồn tại (tức là không phải undefined hoặc null), thì hãy gọi hàm đó =>Gọi loadData() ở useEffect() của Sanpham3Sqlite
//       });

//   } catch (error) {
//     console.error('❌ initDatabase outer error:', error);
//   }
// };

// export const fetchCategories = async (): Promise<Category[]> => {
//   try {
//     const database = await getDb();
//     const results = await database.executeSql('SELECT * FROM categories');
//     const items: Category[] = [];
//     const rows = results[0].rows;
//     for (let i = 0; i < rows.length; i++) {
//       items.push(rows.item(i));
//     }
//     return items;
//   } catch (error) {
//     console.error('❌ Error fetching categories:', error);
//     return [];
//   }
// };

// export const fetchProducts = async (): Promise<Product[]> => {
//   try {
//     const database = await getDb();
//     const results = await database.executeSql('SELECT * FROM products');
//     const items: Product[] = [];
//     const rows = results[0].rows;
//     for (let i = 0; i < rows.length; i++) {
//       items.push(rows.item(i));
//     }
//     return items;
//   } catch (error) {
//     console.error('❌ Error fetching products:', error);
//     return [];
//   }
// };

// export const addProduct = async (user: User, product: Omit<Product, 'id'>) => {
//   if (user.role !== 'admin') {
//     console.error('❌ Only admin can add products');
//     return false;
//   }
//   try {
//     const database = await getDb();
//     await database.executeSql(
//       'INSERT INTO products (name, price, img, categoryId) VALUES (?, ?, ?, ?)',
//       [product.name, product.price, product.img, product.categoryId]
//     );
//     console.log('✅ Product added');
//     return true;
//   } catch (error) {
//     console.error('❌ Error adding product:', error);
//     return false;
//   }
// };

// export const updateProduct = async (user: User, product: Product) => {
//   if (user.role !== 'admin') {
//     console.error('❌ Only admin can update products');
//     return false;
//   }
//   try {
//     const database = await getDb();
//     await database.executeSql(
//       'UPDATE products SET name = ?, price = ?, categoryId = ?, img = ? WHERE id = ?',
//       [product.name, product.price, product.categoryId, product.img, product.id]
//     );
//     console.log('✅ Product updated with image');
//     return true;
//   } catch (error) {
//     console.error('❌ Error updating product:', error);
//     return false;
//   }
// };

// export const deleteProduct = async (user: User, id: number) => {
//   if (user.role !== 'admin') {
//     console.error('❌ Only admin can delete products');
//     return false;
//   }
//   try {
//     const database = await getDb();
//     await database.executeSql('DELETE FROM products WHERE id = ?', [id]);
//     console.log('✅ Product deleted');
//     return true;
//   } catch (error) {
//     console.error('❌ Error deleting product:', error);
//     return false;
//   }
// };

// //---------------lọc sản phẩm theo loại------
// export const fetchProductsByCategory = async (categoryId: number): Promise<Product[]> => {
//   try {
//     const db = await getDb();
//     const [results] = await db.executeSql(
//       'SELECT * FROM products WHERE categoryId = ?',
//       [categoryId]
//     );

//     const products: Product[] = [];
//     const rows = results.rows;
//     for (let i = 0; i < rows.length; i++) {
//       products.push(rows.item(i));
//     }

//     return products;
//   } catch (error) {
//     console.error('❌ Error fetching products by category:', error);
//     return [];
//   }
// };

// //tìm kiếm sản phẩm theo tên sản phẩm hoặc theo tên loại
// export const searchProductsByNameOrCategory = async (keyword: string): Promise<Product[]> => {
//   try {
//     const db = await getDb();
//     const [results] = await db.executeSql(
//       `
//       SELECT products.* FROM products
//       JOIN categories ON products.categoryId = categories.id
//       WHERE products.name LIKE ? OR categories.name LIKE ?
//       `,
//       [`%${keyword}%`, `%${keyword}%`]
//     );

//     const products: Product[] = [];
//     const rows = results.rows;
//     for (let i = 0; i < rows.length; i++) {
//       products.push(rows.item(i));
//     }

//     return products;
//   } catch (error) {
//     console.error('❌ Error searching by name or category:', error);
//     return [];
//   }
// };
// //------------------crud user-----------------
// // ➕ Thêm người dùng
// export const addUser = async (username: string, password: string, role: string): Promise<boolean> => {
//   try {
//     const db = await getDb();
//     await db.executeSql(
//       'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
//       [username, password, role]
//     );
//     console.log('✅ User added');
//     return true;
//   } catch (error) {
//     console.error('❌ Error adding user:', error);
//     return false; // Thêm thất bại
//   }
// };

// export const restoreAdmin = async () => {
//   try {
//     const db = await getDb();

//     // Kiểm tra xem đã có user với username 'admin' chưa
//     const [results] = await db.executeSql(
//       'SELECT * FROM users WHERE username = ?',
//       ['admin']
//     );

//     if (results.rows.length === 0) {
//       // Nếu chưa có admin, thêm admin mới
//       await db.executeSql(
//         'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
//         ['admin', '123456', 'admin']
//       );
//       console.log('✅ Admin restored');
//     } else {
//       // Nếu đã tồn tại username 'admin', chỉ cần reset role và password
//       await db.executeSql(
//         'UPDATE users SET role = ?, password = ? WHERE username = ?',
//         ['admin', '123456', 'admin']
//       );
//       console.log('✅ Admin role & password reset');
//     }
//   } catch (error) {
//     console.error('❌ Error restoring admin:', error);
//   }
// };


// export const updateUser = async (user: User) => {
//   try {
//     const db = await getDb();

//     // Kiểm tra xem đã có admin khác chưa
//     if (user.role === 'admin') {
//       const [results] = await db.executeSql(
//         'SELECT * FROM users WHERE role = ? AND id != ?',
//         ['admin', user.id]
//       );
//       if (results.rows.length > 0) {
//         console.error('❌ Chỉ được có 1 admin trong hệ thống');
//         return false; // Không update
//       }
//     }

//     // Thực hiện update
//     await db.executeSql(
//       'UPDATE users SET username = ?, password = ?, role = ? WHERE id = ?',
//       [user.username, user.password, user.role, user.id]
//     );
//     console.log('✅ User updated');
//     return true;
//   } catch (error) {
//     console.error('❌ Error updating user:', error);
//     return false;
//   }
// };


// // ❌ Xóa người dùng theo id
// export const deleteUser = async (id: number) => {
//   try {
//     const db = await getDb();
//     await db.executeSql('DELETE FROM users WHERE id = ?', [id]);
//     console.log('✅ User deleted');
//   } catch (error) {
//     console.error('❌ Error deleting user:', error);
//   }
// };

// // 🔍 Lấy danh sách tất cả người dùng
// export const fetchUsers = async (): Promise<User[]> => {
//   try {
//     const db = await getDb();
//     const [results] = await db.executeSql('SELECT * FROM users');
//     const users: User[] = [];
//     const rows = results.rows;
//     for (let i = 0; i < rows.length; i++) {
//       users.push(rows.item(i));
//     }
//     return users;
//   } catch (error) {
//     console.error('❌ Error fetching users:', error);
//     return [];
//   }
// };

// // 🔑 Lấy người dùng theo username & password (dùng cho đăng nhập)
// export const getUserByCredentials = async (username: string, password: string): Promise<User | null> => {
//   try {
//     const db = await getDb();
//     const [results] = await db.executeSql(
//       'SELECT * FROM users WHERE username = ? AND password = ?',
//       [username, password]
//     );
//     const rows = results.rows;
//     if (rows.length > 0) {
//       return rows.item(0);
//     }
//     return null;
//   } catch (error) {
//     console.error('❌ Error getting user by credentials:', error);
//     return null;
//   }
// };

// // 🔍 Lấy người dùng theo id
// export const getUserById = async (id: number): Promise<User | null> => {
//   try {
//     const db = await getDb();
//     const [results] = await db.executeSql(
//       'SELECT * FROM users WHERE id = ?',
//       [id]
//     );
//     const rows = results.rows;
//     if (rows.length > 0) {
//       return rows.item(0);
//     }
//     return null;
//   } catch (error) {
//     console.error('❌ Error getting user by id:', error);
//     return null;
//   }
// };


