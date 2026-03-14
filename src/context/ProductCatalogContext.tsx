import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { categories as seedCategories, type Category, type Product } from "@/data/products";

const STORAGE_KEY = "abi-crackers-catalog-v1";

const cloneCategories = (source: Category[]): Category[] =>
  source.map((category) => ({
    ...category,
    products: category.products.map((product) => ({ ...product })),
  }));

const loadCatalog = (): Category[] => {
  if (typeof window === "undefined") {
    return cloneCategories(seedCategories);
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return cloneCategories(seedCategories);
  }

  try {
    const parsed = JSON.parse(saved) as Category[];
    if (!Array.isArray(parsed)) {
      return cloneCategories(seedCategories);
    }

    return parsed.map((category) => ({
      id: category.id,
      name: category.name,
      products: Array.isArray(category.products)
        ? category.products.map((product) => ({
            id: product.id,
            name: product.name,
            content: product.content,
            mrp: Number(product.mrp) || 0,
            price: Number(product.price) || 0,
            image: typeof product.image === "string" ? product.image : "",
            description: typeof product.description === "string" ? product.description : "",
            stock: Math.max(0, Number(product.stock) || 0),
          }))
        : [],
    }));
  } catch {
    return cloneCategories(seedCategories);
  }
};

interface ProductCatalogContextValue {
  categories: Category[];
  updateCategoryName: (categoryId: string, name: string) => void;
  updateProduct: (categoryId: string, productId: string, updates: Partial<Product>) => void;
  addProduct: (
    categoryId: string,
    product: Omit<Product, "id" | "content" | "mrp"> & { description: string }
  ) => void;
  resetCatalog: () => void;
}

const ProductCatalogContext = createContext<ProductCatalogContextValue | undefined>(undefined);

export const ProductCatalogProvider = ({ children }: { children: ReactNode }) => {
  const [categories, setCategories] = useState<Category[]>(() => loadCatalog());

  const persist = (next: Category[]) => {
    setCategories(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  };

  const updateCategoryName = (categoryId: string, name: string) => {
    const trimmed = name.trim();
    const next = categories.map((category) =>
      category.id === categoryId ? { ...category, name: trimmed || category.name } : category
    );
    persist(next);
  };

  const updateProduct = (categoryId: string, productId: string, updates: Partial<Product>) => {
    const next = categories.map((category) => {
      if (category.id !== categoryId) {
        return category;
      }

      return {
        ...category,
        products: category.products.map((product) => {
          if (product.id !== productId) {
            return product;
          }

          return {
            ...product,
            ...updates,
            mrp: Math.max(0, Number(updates.mrp ?? product.mrp) || 0),
            price: Math.max(0, Number(updates.price ?? product.price) || 0),
            stock: Math.max(0, Number(updates.stock ?? product.stock ?? 0) || 0),
            image:
              typeof (updates.image ?? product.image ?? "") === "string"
                ? updates.image ?? product.image ?? ""
                : "",
            description:
              typeof (updates.description ?? product.description ?? "") === "string"
                ? updates.description ?? product.description ?? ""
                : "",
          };
        }),
      };
    });

    persist(next);
  };

  const addProduct = (
    categoryId: string,
    product: Omit<Product, "id" | "content" | "mrp"> & { description: string }
  ) => {
    const trimmedName = product.name.trim();
    if (!trimmedName) return;

    const normalizedDescription = product.description.trim();
    const normalizedImage = product.image?.trim() ?? "";
    const nextPrice = Math.max(0, Number(product.price) || 0);
    const nextStock = Math.max(0, Number(product.stock) || 0);

    const newProduct: Product = {
      id: `p${Date.now()}${Math.floor(Math.random() * 1000)}`,
      name: trimmedName,
      content: normalizedDescription || "1 Pkt",
      mrp: nextPrice,
      price: nextPrice,
      image: normalizedImage,
      description: normalizedDescription,
      stock: nextStock,
    };

    const next = categories.map((category) => {
      if (category.id !== categoryId) {
        return category;
      }

      return {
        ...category,
        products: [...category.products, newProduct],
      };
    });

    persist(next);
  };
  const resetCatalog = () => {
    const next = cloneCategories(seedCategories);
    persist(next);
  };

  const value = useMemo(
    () => ({ categories, updateCategoryName, updateProduct, addProduct, resetCatalog }),
    [categories]
  );

  return <ProductCatalogContext.Provider value={value}>{children}</ProductCatalogContext.Provider>;
};

export const useProductCatalog = () => {
  const context = useContext(ProductCatalogContext);
  if (!context) {
    throw new Error("useProductCatalog must be used inside ProductCatalogProvider");
  }
  return context;
};
