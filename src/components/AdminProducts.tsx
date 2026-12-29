import React, { useState, useRef, useEffect } from 'react';
import { CatalogProduct, AffiliateLink } from '../types';
import { Plus, Trash2, Edit2, Image as ImageIcon, X, Search, Tag, DollarSign, Box, Package, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { compressImageFile } from '../lib/imageUtils';
import { scrollToAdminSection } from '../lib/scrollUtils';
import { CustomConfirm } from './CustomConfirm';

interface AdminProductsProps {
  products: CatalogProduct[];
  setProducts: React.Dispatch<React.SetStateAction<CatalogProduct[]>>;
  categories: string[];
  tags: string[];
  primaryColor?: string;
  isOpen?: boolean;
  onToggle?: () => void;
}

export function AdminProducts({
  products,
  setProducts,
  categories,
  tags,
  primaryColor = '#8c6d58',
  isOpen,
  onToggle
}: AdminProductsProps) {
  const [localCollapsed, setLocalCollapsed] = useState(true);
  const isCollapsed = isOpen !== undefined ? !isOpen : localCollapsed;
  const sectionRef = useRef<HTMLDivElement>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('TODOS');
  const [isEditing, setIsEditing] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [salePrice, setSalePrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [category, setCategory] = useState(categories[1] || 'General');
  const [description, setDescription] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [material, setMaterial] = useState('');
  const [moq, setMoq] = useState<number | ''>('');
  const [images, setImages] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isTagsOpen, setIsTagsOpen] = useState(false);
  const [affiliateLinks, setAffiliateLinks] = useState<AffiliateLink[]>([]);
  const [isAffiliateOpen, setIsAffiliateOpen] = useState(false);
  const [affiliateError, setAffiliateError] = useState<string | null>(null);

  useEffect(() => {
    if (!isCollapsed) {
      scrollToAdminSection(sectionRef.current, 30);
    } else {
      setIsEditing(false);
    }
  }, [isCollapsed]);

  useEffect(() => {
    if (isEditing && !isCollapsed) {
      scrollToAdminSection(sectionRef.current, 30);
    }
  }, [isEditing, editingId, isCollapsed]);

  const handleHeaderToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setLocalCollapsed(!localCollapsed);
    }
  };

  const filteredProducts = products.filter((p) => {
    const norm = (s?: string) =>
      s
        ? s
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim()
        : '';
    const term = norm(searchTerm);
    const matchesSearch =
      !term ||
      norm(p.name).includes(term) ||
      norm(p.category).includes(term) ||
      (p.categories && p.categories.some((c) => norm(c).includes(term))) ||
      norm(p.sku).includes(term) ||
      norm(p.material).includes(term) ||
      norm(p.description).includes(term) ||
      (p.tags && p.tags.some((t) => norm(t).includes(term)));
    const matchesCategory = selectedCategory === 'TODOS' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSku('');
    setPrice('');
    setSalePrice('');
    setCurrency('USD');
    setCategory(categories[1] || 'General');
    setDescription('');
    setDimensions('');
    setMaterial('');
    setMoq('');
    setImages([]);
    setSelectedTags([]);
    setIsTagsOpen(false);
    setAffiliateLinks([]);
    setIsAffiliateOpen(false);
    setAffiliateError(null);
    setIsEditing(false);
  };

  const startEdit = (p: CatalogProduct) => {
    setEditingId(p.id);
    setName(p.name);
    setSku(p.sku);
    setPrice(p.price);
    setSalePrice(String(p.salePrice ?? p.oldPrice ?? ''));
    setCurrency(p.currency || 'USD');
    setCategory(p.category);
    setDescription(p.description);
    setDimensions(p.dimensions || '');
    setMaterial(p.material || '');
    setMoq(p.moq || '');
    setImages(p.images || []);
    setSelectedTags(Array.isArray(p.tags) ? p.tags : []);
    setIsTagsOpen(false);
    const existingAffiliateLinks = Array.isArray(p.affiliateLinks)
      ? p.affiliateLinks.map((l) => ({ url: l.url || '', icon: l.icon || '' }))
      : [];
    setAffiliateLinks(existingAffiliateLinks);
    setIsAffiliateOpen(false);
    setAffiliateError(null);
    setIsEditing(true);
    scrollToAdminSection(sectionRef.current, 40);
  };

  const handleStartNewProduct = () => {
    resetForm();
    setIsEditing(true);
    scrollToAdminSection(sectionRef.current, 40);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newImages: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const compressed = await compressImageFile(files[i], 800, 0.82);
      if (compressed) newImages.push(compressed);
    }
    setImages((prev) => [...prev, ...newImages]);
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const addAffiliateLink = () => {
    setAffiliateLinks((prev) => [...prev, { url: '', icon: '' }]);
    setAffiliateError(null);
  };

  const removeAffiliateLink = (index: number) => {
    setAffiliateLinks((prev) => prev.filter((_, i) => i !== index));
    setAffiliateError(null);
  };

  const updateAffiliateLink = (index: number, field: 'url' | 'icon', value: string) => {
    setAffiliateLinks((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
    if (affiliateError) setAffiliateError(null);
  };

  const handleAffiliateIconUpload = async (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 200, 0.9);
    if (compressed) {
      updateAffiliateLink(index, 'icon', compressed);
    }
    e.target.value = '';
  };

  const handleToggleTag = (tagToToggle: string) => {
    const clean = tagToToggle.trim().replace(/^#+/, '').trim();
    if (!clean) return;
    setSelectedTags((prev) => {
      const exists = prev.some((t) => t.trim().toLowerCase() === clean.toLowerCase());
      if (exists) {
        return prev.filter((t) => t.trim().toLowerCase() !== clean.toLowerCase());
      }
      return [...prev, clean];
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    for (let i = 0; i < affiliateLinks.length; i++) {
      const trimmedUrl = (affiliateLinks[i].url || '').trim();
      if (!trimmedUrl || !/^https?:\/\/.+/i.test(trimmedUrl)) {
        setIsAffiliateOpen(true);
        setAffiliateError(
          `El enlace #${i + 1} debe tener una URL válida que comience con http:// o https://`
        );
        return;
      }
    }

    const cleanedAffiliateLinks: AffiliateLink[] = affiliateLinks
      .map((l) => ({
        url: l.url.trim(),
        ...(l.icon && l.icon.trim() ? { icon: l.icon.trim() } : {})
      }))
      .filter((l) => l.url.length > 0);

    const productData: CatalogProduct = {
      id: editingId || `prod-${Date.now()}`,
      name: name.trim(),
      sku: sku.trim() || `SKU-${Date.now().toString().slice(-4)}`,
      price: typeof price === 'number' ? price : 0,
      salePrice: salePrice.trim(),
      oldPrice: undefined,
      currency,
      category,
      description: description.trim(),
      dimensions: dimensions.trim() || undefined,
      material: material.trim() || undefined,
      moq: typeof moq === 'number' ? moq : undefined,
      images: images.length > 0 ? images : ['data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f5f5f4"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="%23a8a29e">Sin Imagen</text></svg>'],
      tags: selectedTags,
      affiliateLinks: cleanedAffiliateLinks.length > 0 ? cleanedAffiliateLinks : undefined,
      createdAt: editingId ? products.find((p) => p.id === editingId)?.createdAt || Date.now() : Date.now()
    };

    if (editingId) {
      setProducts((prev) => prev.map((p) => (p.id === editingId ? productData : p)));
    } else {
      setProducts((prev) => [productData, ...prev]);
    }

    resetForm();
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    setProducts((prev) => prev.filter((p) => p.id !== deleteTargetId));
    setDeleteTargetId(null);
  };

  return (
    <div
      ref={sectionRef}
      className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/70 shadow-sm transition-all overflow-hidden"
    >
      <button
        type="button"
        onClick={handleHeaderToggle}
        className="w-full flex items-center justify-between text-left group cursor-pointer gap-3"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="p-2.5 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-700 group-hover:bg-amber-100 transition-colors shrink-0">
            <Package className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-stone-900 text-base">Productos</h3>
              <span className="px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-xs font-semibold">
                {products.length}
              </span>
            </div>
            <p className="text-xs text-stone-500 truncate sm:whitespace-normal">
              Gestión de catálogo, precios, fotos y medidas
            </p>
          </div>
        </div>
        <div className="p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0">
          {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
        </div>
      </button>

      {!isCollapsed && (
        <div className="mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn">
          {isEditing ? (
            <form
              onSubmit={handleSave}
              className="bg-stone-50 p-4 sm:p-5 rounded-2xl border border-stone-200/80 space-y-4 animate-fadeIn"
            >
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <h4 className="font-bold text-stone-900 text-sm">
                  {editingId ? 'Editar Producto' : 'Crear Nuevo Producto'}
                </h4>
                <button
                  type="button"
                  onClick={resetForm}
                  className="p-1 text-stone-400 hover:text-stone-600 rounded-lg hover:bg-stone-200/60 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nombre del Producto *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Silla Acapulco Clásica"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    SKU / Código
                  </label>
                  <input
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="PROD-01"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Precio 1
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) =>
                      setPrice(e.target.value === '' ? '' : parseFloat(e.target.value))
                    }
                    placeholder="Ej: $100.000"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Precio 2 Rebaja
                  </label>
                  <input
                    type="text"
                    value={salePrice}
                    onChange={(e) => setSalePrice(e.target.value)}
                    placeholder="Ej: $80.000"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                  <p className="text-[11px] text-stone-500 mt-1">
                    Si rellenas este campo, se mostrará tachado el Precio 1 junto a este precio como precio final. Déjalo vacío para no mostrar rebaja.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Moneda</label>
                  <input
                    type="text"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    placeholder="USD"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Categoría
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  >
                    {categories
                      .filter((c) => c !== 'TODOS')
                      .map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              {/* Etiquetas (selector múltiple colapsable con checkboxes) */}
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Etiquetas
                </label>
                <div className="relative">
                  <button
                    type="button"
                    id="btn-product-tags-dropdown"
                    onClick={() => setIsTagsOpen((prev) => !prev)}
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none flex items-center justify-between gap-2 cursor-pointer hover:border-stone-300 transition-colors"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Tag className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span className="truncate">
                        Seleccionar etiquetas ({selectedTags.length}{' '}
                        {selectedTags.length === 1 ? 'seleccionada' : 'seleccionadas'})
                      </span>
                    </span>
                    <span className="text-stone-400 shrink-0">
                      {isTagsOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isTagsOpen && (
                    <div
                      id="product-tags-dropdown-panel"
                      className="mt-1.5 bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden animate-fadeIn"
                    >
                      {tags.length === 0 ? (
                        <p className="px-3 py-3 text-xs text-stone-500 text-center">
                          No hay etiquetas disponibles. Agrégalas en el apartado "Etiquetas".
                        </p>
                      ) : (
                        <div className="max-h-48 overflow-y-auto p-1.5 space-y-0.5 divide-y divide-stone-100/70">
                          {tags.map((tag, idx) => {
                            const cleanTag = tag.trim().replace(/^#+/, '');
                            if (!cleanTag) return null;
                            const isChecked = selectedTags.some(
                              (t) => t.trim().toLowerCase() === cleanTag.toLowerCase()
                            );
                            return (
                              <label
                                key={idx}
                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-stone-50 cursor-pointer text-xs font-medium text-stone-800 select-none"
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => handleToggleTag(cleanTag)}
                                  className="w-4 h-4 rounded border-stone-300 accent-stone-900 cursor-pointer shrink-0"
                                />
                                <span className="truncate">#{cleanTag}</span>
                              </label>
                            );
                          })}
                        </div>
                      )}
                      <div className="flex items-center justify-between px-3 py-2 bg-stone-50 border-t border-stone-100">
                        <span className="text-[11px] text-stone-500">
                          {selectedTags.length}{' '}
                          {selectedTags.length === 1 ? 'seleccionada' : 'seleccionadas'}
                        </span>
                        <button
                          type="button"
                          id="btn-close-tags-dropdown"
                          onClick={() => setIsTagsOpen(false)}
                          className="px-3 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          Cerrar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Descripción
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detalla el material, diseño, uso y características..."
                  className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Dimensiones
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="Ej. 75 x 85 x 90 cm"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Material</label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder="Ej. Madera de Roble"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Pedido Mínimo (MOQ)
                  </label>
                  <input
                    type="number"
                    value={moq}
                    onChange={(e) =>
                      setMoq(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                    }
                    placeholder="Ej. 10"
                    className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Imágenes del Producto
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {images.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative group w-20 h-20 rounded-xl overflow-hidden border border-stone-200 bg-white"
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <label className="w-20 h-20 rounded-xl border-2 border-dashed border-stone-300 hover:border-stone-400 flex flex-col items-center justify-center cursor-pointer bg-white text-stone-400 hover:text-stone-600 transition-colors">
                    <Plus className="w-5 h-5" />
                    <span className="text-[10px] font-semibold mt-1">Añadir</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Subsección colapsable: Enlaces de afiliados (opcional) */}
              <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setIsAffiliateOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-left hover:bg-stone-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="text-xs font-semibold text-stone-800">
                      Enlaces de afiliados (opcional)
                    </span>
                    {affiliateLinks.length > 0 && (
                      <span className="px-2 py-0.5 bg-amber-50 border border-amber-200/60 text-amber-800 rounded-full text-[11px] font-semibold">
                        {affiliateLinks.length}
                      </span>
                    )}
                  </div>
                  <div className="text-stone-400 shrink-0">
                    {isAffiliateOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isAffiliateOpen && (
                  <div className="p-3.5 pt-3 border-t border-stone-100 space-y-3">
                    {affiliateLinks.length > 0 && (
                      <div className="space-y-2.5">
                        {affiliateLinks.map((link, idx) => {
                          const trimmed = (link.url || '').trim();
                          const isInvalid =
                            trimmed.length > 0 && !/^https?:\/\/.+/i.test(trimmed);
                          return (
                            <div
                              key={idx}
                              className="p-3 bg-stone-50 rounded-xl border border-stone-200/80 space-y-2"
                            >
                              <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5">
                                <div className="shrink-0">
                                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                                    Ícono (imagen)
                                  </label>
                                  <div className="flex items-center gap-2">
                                    {link.icon ? (
                                      <div className="relative w-9 h-9 rounded-xl border border-stone-200 bg-white flex items-center justify-center p-1 shrink-0">
                                        <img
                                          src={link.icon}
                                          alt="Ícono"
                                          className="w-full h-full object-contain"
                                        />
                                        <button
                                          type="button"
                                          onClick={() => updateAffiliateLink(idx, 'icon', '')}
                                          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xs cursor-pointer"
                                          title="Quitar ícono"
                                        >
                                          <X className="w-2.5 h-2.5" />
                                        </button>
                                      </div>
                                    ) : null}
                                    <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer">
                                      <ImageIcon className="w-3.5 h-3.5 text-stone-500" />
                                      <span>{link.icon ? 'Cambiar' : 'Subir ícono'}</span>
                                      <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/svg+xml,image/*"
                                        onChange={(e) => handleAffiliateIconUpload(idx, e)}
                                        className="hidden"
                                      />
                                    </label>
                                  </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                                    URL del enlace *
                                  </label>
                                  <input
                                    type="url"
                                    required
                                    value={link.url}
                                    onChange={(e) =>
                                      updateAffiliateLink(idx, 'url', e.target.value)
                                    }
                                    placeholder="https://ejemplo.com/diseno"
                                    className={`w-full min-w-0 text-xs px-3 py-2 bg-white text-stone-900 border ${
                                      isInvalid ? 'border-red-500' : 'border-stone-200'
                                    } rounded-xl focus:outline-none`}
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeAffiliateLink(idx)}
                                  className="shrink-0 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 rounded-xl transition-colors cursor-pointer"
                                  title="Eliminar enlace"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Eliminar</span>
                                </button>
                              </div>
                              {isInvalid && (
                                <p className="text-[11px] text-red-600 font-medium">
                                  La URL debe comenzar con http:// o https://
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {affiliateError && (
                      <p className="text-xs text-red-600 font-semibold">
                        {affiliateError}
                      </p>
                    )}

                    <div>
                      <button
                        type="button"
                        onClick={addAffiliateLink}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ Agregar enlace</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-200/60 rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-stone-900 hover:bg-stone-800 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  Guardar Producto
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar por nombre, SKU o material..."
                    className="w-full min-w-0 text-xs pl-9 pr-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="flex-1 sm:flex-initial min-w-0 text-xs px-3 py-2.5 bg-stone-50 text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleStartNewProduct}
                    className="shrink-0 px-3.5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span>Nuevo Producto</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-stone-100">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="py-3 flex items-center justify-between gap-2 sm:gap-3 hover:bg-stone-50/50 rounded-xl px-2 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-stone-100 overflow-hidden border border-stone-200 shrink-0">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-stone-900 leading-tight truncate">
                          {p.name}
                        </h4>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs text-stone-500">
                          <span className="font-semibold text-stone-800">
                            ${p.price} {p.currency}
                          </span>
                          <span>•</span>
                          <span className="truncate">{p.category}</span>
                          {p.sku && <span className="truncate">• {p.sku}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(p)}
                        className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                        title="Editar producto"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTargetId(p.id)}
                        className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <CustomConfirm
        isOpen={deleteTargetId !== null}
        title="¿Eliminar este producto?"
        message="Esta acción no se puede deshacer. El producto será eliminado del catálogo."
        confirmText="Eliminar"
        cancelText="Cancelar"
        isDestructive={true}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
}
