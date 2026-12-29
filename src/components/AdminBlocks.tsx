import React, { useState, useRef, useEffect } from 'react';
import { Plus, Trash2, Edit2, Check, X, Sparkles, Image as ImageIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { CustomBlock } from '../types';
import { compressImageFile } from '../lib/imageUtils';
import { scrollToAdminSection } from '../lib/scrollUtils';

export type { CustomBlock };

interface AdminBlocksProps {
  customBlocks: CustomBlock[];
  setCustomBlocks: React.Dispatch<React.SetStateAction<CustomBlock[]>>;
  isOpen?: boolean;
  onToggle?: () => void;
}

export function AdminBlocks({ customBlocks, setCustomBlocks, isOpen, onToggle }: AdminBlocksProps) {
  const [localCollapsed, setLocalCollapsed] = useState(true);
  const isCollapsed = isOpen !== undefined ? !isOpen : localCollapsed;
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [badge, setBadge] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    if (!isCollapsed) {
      scrollToAdminSection(sectionRef.current, 30);
    }
  }, [isCollapsed]);

  const handleHeaderToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setLocalCollapsed(!localCollapsed);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 800, 0.8);
    if (compressed) setImage(compressed);
    e.target.value = '';
  };

  const handleStartEdit = (b: CustomBlock) => {
    setEditingId(b.id);
    setTitle(b.title || '');
    setContent(b.content || '');
    setBadge(b.badge || '');
    setImage(b.image || '');
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 40);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setBadge('');
    setImage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    if (editingId) {
      setCustomBlocks((prev) =>
        prev.map((b) =>
          b.id === editingId
            ? {
                ...b,
                title: title.trim(),
                content: content.trim(),
                badge: badge.trim() || undefined,
                image: image || undefined
              }
            : b
        )
      );
      setEditingId(null);
    } else {
      const newBlock: CustomBlock = {
        id: `block-${Date.now()}`,
        title: title.trim(),
        content: content.trim(),
        badge: badge.trim() || undefined,
        image: image || undefined,
        createdAt: Date.now()
      };
      setCustomBlocks((prev) => [newBlock, ...prev]);
    }

    setTitle('');
    setContent('');
    setBadge('');
    setImage('');
  };

  const handleDelete = (id: string) => {
    if (editingId === id) {
      handleCancelEdit();
    }
    setCustomBlocks((prev) => prev.filter((b) => b.id !== id));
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
          <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 group-hover:bg-rose-100 transition-colors shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-stone-900 text-base">Promociones</h3>
              <span className="px-2 py-0.5 bg-rose-50 border border-rose-200/60 text-rose-700 rounded-full text-xs font-semibold">
                {customBlocks.length}
              </span>
            </div>
            <p className="text-xs text-stone-500 truncate sm:whitespace-normal">
              Banners destacados y ofertas especiales
            </p>
          </div>
        </div>
        <div className="p-1 text-stone-400 group-hover:text-stone-600 transition-colors shrink-0">
          {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
        </div>
      </button>

      {!isCollapsed && (
        <div className="mt-5 pt-4 border-t border-stone-100 space-y-5 animate-fadeIn">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className={`p-4 rounded-xl border space-y-3 transition-colors ${
              editingId
                ? 'bg-amber-50/60 border-amber-200'
                : 'bg-stone-50 border-stone-200/60'
            }`}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                {editingId ? 'Editar Bloque / Servicio' : 'Nuevo Bloque Destacado'}
              </h4>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="text-xs text-stone-500 hover:text-stone-700 font-medium cursor-pointer"
                >
                  Cancelar edición
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Título del bloque o anuncio..."
                className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
              />
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="Distintivo / Badge (ej. Promo, Nuevo)..."
                className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
              />
            </div>
            <textarea
              rows={2}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Texto o descripción del aviso..."
              className="w-full min-w-0 text-sm px-3 py-2 bg-white text-stone-900 border border-stone-200 rounded-xl focus:outline-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-1.5 px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-medium text-stone-700 cursor-pointer hover:bg-stone-100">
                  <ImageIcon className="w-4 h-4 text-stone-500 shrink-0" />
                  <span>{image ? 'Cambiar Imagen' : 'Subir Imagen'}</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
                {image && (
                  <button
                    type="button"
                    onClick={() => setImage('')}
                    className="text-xs text-red-600 hover:underline cursor-pointer"
                  >
                    Quitar imagen
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="flex-1 sm:flex-initial px-4 py-2 border border-stone-300 bg-white text-stone-700 rounded-xl text-xs font-semibold hover:bg-stone-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4 shrink-0" />
                    <span>Cancelar</span>
                  </button>
                )}
                <button
                  type="submit"
                  className={`flex-1 sm:flex-initial px-4 py-2 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0 ${
                    editingId
                      ? 'bg-amber-600 hover:bg-amber-700 shadow-xs'
                      : 'bg-stone-900 hover:bg-stone-800'
                  }`}
                >
                  {editingId ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" />
                      <span>Guardar</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 shrink-0" />
                      <span>Agregar Bloque</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-3">
            {customBlocks.map((b) => (
              <div
                key={b.id}
                className={`flex items-center justify-between gap-3 p-3.5 bg-white border rounded-xl shadow-xs transition-colors ${
                  editingId === b.id
                    ? 'border-amber-400 bg-amber-50/20 ring-1 ring-amber-300'
                    : 'border-stone-200'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {b.image && (
                    <img src={b.image} alt="" className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {b.badge && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-md text-[10px] font-bold shrink-0">
                          {b.badge}
                        </span>
                      )}
                      <h4 className="text-sm font-bold text-stone-900 truncate">{b.title}</h4>
                    </div>
                    {b.content && <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">{b.content}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(b)}
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      editingId === b.id
                        ? 'text-amber-700 bg-amber-100'
                        : 'text-stone-400 hover:text-stone-700 hover:bg-stone-100'
                    }`}
                    title="Editar tarjeta"
                    aria-label="Editar tarjeta"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(b.id)}
                    className="text-stone-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                    title="Eliminar tarjeta"
                    aria-label="Eliminar tarjeta"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

