import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown, ChevronUp, Plus, Trash2, X, Pencil, AlertTriangle, Upload, Smile, Code2, Image as ImageIcon } from 'lucide-react';
import { SeasonConfig, SeasonId } from '../types';
import { scrollToAdminSection } from '../lib/scrollUtils';
import { compressImageFile } from '../lib/imageUtils';
import { CustomConfirm } from './CustomConfirm';

type IconTab = 'emoji' | 'svg' | 'image';

const MAX_ICON_FILE_BYTES = 2 * 1024 * 1024; // 2 MB antes de comprimir

function isImageIcon(icon: string): boolean {
  const trimmed = (icon || '').trim();
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
  );
}

function detectIconTab(icon: string): IconTab {
  const trimmed = (icon || '').trim();
  if (isImageIcon(trimmed)) return 'image';
  if (trimmed.startsWith('<')) return 'svg';
  return 'emoji';
}

interface AdminSeasonsProps {
  seasons: SeasonConfig[];
  activeSeason: SeasonId;
  onUpdateSeason: (season: SeasonId) => void;
  onUpdateSeasons: (seasons: SeasonConfig[], nextActiveSeason?: SeasonId) => void;
  isOpen?: boolean;
  onToggle?: () => void;
}

const HEX_COLOR_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function toColorPickerHex(value: string, fallback = '#6366f1'): string {
  const trimmed = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed;
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return fallback;
}

function generateUniqueSeasonId(name: string, existingIds: Set<string>): string {
  let base = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '');

  if (!base || base === 'none') {
    base = 'temporada';
  }

  let candidate = base;
  let counter = 2;
  while (candidate === 'none' || existingIds.has(candidate)) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }
  return candidate;
}

function SeasonMiniIcon({ icon }: { icon: string }) {
  const trimmed = (icon || '').trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('<')) {
    return (
      <span
        className="inline-flex items-center justify-center w-6 h-6 shrink-0 select-none [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: trimmed }}
      />
    );
  }

  if (isImageIcon(trimmed)) {
    return (
      <img
        src={trimmed}
        alt=""
        className="w-6 h-6 object-contain shrink-0 select-none"
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      className="inline-flex items-center justify-center w-5 h-5 text-[18px] leading-none shrink-0 select-none"
      aria-hidden="true"
    >
      {trimmed}
    </span>
  );
}

interface SeasonFormState {
  name: string;
  ribbonText: string;
  ribbonColor: string;
  primaryColor: string;
  icon: string;
  iconMode: 'overlay' | 'behind';
  iconOffsetTop: string;
  iconOffsetRight: string;
}

const DEFAULT_NEW_SEASON_FORM: SeasonFormState = {
  name: '',
  ribbonText: '',
  ribbonColor: '#6366f1',
  primaryColor: '#6366f1',
  icon: '✨',
  iconMode: 'overlay',
  iconOffsetTop: '-9px',
  iconOffsetRight: '-7px'
};

