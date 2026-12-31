import React, { useState } from 'react';
import { ImagePlus, Plus, Trash2, Upload, X } from 'lucide-react';
import {
  ALL_FITS,
  ALL_PATTERNS,
  ALL_SIZES,
  ColorFamilyId,
  ColorPattern,
  FabricType,
  FitType,
  GarmentSize,
  Lang,
  ProductId,
  ProductItem,
  ProductVariant,
  colorFamiliesData,
  fabricSpecs,
} from '../data/appData';
import { Translations } from '../data/translations';

interface PendingUpload {
  id: string;
  fileName: string;
  url: string;
  colorName: string;
  colorHex: string;
  family: ColorFamilyId;
  pattern: ColorPattern;
}

interface ShopProductManagerModalProps {
  open: boolean;
  lang: Lang;
  t: Translations;
  products: ProductItem[];
  onClose: () => void;
  onAddVariantsToProduct: (productId: ProductId, variants: ProductVariant[]) => void;
  onRemoveVariantFromProduct: (productId: ProductId, variantId: string) => void;
  onCreateProduct: (product: ProductItem) => void;
  onDeleteProduct: (productId: ProductId) => void;
}

function guessColorHex(family: ColorFamilyId): string {
  const f = colorFamiliesData.find((x) => x.id === family);
  return f ? f.shades[2] : '#171717';
}

