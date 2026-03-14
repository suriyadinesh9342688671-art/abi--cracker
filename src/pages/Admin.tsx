import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProductCatalog } from "@/context/ProductCatalogContext";
import { type Category } from "@/data/products";

const ADMIN_USER = "admin";
const ADMIN_PASSWORD = "admin123";
const ADMIN_SESSION_KEY = "abi-crackers-admin-auth";

const cloneCategories = (source: Category[]): Category[] =>
  source.map((category) => ({
    ...category,
    products: category.products.map((product) => ({ ...product })),
  }));

interface NewProductFormState {
  name: string;
  image: string;
  categoryId: string;
  description: string;
  price: string;
  stock: string;
}

const Admin = () => {
  const { categories, updateCategoryName, updateProduct, addProduct, resetCatalog } = useProductCatalog();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [draftCategories, setDraftCategories] = useState<Category[]>(() => cloneCategories(categories));
  const [newProduct, setNewProduct] = useState<NewProductFormState>({
    name: "",
    image: "",
    categoryId: categories[0]?.id ?? "",
    description: "",
    price: "",
    stock: "",
  });
  const [isAuthed, setIsAuthed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
  });

  useEffect(() => {
    setDraftCategories(cloneCategories(categories));
    setHasUnsavedChanges(false);
    setNewProduct((prev) => {
      const categoryExists = categories.some((category) => category.id === prev.categoryId);
      if (categoryExists) {
        return prev;
      }

      return {
        ...prev,
        categoryId: categories[0]?.id ?? "",
      };
    });
  }, [categories]);

  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return draftCategories;

    return draftCategories
      .map((category) => ({
        ...category,
        products: category.products.filter(
          (product) =>
            product.name.toLowerCase().includes(term) ||
            product.content.toLowerCase().includes(term) ||
            (product.description ?? "").toLowerCase().includes(term) ||
            category.name.toLowerCase().includes(term)
        ),
      }))
      .filter((category) => category.products.length > 0 || category.name.toLowerCase().includes(term));
  }, [draftCategories, search]);

  const showSaved = (text: string) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 1500);
  };

  const handleLogin = (event: FormEvent) => {
    event.preventDefault();
    if (username.trim() === ADMIN_USER && password === ADMIN_PASSWORD) {
      setIsAuthed(true);
      setLoginError("");
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      }
      return;
    }

    setLoginError("Invalid username or password.");
  };

  const handleLogout = () => {
    setIsAuthed(false);
    setUsername("");
    setPassword("");
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  };

  const handleReset = () => {
    const confirmed = window.confirm("Reset all catalog updates and restore original values?");
    if (!confirmed) return;
    resetCatalog();
    showSaved("Catalog reset successfully.");
  };

  const updateDraftCategoryName = (categoryId: string, value: string) => {
    setDraftCategories((prev) =>
      prev.map((category) => (category.id === categoryId ? { ...category, name: value } : category))
    );
    setHasUnsavedChanges(true);
  };

  const updateDraftProduct = (
    categoryId: string,
    productId: string,
    updates: { name?: string; content?: string; mrp?: number; price?: number }
  ) => {
    setDraftCategories((prev) =>
      prev.map((category) => {
        if (category.id !== categoryId) return category;

        return {
          ...category,
          products: category.products.map((product) =>
            product.id === productId ? { ...product, ...updates } : product
          ),
        };
      })
    );
    setHasUnsavedChanges(true);
  };

  const handleSaveDetails = () => {
    const originalByCategory = new Map(categories.map((category) => [category.id, category]));

    for (const draftCategory of draftCategories) {
      const originalCategory = originalByCategory.get(draftCategory.id);
      if (!originalCategory) continue;

      if (draftCategory.name !== originalCategory.name) {
        updateCategoryName(draftCategory.id, draftCategory.name);
      }

      const originalByProduct = new Map(originalCategory.products.map((product) => [product.id, product]));
      for (const draftProduct of draftCategory.products) {
        const originalProduct = originalByProduct.get(draftProduct.id);
        if (!originalProduct) continue;

        const nextMrp = Math.max(0, Number(draftProduct.mrp) || 0);
        const nextPrice = Math.max(0, Number(draftProduct.price) || 0);

        if (
          draftProduct.name !== originalProduct.name ||
          draftProduct.content !== originalProduct.content ||
          nextMrp !== originalProduct.mrp ||
          nextPrice !== originalProduct.price
        ) {
          updateProduct(draftCategory.id, draftProduct.id, {
            name: draftProduct.name,
            content: draftProduct.content,
            mrp: nextMrp,
            price: nextPrice,
          });
        }
      }
    }

    setHasUnsavedChanges(false);
    showSaved("Changes saved and updated in store.");
  };

  const handleAddProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const price = Math.max(0, Number(newProduct.price) || 0);
    const stock = Math.max(0, Number(newProduct.stock) || 0);

    if (!newProduct.name.trim()) {
      window.alert("Product name is required.");
      return;
    }

    if (!newProduct.categoryId) {
      window.alert("Please select a product category.");
      return;
    }

    if (!newProduct.description.trim()) {
      window.alert("Product description is required.");
      return;
    }

    if (!newProduct.image.trim()) {
      window.alert("Product image is required.");
      return;
    }

    addProduct(newProduct.categoryId, {
      name: newProduct.name,
      image: newProduct.image,
      description: newProduct.description,
      price,
      stock,
    });

    setNewProduct({
      name: "",
      image: "",
      categoryId: newProduct.categoryId,
      description: "",
      price: "",
      stock: "",
    });
    showSaved("New product added successfully.");
  };

  if (!isAuthed) {
    return (
      <main className="min-h-screen bg-background px-4 py-10">
        <div className="max-w-md mx-auto rounded-xl border border-border bg-card p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-primary">Admin Login</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to update cracker catalog values.</p>

          <form className="mt-6 space-y-3" onSubmit={handleLogin}>
            <div>
              <label className="text-sm font-medium">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2"
                placeholder="Enter username"
                autoComplete="username"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2"
                placeholder="Enter password"
                autoComplete="current-password"
                required
              />
            </div>

            {loginError ? <p className="text-sm text-red-600">{loginError}</p> : null}

            <button
              type="submit"
              className="w-full rounded-lg bg-primary text-primary-foreground py-2.5 font-semibold hover:opacity-90 transition-opacity"
            >
              Login
            </button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">Default credentials: admin / admin123</p>
          <Link to="/" className="inline-block text-sm text-primary font-medium mt-4 hover:underline">
            Back to Store
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-3 sm:px-4 py-4 sm:py-6">
      <div className="max-w-6xl mx-auto space-y-4">
        <header className="bg-card border border-border rounded-xl p-4 sm:p-5">
          <div className="flex flex-wrap gap-2 items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">Catalog Admin</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Edit prices and other details, then click Save Details to apply updates.
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                to="/"
                className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
              >
                Back to Store
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
              >
                Logout
              </button>
              <button
                type="button"
                onClick={handleSaveDetails}
                disabled={!hasUnsavedChanges}
                className="rounded-lg bg-primary text-primary-foreground px-3 py-2 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Save Details
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg bg-destructive text-destructive-foreground px-3 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Reset All
              </button>
            </div>
          </div>

          <div className="mt-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:max-w-md rounded-lg border border-input bg-background px-3 py-2 text-sm"
              placeholder="Search product or category"
            />
          </div>
          {message ? <p className="text-sm text-festive-green mt-2 font-medium">{message}</p> : null}
        </header>

        <section className="bg-card border border-border rounded-xl p-4 sm:p-5">
          <h2 className="text-lg font-bold text-primary">Add New Product</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Add a new crackers product with name, image, category, description, price, and stock quantity.
          </p>

          <form className="mt-4 grid gap-3" onSubmit={handleAddProduct}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs sm:text-sm font-semibold text-muted-foreground">Product Name</label>
                <input
                  value={newProduct.name}
                  onChange={(e) => setNewProduct((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div>
                <label className="text-xs sm:text-sm font-semibold text-muted-foreground">Product Category</label>
                <select
                  value={newProduct.categoryId}
                  onChange={(e) => setNewProduct((prev) => ({ ...prev, categoryId: e.target.value }))}
                  className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  required
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs sm:text-sm font-semibold text-muted-foreground">Product Image</label>
              <input
                value={newProduct.image}
                onChange={(e) => setNewProduct((prev) => ({ ...prev, image: e.target.value }))}
                className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
                placeholder="Image URL or path"
                required
              />
            </div>

            <div>
              <label className="text-xs sm:text-sm font-semibold text-muted-foreground">Product Description</label>
              <textarea
                value={newProduct.description}
                onChange={(e) => setNewProduct((prev) => ({ ...prev, description: e.target.value }))}
                className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm resize-none"
                placeholder="Enter product description"
                rows={3}
                required
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs sm:text-sm font-semibold text-muted-foreground">Price</label>
                <input
                  type="number"
                  min={0}
                  value={newProduct.price}
                  onChange={(e) => setNewProduct((prev) => ({ ...prev, price: e.target.value }))}
                  className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  placeholder="0"
                  required
                />
              </div>

              <div>
                <label className="text-xs sm:text-sm font-semibold text-muted-foreground">Stock Quantity</label>
                <input
                  type="number"
                  min={0}
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct((prev) => ({ ...prev, stock: e.target.value }))}
                  className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  placeholder="0"
                  required
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Add Product
              </button>
            </div>
          </form>
        </section>

        {filteredCategories.map((category) => (
          <section key={category.id} className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="bg-muted/40 p-3 sm:p-4 border-b border-border">
              <label className="text-xs sm:text-sm font-semibold text-muted-foreground">Category Name</label>
              <input
                value={category.name}
                onChange={(e) => updateDraftCategoryName(category.id, e.target.value)}
                className="w-full mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="bg-table-header text-header-foreground">
                    <th className="text-left px-3 py-2">Product Name</th>
                    <th className="text-left px-3 py-2">Content</th>
                    <th className="text-right px-3 py-2">MRP</th>
                    <th className="text-right px-3 py-2">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {category.products.map((product, idx) => (
                    <tr key={product.id} className={idx % 2 === 0 ? "bg-card" : "bg-table-stripe"}>
                      <td className="px-3 py-2 align-top">
                        <input
                          value={product.name}
                          onChange={(e) => updateDraftProduct(category.id, product.id, { name: e.target.value })}
                          className="w-full rounded border border-input bg-background px-2 py-1.5"
                        />
                      </td>
                      <td className="px-3 py-2 align-top">
                        <input
                          value={product.content}
                          onChange={(e) => updateDraftProduct(category.id, product.id, { content: e.target.value })}
                          className="w-full rounded border border-input bg-background px-2 py-1.5"
                        />
                      </td>
                      <td className="px-3 py-2 align-top">
                        <input
                          type="number"
                          min={0}
                          value={product.mrp}
                          onChange={(e) =>
                            updateDraftProduct(category.id, product.id, {
                              mrp: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-full rounded border border-input bg-background px-2 py-1.5 text-right"
                        />
                      </td>
                      <td className="px-3 py-2 align-top">
                        <input
                          type="number"
                          min={0}
                          value={product.price}
                          onChange={(e) =>
                            updateDraftProduct(category.id, product.id, {
                              price: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-full rounded border border-input bg-background px-2 py-1.5 text-right"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
};

export default Admin;