export function AdminSeasons({
  seasons,
  activeSeason,
  onUpdateSeason,
  onUpdateSeasons,
  isOpen,
  onToggle
}: AdminSeasonsProps) {
  const [localCollapsed, setLocalCollapsed] = useState(true);
  const isCollapsed = isOpen !== undefined ? !isOpen : localCollapsed;
  const sectionRef = useRef<HTMLDivElement>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSeasonId, setEditingSeasonId] = useState<string | null>(null);
  const [form, setForm] = useState<SeasonFormState>(DEFAULT_NEW_SEASON_FORM);
  const [iconTab, setIconTab] = useState<IconTab>('emoji');
  const [isUploadingIcon, setIsUploadingIcon] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [seasonToDelete, setSeasonToDelete] = useState<SeasonConfig | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isCollapsed) {
      scrollToAdminSection(sectionRef.current, 30);
    }
  }, [isCollapsed]);

  const handleHeaderToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setLocalCollapsed((prev) => !prev);
    }
  };

  const activeSeasonConfig =
    activeSeason !== 'none'
      ? seasons.find((s) => s.id === activeSeason) ?? null
      : null;

  const openCreateModal = () => {
    setEditingSeasonId(null);
    setForm({ ...DEFAULT_NEW_SEASON_FORM });
    setIconTab('emoji');
    setImageError(null);
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (season: SeasonConfig) => {
    setEditingSeasonId(season.id);
    setForm({
      name: season.name || '',
      ribbonText: season.ribbonText || '',
      ribbonColor: season.ribbonColor || '#6366f1',
      primaryColor: season.primaryColor || '#6366f1',
      icon: season.icon || '',
      iconMode: season.iconMode === 'behind' ? 'behind' : 'overlay',
      iconOffsetTop: season.iconOffsetTop ?? '-9px',
      iconOffsetRight: season.iconOffsetRight ?? '-7px'
    });
    setIconTab(detectIconTab(season.icon || ''));
    setImageError(null);
    setFormError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSeasonId(null);
    setImageError(null);
    setFormError(null);
  };

  const handleIconFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setImageError(null);

    if (file.size > MAX_ICON_FILE_BYTES) {
      setImageError('El archivo supera los 2 MB. Redúcelo primero (por ejemplo con TinyPNG) e inténtalo de nuevo.');
      return;
    }

    const allowedTypes = ['image/png', 'image/svg+xml', 'image/webp', 'image/jpeg'];
    const lowerName = file.name.toLowerCase();
    const hasAllowedExt =
      lowerName.endsWith('.png') ||
      lowerName.endsWith('.svg') ||
      lowerName.endsWith('.webp') ||
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg');
    if (!allowedTypes.includes(file.type) && !hasAllowedExt) {
      setImageError('Formato no soportado. Usa PNG, SVG, WebP o JPG.');
      return;
    }

    setIsUploadingIcon(true);
    try {
      const processed = await compressImageFile(file, 256, 0.9);
      if (!processed) {
        setImageError('No se pudo procesar la imagen. Intenta con otro archivo.');
        return;
      }
      setForm((prev) => ({ ...prev, icon: processed }));
    } catch {
      setImageError('Ocurrió un error al cargar la imagen.');
    } finally {
      setIsUploadingIcon(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedRibbonColor = form.ribbonColor.trim();
    const trimmedPrimaryColor = form.primaryColor.trim();

    if (!trimmedName) {
      setFormError('El nombre de la temporada es obligatorio.');
      return;
    }
    if (trimmedName.toLowerCase() === 'ninguna') {
      setFormError('El nombre "Ninguna" está reservado. Elige otro nombre.');
      return;
    }
    if (!HEX_COLOR_REGEX.test(trimmedRibbonColor)) {
      setFormError('El color de la cinta debe ser un código hexadecimal válido (ej: #6366f1).');
      return;
    }
    if (!HEX_COLOR_REGEX.test(trimmedPrimaryColor)) {
      setFormError('El color primario debe ser un código hexadecimal válido (ej: #6366f1).');
      return;
    }

    const cleanOffsetTop = form.iconOffsetTop.trim();
    const cleanOffsetRight = form.iconOffsetRight.trim();

    if (editingSeasonId) {
      const updatedSeason: SeasonConfig = {
        id: editingSeasonId,
        name: trimmedName,
        ribbonText: form.ribbonText,
        ribbonColor: trimmedRibbonColor,
        primaryColor: trimmedPrimaryColor,
        icon: form.icon.trim(),
        iconMode: form.iconMode,
        ...(form.iconMode === 'overlay'
          ? {
              iconOffsetTop: cleanOffsetTop || '-9px',
              iconOffsetRight: cleanOffsetRight || '-7px'
            }
          : {})
      };
      const nextList = seasons.map((s) => (s.id === editingSeasonId ? updatedSeason : s));
      onUpdateSeasons(nextList);
    } else {
      const existingIds = new Set(seasons.map((s) => s.id));
      const newId = generateUniqueSeasonId(trimmedName, existingIds);
      const newSeason: SeasonConfig = {
        id: newId,
        name: trimmedName,
        ribbonText: form.ribbonText,
        ribbonColor: trimmedRibbonColor,
        primaryColor: trimmedPrimaryColor,
        icon: form.icon.trim(),
        iconMode: form.iconMode,
        ...(form.iconMode === 'overlay'
          ? {
              iconOffsetTop: cleanOffsetTop || '-9px',
              iconOffsetRight: cleanOffsetRight || '-7px'
            }
          : {})
      };
      onUpdateSeasons([...seasons, newSeason]);
    }

    closeModal();
  };

  const requestDeleteCurrent = () => {
    if (!editingSeasonId) return;
    const target = seasons.find((s) => s.id === editingSeasonId);
    if (target) {
      setSeasonToDelete(target);
    }
  };

  const confirmDeleteSeason = () => {
    if (!seasonToDelete) return;
    const remaining = seasons.filter((s) => s.id !== seasonToDelete.id);
    const nextActive = activeSeason === seasonToDelete.id ? 'none' : undefined;
    onUpdateSeasons(remaining, nextActive);
    setSeasonToDelete(null);
    closeModal();
  };

  const showBehindSvgWarning =
    form.iconMode === 'behind' &&
    !form.icon.trim().startsWith('<') &&
    !isImageIcon(form.icon);

  return (
    <div
      ref={sectionRef}
      className="bg-white dark:bg-neutral-900 rounded-2xl p-4 sm:p-5 border border-stone-200/70 dark:border-neutral-700/80 shadow-sm transition-all overflow-hidden"
    >
      <button
        type="button"
        id="btn-toggle-admin-seasons"
        onClick={handleHeaderToggle}
        className="w-full flex items-center justify-between text-left group cursor-pointer gap-3"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="p-2.5 bg-rose-50 dark:bg-neutral-800 border border-rose-100 dark:border-neutral-700 rounded-xl text-rose-600 dark:text-rose-400 group-hover:bg-rose-100 dark:group-hover:bg-neutral-700 transition-colors shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-stone-900 dark:text-neutral-100 text-base">
                Temporadas
              </h3>
              {activeSeasonConfig && (
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: activeSeasonConfig.ribbonColor }}
                >
                  {activeSeasonConfig.name}
                </span>
              )}
            </div>
            <p className="text-xs text-stone-500 dark:text-neutral-400 truncate sm:whitespace-normal">
              Crea, edita y activa campañas temáticas con cinta, colores e ícono sobre el logo
            </p>
          </div>
        </div>
        <div className="p-1 text-stone-400 group-hover:text-stone-600 dark:group-hover:text-neutral-200 transition-colors shrink-0">
          {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
        </div>
      </button>

      {!isCollapsed && (
        <div className="mt-5 pt-4 border-t border-stone-100 dark:border-neutral-800 space-y-4 animate-fadeIn">
          <div className="bg-stone-50/80 dark:bg-neutral-900/70 p-4 rounded-xl border border-stone-200/60 dark:border-neutral-700/80 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <p className="text-xs font-bold text-stone-800 dark:text-neutral-200">
                  Temporada activa
                </p>
                <p className="text-[11px] text-stone-500 dark:text-neutral-300 mt-0.5">
                  Usa el círculo para activar una temporada o haz clic en una tarjeta para editarla.
                </p>
              </div>
              <button
                type="button"
                id="btn-new-season"
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-stone-900 hover:bg-stone-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Nueva temporada</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Tarjeta fija "Ninguna" */}
              {(() => {
                const isNoneSelected = activeSeason === 'none' || !activeSeasonConfig;
                return (
                  <label
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                      isNoneSelected
                        ? 'bg-[#ffffff] dark:bg-neutral-900 border-stone-900 dark:border-white/70 ring-1 ring-stone-900/10 dark:ring-white/20 shadow-sm'
                        : 'bg-[#ffffff] dark:bg-neutral-800 border-neutral-200 dark:border-neutral-600 hover:border-neutral-300 dark:hover:border-neutral-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="catalog-active-season"
                      id="radio-season-none"
                      value="none"
                      checked={isNoneSelected}
                      onChange={() => onUpdateSeason('none')}
                      className="mt-0.5 w-4 h-4 accent-stone-900 dark:accent-amber-400 cursor-pointer shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-stone-900 dark:text-neutral-100">
                        Ninguna
                      </span>
                      <p className="text-[11px] text-stone-500 dark:text-neutral-300 mt-1 leading-snug">
                        Aspecto original del catálogo sin cinta ni cambios de color
                      </p>
                    </div>
                  </label>
                );
              })()}

              {/* Tarjetas editables de cada temporada */}
              {seasons.map((season) => {
                const isSelected = activeSeason === season.id;
                const selectedAccentStyle = isSelected
                  ? {
                      borderColor: season.ribbonColor,
                      boxShadow: `0 0 0 1px ${season.ribbonColor}`
                    }
                  : undefined;

                return (
                  <div
                    key={season.id}
                    role="button"
                    tabIndex={0}
                    id={`card-season-${season.id}`}
                    style={selectedAccentStyle}
                    onClick={() => openEditModal(season)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openEditModal(season);
                      }
                    }}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none group ${
                      isSelected
                        ? 'bg-[#ffffff] dark:bg-neutral-900 border-stone-900 dark:border-neutral-300 shadow-sm'
                        : 'bg-[#ffffff] dark:bg-neutral-800 border-neutral-200 dark:border-neutral-600 hover:border-neutral-300 dark:hover:border-neutral-500'
                    }`}
                    title={`Editar ${season.name}`}
                  >
                    <input
                      type="radio"
                      name="catalog-active-season"
                      id={`radio-season-${season.id}`}
                      value={season.id}
                      checked={isSelected}
                      onClick={(e) => e.stopPropagation()}
                      onChange={() => onUpdateSeason(season.id)}
                      className="mt-0.5 w-4 h-4 accent-stone-900 dark:accent-amber-400 cursor-pointer shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <SeasonMiniIcon icon={season.icon} />
                          <span className="text-xs font-bold text-stone-900 dark:text-neutral-100 truncate">
                            {season.name}
                          </span>
                        </div>
                        <Pencil className="w-3.5 h-3.5 text-stone-400 dark:text-neutral-400 opacity-70 group-hover:opacity-100 shrink-0" />
                      </div>
                      <p className="text-[11px] text-stone-500 dark:text-neutral-300 mt-1 leading-snug line-clamp-2">
                        {season.ribbonText?.trim()
                          ? season.ribbonText
                          : 'Sin texto en la cinta superior'}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className="inline-block w-3 h-3 rounded-full border border-black/10 dark:border-white/20 shrink-0"
                          style={{ backgroundColor: season.ribbonColor }}
                          title={`Cinta: ${season.ribbonColor}`}
                        />
                        <span
                          className="inline-block w-3 h-3 rounded-full border border-black/10 dark:border-white/20 shrink-0"
                          style={{ backgroundColor: season.primaryColor }}
                          title={`Primario: ${season.primaryColor}`}
                        />
                        <span className="text-[10px] font-medium text-stone-500 dark:text-neutral-300">
                          {season.iconMode === 'behind' ? 'Detrás del logo' : 'Encima del logo'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal Crear / Editar Temporada */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          onClick={closeModal}
        >
          <div
            className="bg-[#ffffff] dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col border border-neutral-200 dark:border-neutral-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 dark:border-neutral-700 shrink-0">
              <h4 className="text-base font-bold text-stone-900 dark:text-neutral-100">
                {editingSeasonId ? 'Editar temporada' : 'Nueva temporada'}
              </h4>
              <button
                type="button"
                onClick={closeModal}
                className="p-1.5 text-stone-400 hover:text-stone-700 dark:text-neutral-400 dark:hover:text-neutral-100 rounded-lg hover:bg-stone-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="overflow-y-auto p-5 space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs font-medium text-red-700 dark:text-red-300">
                  {formError}
                </div>
              )}

              {/* Nombre */}
              <div>
                <label
                  htmlFor="season-form-name"
                  className="block text-xs font-bold text-stone-800 dark:text-neutral-200 mb-1.5"
                >
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="season-form-name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Ej: Halloween, Black Friday..."
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 placeholder:text-stone-400 dark:placeholder:text-neutral-400 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400"
                />
              </div>

              {/* Texto de la cinta */}
              <div>
                <label
                  htmlFor="season-form-ribbon-text"
                  className="block text-xs font-bold text-stone-800 dark:text-neutral-200 mb-1.5"
                >
                  Texto de la cinta (opcional)
                </label>
                <input
                  type="text"
                  id="season-form-ribbon-text"
                  value={form.ribbonText}
                  onChange={(e) => setForm((prev) => ({ ...prev, ribbonText: e.target.value }))}
                  placeholder="Déjalo vacío para ocultar la cinta superior"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 placeholder:text-stone-400 dark:placeholder:text-neutral-400 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400"
                />
              </div>

              {/* Colores */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="season-form-ribbon-color"
                    className="block text-xs font-bold text-stone-800 dark:text-neutral-200 mb-1.5"
                  >
                    Color de la cinta
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      aria-label="Selector de color de la cinta"
                      value={toColorPickerHex(form.ribbonColor)}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, ribbonColor: e.target.value }))
                      }
                      className="w-10 h-10 p-0.5 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-transparent cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      id="season-form-ribbon-color"
                      value={form.ribbonColor}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, ribbonColor: e.target.value }))
                      }
                      placeholder="#6366f1"
                      className="flex-1 min-w-0 text-xs sm:text-sm font-mono px-3 py-2 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="season-form-primary-color"
                    className="block text-xs font-bold text-stone-800 dark:text-neutral-200 mb-1.5"
                  >
                    Color primario
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      aria-label="Selector de color primario"
                      value={toColorPickerHex(form.primaryColor)}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, primaryColor: e.target.value }))
                      }
                      className="w-10 h-10 p-0.5 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-transparent cursor-pointer shrink-0"
                    />
                    <input
                      type="text"
                      id="season-form-primary-color"
                      value={form.primaryColor}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, primaryColor: e.target.value }))
                      }
                      placeholder="#6366f1"
                      className="flex-1 min-w-0 text-xs sm:text-sm font-mono px-3 py-2 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400"
                    />
                  </div>
                </div>
              </div>

              {/* Ícono con tabs: Emoji / SVG / Imagen */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="block text-xs font-bold text-stone-800 dark:text-neutral-200">
                    Ícono del logo
                  </label>
                  {form.icon.trim() && (
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-stone-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-600">
                      <span className="text-[10px] text-stone-500 dark:text-neutral-300">
                        Vista:
                      </span>
                      <SeasonMiniIcon icon={form.icon} />
                    </div>
                  )}
                </div>

                {/* Selector de tabs */}
                <div className="grid grid-cols-3 gap-1 p-1 mb-2.5 rounded-xl bg-stone-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                  <button
                    type="button"
                    id="tab-season-icon-emoji"
                    onClick={() => {
                      setIconTab('emoji');
                      setImageError(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      iconTab === 'emoji'
                        ? 'bg-[#ffffff] dark:bg-neutral-900 text-stone-900 dark:text-neutral-100 shadow-xs border border-neutral-200 dark:border-neutral-600'
                        : 'text-stone-600 dark:text-neutral-400 hover:text-stone-900 dark:hover:text-neutral-200 border border-transparent'
                    }`}
                  >
                    <Smile className="w-3.5 h-3.5" />
                    <span>Emoji</span>
                  </button>
                  <button
                    type="button"
                    id="tab-season-icon-svg"
                    onClick={() => {
                      setIconTab('svg');
                      setImageError(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      iconTab === 'svg'
                        ? 'bg-[#ffffff] dark:bg-neutral-900 text-stone-900 dark:text-neutral-100 shadow-xs border border-neutral-200 dark:border-neutral-600'
                        : 'text-stone-600 dark:text-neutral-400 hover:text-stone-900 dark:hover:text-neutral-200 border border-transparent'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>SVG</span>
                  </button>
                  <button
                    type="button"
                    id="tab-season-icon-image"
                    onClick={() => setIconTab('image')}
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      iconTab === 'image'
                        ? 'bg-[#ffffff] dark:bg-neutral-900 text-stone-900 dark:text-neutral-100 shadow-xs border border-neutral-200 dark:border-neutral-600'
                        : 'text-stone-600 dark:text-neutral-400 hover:text-stone-900 dark:hover:text-neutral-200 border border-transparent'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Imagen</span>
                  </button>
                </div>

                {iconTab === 'emoji' && (
                  <div>
                    <input
                      type="text"
                      id="season-form-icon"
                      value={isImageIcon(form.icon) || form.icon.trim().startsWith('<') ? '' : form.icon}
                      onChange={(e) => setForm((prev) => ({ ...prev, icon: e.target.value }))}
                      placeholder="✨"
                      className="w-full text-lg px-3.5 py-2 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 placeholder:text-stone-400 dark:placeholder:text-neutral-400 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400"
                    />
                    <p className="text-[11px] text-stone-500 dark:text-neutral-300 mt-1">
                      Escribe o pega un emoji (ej: 🎅, 👑, 🎩, 🎃).
                    </p>
                  </div>
                )}

                {iconTab === 'svg' && (
                  <div>
                    <textarea
                      id="season-form-icon"
                      rows={3}
                      value={isImageIcon(form.icon) ? '' : form.icon}
                      onChange={(e) => setForm((prev) => ({ ...prev, icon: e.target.value }))}
                      placeholder="<svg viewBox=&quot;0 0 24 24&quot;>...</svg>"
                      className="w-full text-xs sm:text-sm font-mono px-3.5 py-2.5 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 placeholder:text-stone-400 dark:placeholder:text-neutral-400 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400 resize-y"
                    />
                    <p className="text-[11px] text-stone-500 dark:text-neutral-300 mt-1">
                      Pega un SVG completo (&lt;svg&gt;...&lt;/svg&gt;)
                    </p>
                  </div>
                )}

                {iconTab === 'image' && (
                  <div className="space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="season-form-icon-file"
                      accept="image/png,image/svg+xml,image/webp,image/jpeg,.png,.svg,.webp,.jpg,.jpeg"
                      onChange={handleIconFileChange}
                      className="hidden"
                    />

                    <div className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-800/70">
                      {isImageIcon(form.icon) ? (
                        <div className="w-12 h-12 rounded-xl bg-[#ffffff] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center p-1 shrink-0">
                          <img
                            src={form.icon}
                            alt="Vista previa del ícono"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-stone-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-stone-400 dark:text-neutral-500 shrink-0">
                          <ImageIcon className="w-5 h-5" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            id="btn-upload-season-icon"
                            disabled={isUploadingIcon}
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-stone-900 hover:bg-stone-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>
                              {isUploadingIcon
                                ? 'Procesando...'
                                : isImageIcon(form.icon)
                                ? 'Cambiar imagen'
                                : 'Subir imagen'}
                            </span>
                          </button>

                          {isImageIcon(form.icon) && (
                            <button
                              type="button"
                              id="btn-remove-season-icon"
                              onClick={() => {
                                setForm((prev) => ({ ...prev, icon: '' }));
                                setImageError(null);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Quitar</span>
                            </button>
                          )}
                        </div>
                        <p className="text-[11px] text-stone-500 dark:text-neutral-400 mt-1">
                          PNG, SVG o WebP (máx. 2 MB)
                        </p>
                      </div>
                    </div>

                    {imageError && (
                      <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-[11px] font-medium text-red-700 dark:text-red-300">
                        {imageError}
                      </div>
                    )}

                    {/* Bloque de recomendaciones (dentro de la tab "Imagen") */}
                    <div className="rounded-lg border border-neutral-300 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-800 p-3 mt-2">
                      <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-200 mb-1.5 flex items-center gap-1.5">
                        💡 Recomendaciones
                      </p>
                      <ul className="text-xs text-neutral-600 dark:text-neutral-400 space-y-1 list-disc list-inside">
                        <li>
                          <strong className="text-neutral-700 dark:text-neutral-200">Formato ideal:</strong>{' '}
                          PNG con fondo transparente. Alternativas válidas: SVG (se ve nítido a cualquier tamaño), WebP. Evita JPG si necesitas transparencia (no la soporta).
                        </li>
                        <li>
                          <strong className="text-neutral-700 dark:text-neutral-200">Tamaño recomendado:</strong>{' '}
                          256 × 256 px es suficiente para ambos modos. Mínimo 128 × 128 px. El sistema redimensiona automáticamente si subes algo más grande.
                        </li>
                        <li>
                          <strong className="text-neutral-700 dark:text-neutral-200">Peso máximo:</strong>{' '}
                          2 MB antes de comprimir. Si tu archivo pesa más, redúcelo primero (por ejemplo con TinyPNG).
                        </li>
                        <li>
                          <strong className="text-neutral-700 dark:text-neutral-200">Consejo:</strong>{' '}
                          Usa el mismo estilo visual (línea, color, grosor) que tu logo para que se integre bien. En modo &quot;detrás del logo&quot; el ícono se ve al 50% de su tamaño, así que 256 px evita pixelado.
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Posición del ícono */}
              <div>
                <label
                  htmlFor="season-form-icon-mode"
                  className="block text-xs font-bold text-stone-800 dark:text-neutral-200 mb-1.5"
                >
                  Posición del ícono
                </label>
                <select
                  id="season-form-icon-mode"
                  value={form.iconMode}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      iconMode: e.target.value === 'behind' ? 'behind' : 'overlay'
                    }))
                  }
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400 cursor-pointer"
                >
                  <option value="overlay">Encima del logo (esquina superior derecha)</option>
                  <option value="behind">Detrás del logo (centrado)</option>
                </select>

                {showBehindSvgWarning && (
                  <div className="mt-2 flex items-start gap-2 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-700/80 text-[11px] font-medium text-amber-800 dark:text-amber-200">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>Recomendado usar SVG para modo detrás</span>
                  </div>
                )}
              </div>

              {/* Offsets finos (solo en modo overlay) */}
              {form.iconMode === 'overlay' && (
                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="season-form-offset-top"
                      className="block text-xs font-bold text-stone-800 dark:text-neutral-200 mb-1.5"
                    >
                      Ajuste superior (top)
                    </label>
                    <input
                      type="text"
                      id="season-form-offset-top"
                      value={form.iconOffsetTop}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, iconOffsetTop: e.target.value }))
                      }
                      placeholder="-9px"
                      className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="season-form-offset-right"
                      className="block text-xs font-bold text-stone-800 dark:text-neutral-200 mb-1.5"
                    >
                      Ajuste derecho (right)
                    </label>
                    <input
                      type="text"
                      id="season-form-offset-right"
                      value={form.iconOffsetRight}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, iconOffsetRight: e.target.value }))
                      }
                      placeholder="-7px"
                      className="w-full text-xs sm:text-sm font-mono px-3 py-2 bg-[#ffffff] dark:bg-neutral-800 text-stone-900 dark:text-neutral-100 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:outline-none focus:border-stone-500 dark:focus:border-neutral-400"
                    />
                  </div>
                </div>
              )}

              {/* Botones */}
              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-700 flex items-center justify-between gap-2 flex-wrap">
                <div>
                  {editingSeasonId && (
                    <button
                      type="button"
                      id="btn-delete-season"
                      onClick={requestDeleteCurrent}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 hover:bg-red-100 dark:hover:bg-red-900/60 border border-red-200 dark:border-red-800 rounded-xl transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Eliminar</span>
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    id="btn-cancel-season"
                    onClick={closeModal}
                    className="px-4 py-2 text-xs font-semibold text-stone-700 dark:text-neutral-200 bg-stone-100 dark:bg-neutral-800 hover:bg-stone-200 dark:hover:bg-neutral-700 rounded-xl transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    id="btn-save-season"
                    className="px-4 py-2 text-xs font-bold text-white bg-stone-900 hover:bg-stone-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmación de eliminación */}
      <CustomConfirm
        isOpen={seasonToDelete !== null}
        title="Eliminar temporada"
        message={
          seasonToDelete
            ? activeSeason === seasonToDelete.id
              ? `¿Estás seguro de que deseas eliminar "${seasonToDelete.name}"?\n\nEsta temporada está activa actualmente, por lo que el catálogo volverá a "Ninguna".`
              : `¿Estás seguro de que deseas eliminar la temporada "${seasonToDelete.name}"?`
            : ''
        }
        confirmText="Eliminar"
        cancelText="Cancelar"
        isDestructive={true}
        onConfirm={confirmDeleteSeason}
        onCancel={() => setSeasonToDelete(null)}
      />
    </div>
  );
}