export const ShopProductManagerModal: React.FC<ShopProductManagerModalProps> = ({
  open,
  lang,
  t,
  products,
  onClose,
  onAddVariantsToProduct,
  onRemoveVariantFromProduct,
  onCreateProduct,
  onDeleteProduct,
}) => {
  const [tab, setTab] = useState<'batch' | 'new'>('batch');
  const [targetProductId, setTargetProductId] = useState<string>(products[0]?.id || 'tshirt');
  const [pendingUploads, setPendingUploads] = useState<PendingUpload[]>([]);

  // New Product form state
  const [styleId, setStyleId] = useState('PM-NEW01');
  const [name, setName] = useState('');
  const [categoryKey, setCategoryKey] = useState<ProductItem['categoryKey']>('tshirt');
  const [fabric, setFabric] = useState<FabricType>('cotton_combed');
  const [fit, setFit] = useState<FitType>('Classic Fit');
  const [pattern, setPattern] = useState<ColorPattern>('Solid');
  const [sizes, setSizes] = useState<GarmentSize[]>(['S', 'M', 'L', 'XL', '2XL']);
  const [newProdUploads, setNewProdUploads] = useState<PendingUpload[]>([]);

  if (!open) return null;

  const targetProduct = products.find((p) => p.id === targetProductId) || products[0];

  const handleFilesSelected = (files: FileList | null, target: 'batch' | 'new') => {
    if (!files || files.length === 0) return;
    const mapped: PendingUpload[] = Array.from(files).map((file, idx) => {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 24);
      return {
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        fileName: file.name,
        url: URL.createObjectURL(file),
        colorName: cleanName || `Varian ${idx + 1}`,
        colorHex: '#171717',
        family: 'black',
        pattern: 'Solid',
      };
    });
    if (target === 'batch') {
      setPendingUploads((prev) => [...prev, ...mapped]);
    } else {
      setNewProdUploads((prev) => [...prev, ...mapped]);
    }
  };

  const handleSaveBatchVariants = () => {
    if (!targetProduct || pendingUploads.length === 0) return;
    const newVariants: ProductVariant[] = pendingUploads.map((u) => ({
      id: `uv-${u.id}`,
      colorName: u.colorName || u.fileName,
      colorHex: u.colorHex,
      family: u.family,
      pattern: u.pattern,
      imageUrl: u.url,
    }));
    onAddVariantsToProduct(targetProduct.id, newVariants);
    setPendingUploads([]);
  };

  const toggleSize = (sz: GarmentSize) => {
    setSizes((prev) => (prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const categoryMap: Record<ProductItem['categoryKey'], string> = {
      tshirt: 'T-Shirt',
      polo: 'Polo Shirt',
      jaket_hoodie: 'Jaket & Hoodie',
      jersey: 'Jersey',
      cap: 'Caps & Hat',
      apron: 'Apron',
      totebag: 'Tote Bag',
      pouch: 'Pouch & Tas',
      aksesoris: 'Aksesoris',
    };
    const fabricLabel =
      fabric === 'cotton_combed'
        ? 'Cotton Combed (20s / 24s / 30s)'
        : fabric === 'cvc'
        ? 'CVC (Chief Value Cotton)'
        : 'Cotton Fleece 280–300 gsm';
    const weave = fabric === 'cotton_combed' ? 'jersey' : fabric === 'cvc' ? 'pique' : 'fleece';

    const variants: ProductVariant[] =
      newProdUploads.length > 0
        ? newProdUploads.map((u) => ({
            id: `npv-${u.id}`,
            colorName: u.colorName || 'Primary',
            colorHex: u.colorHex,
            family: u.family,
            pattern: u.pattern,
            imageUrl: u.url,
          }))
        : [
            {
              id: `npv-default-${Date.now()}`,
              colorName: 'Jet Black',
              colorHex: '#171717',
              family: 'black',
              pattern,
            },
          ];

    const families = Array.from(new Set(variants.map((v) => v.family)));
    const patterns = Array.from(new Set(variants.map((v) => v.pattern)));
    const idSlug = `custom-${Date.now()}`;

    const newProduct: ProductItem = {
      id: idSlug,
      styleId: styleId.trim() || `PM-${Date.now().toString().slice(-4)}`,
      categoryKey,
      category: categoryMap[categoryKey],
      name: name.trim(),
      file: newProdUploads[0]?.fileName || idSlug,
      defaultImageUrl: newProdUploads[0]?.url || '',
      portfolio: `${name.trim()} — ${fabricLabel}`,
      portfolioEn: `${name.trim()} — ${fabricLabel}`,
      material: fabricLabel,
      materialEn: fabricLabel,
      defaultFabric: fabric,
      supportedFabrics: [fabric],
      printing: 'DTF • Sablon • Sublim • Rubber • Plastisol • Discharge',
      printingMethods: [
        'DTF Printing',
        'Printing Sablon',
        'Sublim',
        'Print Rubber',
        'Print Plastisol',
        'Print Discharge',
      ],
      minOrder: 'Minimal order 36 pcs (3 lusin)',
      minOrderEn: 'Minimum order 36 pcs (3 dozen)',
      weave,
      defaultColor: variants[0].colorHex,
      areas: ['Dada Tengah', 'Dada Kiri Logo', 'Punggung Belakang'],
      fit,
      sizes: sizes.length > 0 ? sizes : ['S', 'M', 'L', 'XL'],
      colorFamilies: families,
      colorPatterns: patterns,
      popularity: 88,
      variants,
      isCustom: true,
    };

    onCreateProduct(newProduct);
    setName('');
    setStyleId(`PM-NEW0${products.length - 5}`);
    setNewProdUploads([]);
  };

  const customProducts = products.filter((p) => p.isCustom);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden border border-[#d4d4d4] shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0d0d0d] text-white flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <ImagePlus className="w-4 h-4 text-[#f97316]" />
              {t.shopPage.managerTitle}
            </h3>
            <p className="text-[11px] text-[#a3a3a3] mt-0.5">{t.shopPage.managerSub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#a3a3a3] hover:bg-white/10 hover:text-white cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#d4d4d4] bg-[#f8f8f8]">
          <button
            type="button"
            onClick={() => setTab('batch')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
              tab === 'batch'
                ? 'border-[#f97316] bg-white text-[#0d0d0d]'
                : 'border-transparent text-[#737373] hover:text-[#0d0d0d]'
            }`}
          >
            {t.shopPage.tabBatchUpload}
          </button>
          <button
            type="button"
            onClick={() => setTab('new')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
              tab === 'new'
                ? 'border-[#f97316] bg-white text-[#0d0d0d]'
                : 'border-transparent text-[#737373] hover:text-[#0d0d0d]'
            }`}
          >
            {t.shopPage.tabAddProduct}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {tab === 'batch' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-[#0d0d0d] mb-1.5">
                  {t.shopPage.selectTargetProduct}
                </label>
                <select
                  value={targetProduct?.id || ''}
                  onChange={(e) => setTargetProductId(e.target.value)}
                  className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-3 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#f97316]"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.styleId} — {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <label className="block rounded-2xl border-2 border-dashed border-[#d4d4d4] hover:border-[#f97316] bg-[#f8f8f8] p-6 text-center cursor-pointer transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFilesSelected(e.target.files, 'batch')}
                />
                <Upload className="w-6 h-6 mx-auto text-[#525252] mb-2" />
                <p className="text-xs font-bold text-[#0d0d0d]">{t.shopPage.uploadMultipleTitle}</p>
                <p className="text-[11px] text-[#737373] mt-0.5">{t.shopPage.uploadMultipleSub}</p>
              </label>

              {pendingUploads.length > 0 && (
                <div className="space-y-3">
                  {pendingUploads.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] p-3"
                    >
                      <img
                        src={item.url}
                        alt={item.colorName}
                        className="w-16 h-16 rounded-lg object-contain bg-white border border-[#d4d4d4] shrink-0"
                      />
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-4 gap-2">
                        <input
                          type="text"
                          value={item.colorName}
                          placeholder={t.shopPage.colorNamePlaceholder}
                          onChange={(e) =>
                            setPendingUploads((prev) =>
                              prev.map((u, i) => (i === idx ? { ...u, colorName: e.target.value } : u))
                            )
                          }
                          className="sm:col-span-2 rounded-lg bg-white border border-[#d4d4d4] px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#f97316]"
                        />
                        <select
                          value={item.family}
                          onChange={(e) => {
                            const fam = e.target.value as ColorFamilyId;
                            setPendingUploads((prev) =>
                              prev.map((u, i) =>
                                i === idx ? { ...u, family: fam, colorHex: guessColorHex(fam) } : u
                              )
                            );
                          }}
                          className="rounded-lg bg-white border border-[#d4d4d4] px-2 py-1.5 text-xs focus:outline-none focus:border-[#f97316]"
                        >
                          {colorFamiliesData.map((cf) => (
                            <option key={cf.id} value={cf.id}>
                              {lang === 'en' ? cf.labelEn : cf.labelId}
                            </option>
                          ))}
                        </select>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="color"
                            value={item.colorHex}
                            onChange={(e) =>
                              setPendingUploads((prev) =>
                                prev.map((u, i) => (i === idx ? { ...u, colorHex: e.target.value } : u))
                              )
                            }
                            className="w-8 h-8 rounded-lg border border-[#d4d4d4] bg-white p-0.5 cursor-pointer shrink-0"
                          />
                          <select
                            value={item.pattern}
                            onChange={(e) =>
                              setPendingUploads((prev) =>
                                prev.map((u, i) =>
                                  i === idx ? { ...u, pattern: e.target.value as ColorPattern } : u
                                )
                              )
                            }
                            className="flex-1 rounded-lg bg-white border border-[#d4d4d4] px-1.5 py-1.5 text-[11px] focus:outline-none focus:border-[#f97316]"
                          >
                            {ALL_PATTERNS.map((pt) => (
                              <option key={pt} value={pt}>
                                {pt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingUploads((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="text-[#737373] hover:text-[#ea580c] p-1 cursor-pointer self-end sm:self-center"
                        aria-label="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleSaveBatchVariants}
                    className="w-full py-3 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] cursor-pointer"
                  >
                    {t.shopPage.saveVariantsBtn} ({pendingUploads.length})
                  </button>
                </div>
              )}

              {/* Existing variants with uploaded images */}
              {targetProduct && (
                <div className="pt-4 border-t border-[#d4d4d4]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#525252] mb-3">
                    {t.shopPage.existingVariants} ({targetProduct.variants.length})
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {targetProduct.variants.map((v) => (
                      <div
                        key={v.id}
                        className="rounded-xl border border-[#d4d4d4] bg-[#f8f8f8] p-2 relative group"
                      >
                        <div className="aspect-square rounded-lg bg-white border border-[#f2f2f2] flex items-center justify-center mb-1.5 overflow-hidden">
                          {v.imageUrl ? (
                            <img
                              src={v.imageUrl}
                              alt={v.colorName}
                              className="w-full h-full object-contain p-1"
                            />
                          ) : (
                            <div
                              className="w-10 h-10 rounded-full border border-[#d4d4d4]"
                              style={{ backgroundColor: v.colorHex }}
                            />
                          )}
                        </div>
                        <p className="text-[11px] font-bold text-[#0d0d0d] truncate">{v.colorName}</p>
                        <p className="text-[10px] text-[#737373] truncate">{v.pattern}</p>
                        {v.id.startsWith('uv-') && (
                          <button
                            type="button"
                            onClick={() => onRemoveVariantFromProduct(targetProduct.id, v.id)}
                            className="absolute top-1.5 right-1.5 rounded-full bg-white/90 border border-[#d4d4d4] text-[#ea580c] p-1 cursor-pointer"
                            aria-label="Remove variant"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    {t.shopPage.newProdStyleId}
                  </label>
                  <input
                    type="text"
                    required
                    value={styleId}
                    onChange={(e) => setStyleId(e.target.value)}
                    className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-3 py-2 text-xs font-mono font-bold focus:outline-none focus:border-[#f97316]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    {t.shopPage.newProdName}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Heavyweight Boxy Tee"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-3 py-2 text-xs focus:outline-none focus:border-[#f97316]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    {t.shopPage.newProdCategory}
                  </label>
                  <select
                    value={categoryKey}
                    onChange={(e) => setCategoryKey(e.target.value as ProductItem['categoryKey'])}
                    className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-2.5 py-2 text-xs focus:outline-none focus:border-[#f97316]"
                  >
                    <option value="tshirt">{t.catalog.categories.tshirt}</option>
                    <option value="polo">{t.catalog.categories.polo}</option>
                    <option value="jaket_hoodie">{t.catalog.categories.jaket_hoodie}</option>
                    <option value="jersey">{t.catalog.categories.jersey}</option>
                    <option value="cap">{t.catalog.categories.cap}</option>
                    <option value="apron">{t.catalog.categories.apron}</option>
                    <option value="totebag">{t.catalog.categories.totebag}</option>
                    <option value="pouch">{t.catalog.categories.pouch}</option>
                    <option value="aksesoris">{t.catalog.categories.aksesoris}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    {t.shopPage.newProdFabric}
                  </label>
                  <select
                    value={fabric}
                    onChange={(e) => setFabric(e.target.value as FabricType)}
                    className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-2.5 py-2 text-xs focus:outline-none focus:border-[#f97316]"
                  >
                    {fabricSpecs.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    {t.shopPage.newProdFit}
                  </label>
                  <select
                    value={fit}
                    onChange={(e) => setFit(e.target.value as FitType)}
                    className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-2.5 py-2 text-xs focus:outline-none focus:border-[#f97316]"
                  >
                    {ALL_FITS.map((ft) => (
                      <option key={ft} value={ft}>
                        {ft}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#525252] mb-1">
                    {t.shopPage.newProdPattern}
                  </label>
                  <select
                    value={pattern}
                    onChange={(e) => setPattern(e.target.value as ColorPattern)}
                    className="w-full rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-2.5 py-2 text-xs focus:outline-none focus:border-[#f97316]"
                  >
                    {ALL_PATTERNS.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                  {t.shopPage.newProdSizes}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleSize(sz)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                        sizes.includes(sz)
                          ? 'bg-[#0d0d0d] text-white border-[#0d0d0d]'
                          : 'bg-[#f8f8f8] text-[#525252] border-[#d4d4d4]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#525252] mb-1.5">
                  {t.shopPage.newProdImages}
                </label>
                <label className="block rounded-2xl border-2 border-dashed border-[#d4d4d4] hover:border-[#f97316] bg-[#f8f8f8] p-4 text-center cursor-pointer transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFilesSelected(e.target.files, 'new')}
                  />
                  <Plus className="w-5 h-5 mx-auto text-[#525252] mb-1" />
                  <p className="text-xs font-bold text-[#0d0d0d]">{t.shopPage.uploadMultipleTitle}</p>
                </label>
                {newProdUploads.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {newProdUploads.map((u, idx) => (
                      <div
                        key={u.id}
                        className="relative w-16 h-16 rounded-xl border border-[#d4d4d4] bg-white p-1"
                      >
                        <img src={u.url} alt={u.colorName} className="w-full h-full object-contain rounded-lg" />
                        <button
                          type="button"
                          onClick={() =>
                            setNewProdUploads((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="absolute -top-1.5 -right-1.5 bg-[#0d0d0d] text-white rounded-full p-0.5 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-wider border border-[#0d0d0d] hover:border-[#f97316] cursor-pointer"
              >
                {t.shopPage.createProductBtn}
              </button>

              {customProducts.length > 0 && (
                <div className="pt-4 border-t border-[#d4d4d4] space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                    {t.shopPage.customProductsList} ({customProducts.length})
                  </p>
                  {customProducts.map((cp) => (
                    <div
                      key={cp.id}
                      className="flex items-center justify-between rounded-xl bg-[#f8f8f8] border border-[#d4d4d4] px-3 py-2 text-xs"
                    >
                      <span>
                        <strong className="font-mono">{cp.styleId}</strong> — {cp.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(cp.id)}
                        className="text-[#ea580c] font-bold hover:underline cursor-pointer"
                      >
                        {t.shopPage.deleteBtn}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
