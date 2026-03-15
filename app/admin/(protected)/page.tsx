// Path: app/admin/page.tsx
"use client";

import { useState, useEffect } from "react";
import AdminLogoutButton from "@/components/AdminLogoutButton"; // <-- Add this import

export default function AdminPage() {
  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("ebook");
  const [fileUrl, setFileUrl] = useState("");
  const [thumbnail, setThumbnail] = useState("");

  // UI State
  const [products, setProducts] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [message, setMessage] = useState({ text: "", type: "" });

  const loadProducts = async () => {
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      
      // STRICT CHECK: Only set products if the data is an actual array
      if (res.ok && Array.isArray(data)) {
        setProducts(data);
      } else {
        console.error("API Error:", data.error || "Invalid data format");
        setProducts([]); 
        showMessage(data.error || "Failed to load products. Check permissions.", "error");
      }
    } catch (error) {
      console.error("Failed to load products:", error);
      setProducts([]);
      showMessage("Failed to connect to the server.", "error");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const showMessage = (text: string, type: "success" | "error") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  const handleFileUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setFileUrl(data.fileUrl);
      showMessage("File uploaded successfully! Ready to publish.", "success");
    } catch (error) {
      showMessage("Failed to upload file.", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      const res = await fetch("/api/products/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price: Number(price),
          type,
          fileUrl,
          thumbnail,
        }),
      });

      const data = await res.json();
      
      if (res.ok) {
        showMessage("Product created successfully!", "success");
        // Reset form
        setTitle(""); setDescription(""); setPrice(""); setFileUrl(""); setThumbnail("");
        loadProducts();
      } else {
        showMessage(data.error || "Failed to create product.", "error");
      }
    } catch (error) {
      showMessage("An unexpected error occurred.", "error");
    } finally {
      setIsCreating(false);
    }
  };

  const deleteProduct = async (id: number) => {
    if (!confirm("Are you sure you want to delete this resource?")) return;
    
    setDeletingId(id);
    try {
      await fetch("/api/admin/products/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id }),
      });
      showMessage("Product deleted.", "success");
      loadProducts();
    } catch (error) {
      showMessage("Failed to delete product.", "error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* DASHBOARD HEADER */}
        <header className="mb-10 flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              Command Center
            </h1>
            <p className="text-slate-500 font-medium">
              Manage your premium resources and inventory.
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-3">
            {/* ADMIN LOGOUT BUTTON */}
            <AdminLogoutButton />

            {/* TOAST MESSAGE (Inline) */}
            {message.text && (
              <div className={`px-4 py-2 rounded-xl text-sm font-bold animate-in slide-in-from-right-8 duration-300 ${
                message.type === "success" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
              }`}>
                {message.text}
              </div>
            )}
          </div>
        </header>
        <div className="grid lg:grid-cols-5 gap-8">
          
          {/* LEFT COLUMN: CREATION FORM */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] border border-slate-100 sticky top-28">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-orange-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Publish New Resource
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Title</label>
                  <input
                    required
                    placeholder="e.g. Advanced Foundation Blueprints"
                    className="w-full border border-slate-200 bg-slate-50 p-3.5 rounded-xl focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all outline-none"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Price (₹)</label>
                    <input
                      required
                      type="number"
                      placeholder="999"
                      className="w-full border border-slate-200 bg-slate-50 p-3.5 rounded-xl focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all outline-none"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Asset Type</label>
                    <select
                      className="w-full border border-slate-200 bg-slate-50 p-3.5 rounded-xl focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all outline-none"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                    >
                      <option value="ebook">E-Book</option>
                      <option value="course">Video Course</option>
                      <option value="bundle">Asset Bundle</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Description</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Briefly describe the value of this resource..."
                    className="w-full border border-slate-200 bg-slate-50 p-3.5 rounded-xl focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all outline-none resize-none"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Thumbnail URL</label>
                  <input
                    placeholder="/images/cover.jpg"
                    className="w-full border border-slate-200 bg-slate-50 p-3.5 rounded-xl focus:ring-2 focus:ring-orange-600 focus:bg-white transition-all outline-none"
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                  />
                </div>

                {/* STYLED FILE UPLOAD */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Upload Source File (PDF/ZIP)</label>
                  <div className="relative border-2 border-dashed border-slate-300 rounded-xl p-6 hover:border-orange-500 transition-colors bg-slate-50 group text-center cursor-pointer">
                    <input
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={handleFileUpload}
                    />
                    <div className="flex flex-col items-center justify-center gap-2">
                      {isUploading ? (
                        <span className="text-orange-600 font-bold animate-pulse">Uploading asset...</span>
                      ) : fileUrl ? (
                        <span className="text-emerald-600 font-bold flex items-center gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                          File Attached
                        </span>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-slate-400 group-hover:text-orange-500 transition-colors">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                          </svg>
                          <span className="text-sm text-slate-500 font-medium">Click to browse or drag & drop</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <button 
                  disabled={isCreating || isUploading || !fileUrl}
                  className="w-full bg-slate-950 text-white py-4 mt-4 rounded-xl font-bold hover:bg-orange-600 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {isCreating ? "Publishing..." : "Publish Product"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: INVENTORY LIST */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.05)] border border-slate-100 h-full">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-900">Active Inventory</h2>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-bold">
                  {Array.isArray(products) ? products.length : 0} Items
                </span>
              </div>

              {!Array.isArray(products) || products.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-slate-500">Your inventory is currently empty or you lack admin permissions.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
                  {products.map((p: any) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-16 bg-slate-200 rounded-xl overflow-hidden flex-shrink-0">
                          <img src={p.thumbnail || "/placeholder.png"} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 line-clamp-1">{p.title}</h3>
                          <div className="flex items-center gap-3 mt-1 text-sm">
                            <span className="text-slate-500 font-medium">₹{p.price}</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                            <span className="text-orange-600 font-semibold uppercase tracking-wider text-xs">{p.type}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => deleteProduct(p.id)}
                        disabled={deletingId === p.id}
                        className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50"
                        title="Delete Product"
                      >
                        {deletingId === p.id ? (
                          <svg className="animate-spin h-5 w-5 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                          </svg>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}