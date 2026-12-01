import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Search, Flame, Wheat, Drumstick, Droplets, Leaf, Droplet, Apple, Gem, ImagePlus, X, Loader2, Sparkles, Settings2, ChefHat, EyeOff, Eye, Pill, Camera, ChevronLeft, ChevronRight, AlertTriangle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { compressImage } from '@/lib/compressImage';
import { VendorLayout } from '@/components/vendor/VendorLayout';
import { AccessDenied } from '@/components/vendor/AccessDenied';
import { ComboManagement } from '@/components/vendor/ComboManagement';
import { AddonGroupManager } from '@/components/vendor/AddonGroupManager';
import { TakeawayPackManagement } from '@/components/vendor/TakeawayPackManagement';
import { AddonMealsList } from '@/components/vendor/AddonMealsList';
import { useAuth } from '@/hooks/useAuth';
import { useVendorPermissions } from '@/hooks/useVendorPermissions';
import { usePersistedOutletId } from '@/hooks/usePersistedOutletId';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import type { Tables, Database } from '@/integrations/supabase/types';
import { DrugSearchDialog } from '@/components/pharmacy/DrugSearchDialog';
import { isDivisibleUnit, SELLING_UNIT_OPTIONS } from '@/lib/sellingUnits';
import { ProductPortionsEditor, type PortionDraft } from '@/components/vendor/ProductPortionsEditor';
import {
  ProductOrderingRulesEditor,
  emptyOrderingRulesDraft,
  orderingRulesFromProduct,
  orderingRulesToProductData,
  type OrderingRulesDraft,
} from '@/components/vendor/ProductOrderingRulesEditor';
import { RecommendedAddonsManager } from '@/components/vendor/RecommendedAddonsManager';


type Product = Tables<'products'>;
type Vendor = Tables<'vendors'>;
type CalorieClass = Database['public']['Enums']['calorie_class'];

/** Regulated-sale classes the backend rules engine understands. */
type MedicineClassification = 'otc' | 'pharmacist_review' | 'prescription' | 'controlled' | 'restricted';

/** Outcome of a product photo upload — distinguishes "no photo chosen" from "upload failed". */
type UploadResult =
  | { ok: true; url: string | null; path: string | null }
  | { ok: false; error: string };

const getCategoryLabels = (category: string | undefined) => {
  switch (category) {
    case 'pharmacy':
      return {
        pageTitle: 'Inventory Management',
        itemSingular: 'medicine',
        itemPlural: 'medicines',
        addButton: 'Add Medicine',
        searchPlaceholder: 'Search medicines...',
        emptyState: 'No medicines yet',
        addFirstButton: 'Add Your First Medicine',
        dialogTitleAdd: 'Add New Medicine',
        dialogTitleEdit: 'Edit Medicine',
        nameLabel: 'Medicine Name',
        defaultEmoji: '💊',
      };
    case 'market':
      return {
        pageTitle: 'Store Inventory',
        itemSingular: 'item',
        itemPlural: 'items',
        addButton: 'Add Item',
        searchPlaceholder: 'Search items...',
        emptyState: 'No items yet',
        addFirstButton: 'Add Your First Item',
        dialogTitleAdd: 'Add New Item',
        dialogTitleEdit: 'Edit Item',
        nameLabel: 'Item Name',
        defaultEmoji: '🛒',
      };
    default: // restaurant
      return {
        pageTitle: 'Menu Management',
        itemSingular: 'meal',
        itemPlural: 'meals',
        addButton: 'Add Meal',
        searchPlaceholder: 'Search meals...',
        emptyState: 'No meals yet',
        addFirstButton: 'Add Your First Meal',
        dialogTitleAdd: 'Add New Meal',
        dialogTitleEdit: 'Edit Meal',
        nameLabel: 'Meal Name',
        defaultEmoji: '🍽️',
      };
  }
};

/** Map the selling unit onto the legacy `serving_unit` text so one picker drives both. */
const SERVING_UNIT_FROM_SELLING_UNIT: Record<string, string> = {
  plate: 'per plate',
  portion: 'per portion',
  piece: 'per piece',
  pack: 'per pack',
  bowl: 'per bowl',
};

/** Suggest food classes from the macro split (used after AI fills nutrients). */
const deriveCalorieClasses = (carbs: number, protein: number, fats: number, fiber: number): CalorieClass[] => {
  const kcal = carbs * 4 + protein * 4 + fats * 9 + fiber * 2;
  if (kcal <= 0) return [];
  const out: CalorieClass[] = [];
  if ((carbs * 4) / kcal >= 0.3) out.push('carbs');
  if ((protein * 4) / kcal >= 0.2) out.push('protein');
  if ((fats * 9) / kcal >= 0.3) out.push('fats');
  if (fiber >= 5) out.push('fiber');
  return out;
};

type StepId = 'basics' | 'calories' | 'sizes' | 'stock' | 'extras';

const getSteps = (category: string | undefined): { id: StepId; title: string }[] => {
  switch (category) {
    case 'pharmacy':
      return [
        { id: 'basics', title: 'Medicine' },
        { id: 'stock', title: 'Packs & stock' },
        { id: 'extras', title: 'Dosage & rules' },
      ];
    case 'market':
      return [
        { id: 'basics', title: 'Photo & details' },
        { id: 'calories', title: 'Nutrition' },
        { id: 'extras', title: 'Selling & rules' },
      ];
    default:
      return [
        { id: 'basics', title: 'Photo & details' },
        { id: 'calories', title: 'Calories' },
        { id: 'sizes', title: 'Unit & sizes' },
        { id: 'extras', title: 'Prices & rules' },
      ];
  }
};

export default function VendorMenu() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [comboRefreshKey, setComboRefreshKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedOutletId, setSelectedOutletId, ready: outletReady } = usePersistedOutletId();
  const [outletOverrides, setOutletOverrides] = useState<Record<string, boolean>>({});
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [cuisineCategories, setCuisineCategories] = useState<any[]>([]);

  const { hasPermission, loading: permLoading, permissions } = useVendorPermissions(vendor?.id || null);

  // Nutrient tag options
  type NutrientTag = 'water-rich' | 'vitamin-rich' | 'mineral-rich';
  type ServingUnit = 'per plate' | 'per portion' | 'per piece' | 'per pack' | 'per bowl';

  const servingUnitOptions: { value: ServingUnit; label: string }[] = [
    { value: 'per plate', label: 'Per Plate' },
    { value: 'per portion', label: 'Per Portion' },
    { value: 'per piece', label: 'Per Piece' },
    { value: 'per pack', label: 'Per Pack' },
    { value: 'per bowl', label: 'Per Bowl' },
  ];

  // Image upload state
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [estimatingCalories, setEstimatingCalories] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [processingImage, setProcessingImage] = useState(false);

  // Step-by-step form state
  const [stepIndex, setStepIndex] = useState(0);
  const [restoredDraft, setRestoredDraft] = useState(false);
  const [saving, setSaving] = useState(false);
  const initialSnapshotRef = useRef<string>('');
  const formBodyRef = useRef<HTMLDivElement>(null);

  // Add-on dialog state
  const [addonDialogProductId, setAddonDialogProductId] = useState<string | null>(null);

  // Pharmacy drug search dialog
  const [drugSearchOpen, setDrugSearchOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    discount_price: '',
    in_store_price: '',
    serving_unit: 'per plate' as ServingUnit,
    serving_size_grams: '',
    calories: '',
    protein_grams: '',
    carbs_grams: '',
    fats_grams: '',
    fiber_grams: '',
    is_available: true,
    calorie_classes: [] as CalorieClass[],
    nutrient_tags: [] as NutrientTag[],
    image_url: '' as string,
    cuisine_category_id: '' as string,
    // Pharmacy fields
    drug_database_id: '' as string,
    requires_prescription: false,
    medicine_classification: 'otc' as MedicineClassification,
    pharmacist_dosage_instructions: '',
    default_dosage_frequency: 'twice_daily',
    default_dosage_duration_days: '',
    default_quantity_per_dose: '1',
    target_age_group: 'all' as string,
    dosage_form: 'tablet' as string,
    allows_sachet: false,
    sachet_price: '',
    sachet_unit_label: 'sachet',
    pack_unit_label: 'pack',
    sachets_per_pack: '',
    // Stock tracking
    stock_quantity: '',
    low_stock_threshold: '5',
    // Portion sizes & fulfillment
    portion_unit: 'plate',
    allows_fractional_qty: false,
    base_portion_size: '1',
    fulfillment_type: 'instant' as 'instant' | 'preorder',
    preorder_lead_days: '',
  });

  const [portions, setPortions] = useState<PortionDraft[]>([]);
  const [removedPortionIds, setRemovedPortionIds] = useState<string[]>([]);
  // Shared ordering rules engine configuration (all channels read these).
  const [orderingRules, setOrderingRules] = useState<OrderingRulesDraft>(emptyOrderingRulesDraft());

  const handlePortionsChange = (next: PortionDraft[]) => {
    const removed = portions.filter(p => p.id && !next.some(n => n.id === p.id)).map(p => p.id!);
    if (removed.length) setRemovedPortionIds(prev => [...prev, ...removed]);
    setPortions(next);
  };

  const syncPortions = async (productId: string) => {
    if (removedPortionIds.length) {
      await supabase.from('product_portions').delete().in('id', removedPortionIds);
    }
    const valid = portions.filter(p => p.label.trim() && Number(p.price) > 0);
    for (const [index, p] of valid.entries()) {
      const row = {
        product_id: productId,
        label: p.label.trim(),
        portion_size: Number(p.portion_size) || 1,
        unit: formData.portion_unit,
        price: Number(p.price),
        calorie_multiplier: p.calorie_multiplier ? Number(p.calorie_multiplier) : null,
        is_available: p.is_available,
        sort_order: index,
      };
      if (p.id) {
        await supabase.from('product_portions').update(row).eq('id', p.id);
      } else {
        await supabase.from('product_portions').insert(row);
      }
    }
  };


  // Auto-calculate calories from macros (fiber ~2 kcal/g)
  const calculateCalories = (carbs: number, protein: number, fats: number, fiber: number) => {
    return Math.round((carbs * 4) + (protein * 4) + (fats * 9) + (fiber * 2));
  };

  const calculatedCalories = calculateCalories(
    parseFloat(formData.carbs_grams) || 0,
    parseFloat(formData.protein_grams) || 0,
    parseFloat(formData.fats_grams) || 0,
    parseFloat(formData.fiber_grams) || 0
  );

  // Food classes are labels only — ticking one never changes the nutrient grams
  // (it used to add fixed grams, which inflated calories after an AI estimate).
  const toggleCalorieClass = (cls: CalorieClass) => {
    setFormData(prev => ({
      ...prev,
      calorie_classes: prev.calorie_classes.includes(cls)
        ? prev.calorie_classes.filter(c => c !== cls)
        : [...prev.calorie_classes, cls],
    }));
  };

  /** The calories that will be saved: typed total, else the total worked out from nutrients. */
  const effectiveCalories = formData.calories
    ? parseInt(formData.calories, 10) || 0
    : calculatedCalories;

  const caloriesRequired = vendor?.category === 'restaurant';

  const runAiEstimate = async (source: 'photo' | 'name') => {
    if (!vendor) return;
    setEstimatingCalories(true);
    try {
      if (source === 'photo') {
        if (!imagePreview) return;
        const response = await fetch(imagePreview);
        const blob = await response.blob();
        const base64Image = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        const { data, error } = await supabase.functions.invoke('estimate-calories-from-image', {
          body: { imageUrl: base64Image },
        });
        if (error) throw error;
        if (!data?.success) throw new Error(data?.error || 'Failed to estimate');
        const validFoodClasses = (data.food_classes || []).filter(
          (c: string) => ['carbs', 'protein', 'fats', 'fiber'].includes(c),
        ) as CalorieClass[];
        const validNutrientTags = (data.nutrient_tags || []).filter(
          (t: string) => ['water-rich', 'vitamin-rich', 'mineral-rich'].includes(t),
        ) as NutrientTag[];
        setFormData(prev => ({
          ...prev,
          calories: data.calories?.toString() || prev.calories,
          protein_grams: data.protein_grams?.toString() || prev.protein_grams,
          carbs_grams: data.carbs_grams?.toString() || prev.carbs_grams,
          fats_grams: data.fats_grams?.toString() || prev.fats_grams,
          fiber_grams: data.fiber_grams?.toString() || prev.fiber_grams,
          calorie_classes: validFoodClasses.length > 0 ? validFoodClasses : prev.calorie_classes,
          nutrient_tags: validNutrientTags.length > 0 ? validNutrientTags : prev.nutrient_tags,
        }));
      } else {
        const { data, error } = await supabase.functions.invoke('estimate-nutrition', {
          body: {
            name: formData.name,
            description: formData.description,
            serving_unit: SERVING_UNIT_FROM_SELLING_UNIT[formData.portion_unit] || formData.serving_unit,
            category: vendor.category,
          },
        });
        if (error) throw error;
        const n = data?.nutrition;
        if (!n) throw new Error(data?.error || 'Failed to estimate');
        setFormData(prev => {
          const derived = deriveCalorieClasses(
            Number(n.carbs_grams) || 0, Number(n.protein_grams) || 0,
            Number(n.fats_grams) || 0, Number(n.fiber_grams) || 0,
          );
          return {
            ...prev,
            calories: n.calories?.toString() ?? prev.calories,
            protein_grams: n.protein_grams?.toString() ?? prev.protein_grams,
            carbs_grams: n.carbs_grams?.toString() ?? prev.carbs_grams,
            fats_grams: n.fats_grams?.toString() ?? prev.fats_grams,
            fiber_grams: n.fiber_grams?.toString() ?? prev.fiber_grams,
            serving_size_grams: n.serving_size_grams?.toString() || prev.serving_size_grams,
            calorie_classes: prev.calorie_classes.length > 0 ? prev.calorie_classes : derived,
          };
        });
      }
      toast({
        title: 'Calories filled in by AI',
        description: 'Please check the numbers and adjust anything that looks wrong for your portion.',
      });
    } catch (err: any) {
      toast({ title: 'Estimation failed', description: err.message, variant: 'destructive' });
    } finally {
      setEstimatingCalories(false);
    }
  };

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/vendor/auth');
      return;
    }
    if (user) {
      fetchData();
    }
  }, [user, authLoading, navigate]);

  const fetchData = async () => {
    try {
      // Fetch cuisine categories in parallel
      const cuisinePromise = supabase
        .from('cuisine_categories')
        .select('*')
        .order('sort_order', { ascending: true });

      // Check if owner
      const { data: vendorRows } = await supabase
        .from('vendors')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(1);

      let vendorData = vendorRows?.[0] || null;

      // If not owner, check if staff
      if (!vendorData && user) {
        const { data: staffRecord } = await supabase
          .from('vendor_staff')
          .select('vendor_id')
          .eq('user_id', user.id)
          .eq('is_active', true)
          .maybeSingle();

        if (staffRecord) {
          const { data: staffVendor } = await supabase
            .from('vendors')
            .select('*')
            .eq('id', staffRecord.vendor_id)
            .single();
          vendorData = staffVendor;
        }
      }

      setVendor(vendorData);

      const { data: cuisineCats } = await cuisinePromise;
      setCuisineCategories(cuisineCats || []);

      if (vendorData) {
        const { data: productsData } = await supabase
          .from('products')
          .select('*, cuisine_category:cuisine_categories!cuisine_category_id(id, name, icon, parent_id)')
          .eq('vendor_id', vendorData.id)
          .order('name');

        setProducts(productsData || []);
      }

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch per-outlet availability overrides
  const fetchOutletOverrides = async () => {
    if (!selectedOutletId) {
      setOutletOverrides({});
      return;
    }
    const { data } = await supabase
      .from('outlet_product_overrides')
      .select('product_id, is_available')
      .eq('outlet_id', selectedOutletId);
    
    const map: Record<string, boolean> = {};
    (data || []).forEach(row => { map[row.product_id] = row.is_available; });
    setOutletOverrides(map);
  };

  useEffect(() => {
    fetchOutletOverrides();
  }, [selectedOutletId]);

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const picked = input.files?.[0];
    input.value = ''; // allow picking the same photo again
    if (!picked) return;

    if (!picked.type.startsWith('image/')) {
      toast({ title: 'Invalid file type', description: 'Please choose a photo.', variant: 'destructive' });
      return;
    }
    // Phone photos are large — accept them and shrink before upload.
    if (picked.size > 25 * 1024 * 1024) {
      toast({ title: 'Photo too large', description: 'Please choose a photo under 25MB.', variant: 'destructive' });
      return;
    }

    setProcessingImage(true);
    try {
      const { file } = await compressImage(picked);
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "Couldn't shrink this photo",
          description: 'Please try a JPG or PNG photo, or take a new one with the camera button.',
          variant: 'destructive',
        });
        return;
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    } finally {
      setProcessingImage(false);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setFormData(prev => ({ ...prev, image_url: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (cameraInputRef.current) {
      cameraInputRef.current.value = '';
    }
  };

  // Result tells the caller whether an upload was ATTEMPTED and FAILED, so a
  // failed photo is never silently saved as "no image" with a success toast.
  const uploadImage = async (): Promise<UploadResult> => {
    if (!imageFile || !vendor) return { ok: true, url: formData.image_url || null, path: null };

    setUploadingImage(true);
    try {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `product-${Date.now()}.${fileExt}`;
      const filePath = `${vendor.user_id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('vendor-assets')
        .upload(filePath, imageFile);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('vendor-assets')
        .getPublicUrl(filePath);

      return { ok: true, url: publicUrl, path: filePath };
    } catch (error: any) {
      return { ok: false, error: error?.message || 'Upload failed' };
    } finally {
      setUploadingImage(false);
    }
  };

  /** Returns the first problem (and which step it is on), or null if the item can be saved. */
  const validateForm = (): { step: StepId; title: string; description: string } | null => {
    if (!vendor) return null;
    if (!formData.name.trim()) {
      return { step: 'basics', title: `${labels.nameLabel} required`, description: `Please enter the ${labels.itemSingular} name.` };
    }
    const price = parseFloat(formData.price);
    if (formData.price === '' || !Number.isFinite(price) || price < 0) {
      return { step: 'basics', title: 'Price required', description: 'Please enter the selling price in ₦.' };
    }
    if (vendor.category === 'restaurant' && cuisineCategories.length > 0 && !formData.cuisine_category_id) {
      return {
        step: 'basics',
        title: 'Cuisine category required',
        description: 'Please select the cuisine/food category this item belongs to so customers can discover it.',
      };
    }
    if (caloriesRequired && !(effectiveCalories > 0)) {
      return {
        step: 'calories',
        title: 'Calories required',
        description: 'FastCalories customers track every meal. Tap "Fill with AI" or enter the calories before saving.',
      };
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendor || saving) return;

    // Pressing "Go"/Enter on a phone keyboard moves to the next step instead of saving early.
    if (!editingProduct && stepIndex < steps.length - 1) {
      goToStep(stepIndex + 1);
      return;
    }

    const problem = validateForm();
    if (problem) {
      const idx = steps.findIndex(st => st.id === problem.step);
      if (idx >= 0) goToStep(idx);
      toast({ title: problem.title, description: problem.description, variant: 'destructive' });
      return;
    }
    setSaving(true);
    try {
      await saveProduct();
    } finally {
      setSaving(false);
    }
  };

  const saveProduct = async () => {
    if (!vendor) return;

    // Upload the photo first. If it fails, stop and let the vendor decide —
    // never save the item silently without the photo they chose.
    const upload: UploadResult = await uploadImage();
    if (upload.ok === false) {
      const proceed = window.confirm(
        `We couldn't upload the photo (${upload.error}).\n\n` +
        `Press OK to save this item WITHOUT a photo, or Cancel to go back and try the photo again.`,
      );
      if (!proceed) {
        toast({
          title: 'Photo not uploaded',
          description: 'Nothing was saved. Please try the photo again.',
          variant: 'destructive',
        });
        return;
      }
    }
    const imageUrl = upload.ok ? upload.url : (formData.image_url || null);
    const uploadedPath = upload.ok ? upload.path : null;

    try {



      // Use auto-calculated calories if no manual override, or if manual is empty
      const finalCalories = effectiveCalories > 0 ? effectiveCalories : null;

      // Pre-order notice is set once (in minutes, read by the ordering engine);
      // the customer screens still read whole days, so keep that column in sync.
      const leadMinutes = parseInt(orderingRules.preorder_lead_minutes, 10);
      const preorderLeadDays =
        orderingRules.order_mode === 'instant'
          ? null
          : leadMinutes > 0
            ? Math.max(1, Math.ceil(leadMinutes / 1440))
            : (formData.preorder_lead_days ? parseInt(formData.preorder_lead_days, 10) : null);

      const discountPrice = formData.discount_price ? parseFloat(formData.discount_price) : null;
      const inStorePrice = formData.in_store_price ? parseFloat(formData.in_store_price) : null;

      const productData: any = {
        vendor_id: vendor.id,
        name: formData.name,
        description: formData.description || null,
        price: parseFloat(formData.price),
        discount_price: discountPrice && discountPrice < parseFloat(formData.price) ? discountPrice : null,
        in_store_price: inStorePrice && inStorePrice > 0 ? inStorePrice : null,
        serving_unit: vendor.category === 'restaurant'
          ? (SERVING_UNIT_FROM_SELLING_UNIT[formData.portion_unit] || formData.serving_unit)
          : null,
        serving_size_grams: formData.serving_size_grams ? parseFloat(formData.serving_size_grams) : null,
        calories: finalCalories,
        protein_grams: formData.protein_grams ? parseFloat(formData.protein_grams) : null,
        carbs_grams: formData.carbs_grams ? parseFloat(formData.carbs_grams) : null,
        fats_grams: formData.fats_grams ? parseFloat(formData.fats_grams) : null,
        fiber_grams: formData.fiber_grams ? parseFloat(formData.fiber_grams) : null,
        nutrition_source: formData.calories || formData.carbs_grams || formData.protein_grams || formData.fats_grams ? 'vendor' : null,
        is_available: formData.is_available,
        calorie_classes: formData.calorie_classes.length > 0 ? formData.calorie_classes : null,
        nutrient_tags: formData.nutrient_tags.length > 0 ? formData.nutrient_tags : null,
        image_url: imageUrl,
        cuisine_category_id: formData.cuisine_category_id || null,
        portion_unit: formData.portion_unit || 'plate',
        allows_fractional_qty: formData.allows_fractional_qty,
        base_portion_size: formData.base_portion_size ? parseFloat(formData.base_portion_size) : 1,
        preorder_lead_days: preorderLeadDays,
        // Shared ordering rules (sale unit, quantity, pre-order windows).
        ...orderingRulesToProductData(orderingRules, vendor.category === 'pharmacy'),
      };


      // Add pharmacy-specific fields
      if (vendor.category === 'pharmacy') {
        productData.drug_database_id = formData.drug_database_id || null;
        productData.requires_prescription =
          formData.medicine_classification === 'prescription' || formData.medicine_classification === 'controlled';
        productData.medicine_classification = formData.medicine_classification;
        productData.pharmacist_dosage_instructions = formData.pharmacist_dosage_instructions || null;
        productData.default_dosage_frequency = formData.default_dosage_frequency || null;
        productData.default_dosage_duration_days = formData.default_dosage_duration_days ? parseInt(formData.default_dosage_duration_days) : null;
        productData.default_quantity_per_dose = parseInt(formData.default_quantity_per_dose) || 1;
        productData.target_age_group = formData.target_age_group || 'all';
        productData.dosage_form = formData.dosage_form || null;
        // Sachet pricing only applies to tablet/capsule forms
        const sachetEligible = formData.dosage_form === 'tablet' || formData.dosage_form === 'capsule';
        productData.allows_sachet = sachetEligible && formData.allows_sachet;
        productData.sachet_price = (sachetEligible && formData.allows_sachet && formData.sachet_price)
          ? parseFloat(formData.sachet_price)
          : null;
        productData.sachet_unit_label = formData.sachet_unit_label || 'sachet';
        productData.pack_unit_label = formData.pack_unit_label || 'pack';
        productData.sachets_per_pack = (sachetEligible && formData.allows_sachet && formData.sachets_per_pack)
          ? parseInt(formData.sachets_per_pack, 10)
          : null;
        // Stock tracking for pharmacy
        productData.track_stock = true;
        productData.stock_quantity = formData.stock_quantity !== '' ? parseInt(formData.stock_quantity, 10) : 0;
        productData.low_stock_threshold = formData.low_stock_threshold !== '' ? parseInt(formData.low_stock_threshold, 10) : 5;
      }

      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id);

        if (error) throw error;
        await syncPortions(editingProduct.id);
        toast({ title: 'Product updated successfully' });
      } else {
        const { data: inserted, error } = await supabase
          .from('products')
          .insert(productData)
          .select('id')
          .single();

        if (error) throw error;
        if (inserted?.id) await syncPortions(inserted.id);
        toast({ title: 'Product added successfully' });
      }


      if (!editingProduct) clearDraft();
      setDialogOpen(false);
      resetForm();
      fetchData();
    } catch (error: any) {
      // The photo went up but the item didn't save — remove the orphan file.
      if (uploadedPath) {
        try { await supabase.storage.from('vendor-assets').remove([uploadedPath]); } catch { /* best effort */ }
      }
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleEdit = async (product: Product) => {
    setEditingProduct(product);
    setRemovedPortionIds([]);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      discount_price: (product as any).discount_price?.toString() || '',
      in_store_price: (product as any).in_store_price?.toString() || '',
      serving_unit: (product.serving_unit as ServingUnit) || 'per plate',
      serving_size_grams: (product as any).serving_size_grams?.toString() || '',
      calories: product.calories?.toString() || '',
      protein_grams: product.protein_grams?.toString() || '',
      carbs_grams: product.carbs_grams?.toString() || '',
      fats_grams: product.fats_grams?.toString() || '',
      fiber_grams: product.fiber_grams?.toString() || '',
      is_available: product.is_available ?? true,
      calorie_classes: (product.calorie_classes as CalorieClass[]) || [],
      nutrient_tags: (product.nutrient_tags as NutrientTag[]) || [],
      image_url: product.image_url || '',
      cuisine_category_id: (product as any).cuisine_category_id || '',
      drug_database_id: (product as any).drug_database_id || '',
      requires_prescription: (product as any).requires_prescription || false,
      medicine_classification: ((product as any).medicine_classification as any) || ((product as any).requires_prescription ? 'prescription' : 'otc'),
      pharmacist_dosage_instructions: (product as any).pharmacist_dosage_instructions || '',
      default_dosage_frequency: (product as any).default_dosage_frequency || 'twice_daily',
      default_dosage_duration_days: (product as any).default_dosage_duration_days?.toString() || '',
      default_quantity_per_dose: (product as any).default_quantity_per_dose?.toString() || '1',
      target_age_group: (product as any).target_age_group || 'all',
      dosage_form: (product as any).dosage_form || 'tablet',
      allows_sachet: (product as any).allows_sachet || false,
      sachet_price: (product as any).sachet_price?.toString() || '',
      sachet_unit_label: (product as any).sachet_unit_label || 'sachet',
      pack_unit_label: (product as any).pack_unit_label || 'pack',
      sachets_per_pack: (product as any).sachets_per_pack?.toString() || '',
      stock_quantity: (product as any).stock_quantity?.toString() ?? '',
      low_stock_threshold: (product as any).low_stock_threshold?.toString() ?? '5',
      portion_unit: (product as any).portion_unit || 'plate',
      allows_fractional_qty:
        (product as any).allows_fractional_qty ?? isDivisibleUnit((product as any).portion_unit),
      base_portion_size: (product as any).base_portion_size?.toString() || '1',
      fulfillment_type: ((product as any).fulfillment_type as 'instant' | 'preorder') || 'instant',
      preorder_lead_days: (product as any).preorder_lead_days?.toString() || '',
    });
    const rules = orderingRulesFromProduct(product as any);
    // Older items only stored pre-order notice in days — show it in the single lead-time control.
    if (rules.order_mode !== 'instant' && !rules.preorder_lead_minutes && (product as any).preorder_lead_days) {
      rules.preorder_lead_minutes = String(Number((product as any).preorder_lead_days) * 1440);
    }
    setOrderingRules(rules);
    // Load existing portion/size options
    const { data: portionRows } = await supabase
      .from('product_portions')
      .select('*')
      .eq('product_id', product.id)
      .order('sort_order');
    setPortions(
      (portionRows || []).map((p: any) => ({
        id: p.id,
        label: p.label,
        portion_size: p.portion_size?.toString() || '1',
        price: p.price?.toString() || '',
        calorie_multiplier: p.calorie_multiplier?.toString() || '',
        is_available: p.is_available ?? true,
      }))
    );
    // Set image preview from existing URL
    if (product.image_url) {
      setImagePreview(product.image_url);
    }
    setStepIndex(0);
    setRestoredDraft(false);
    setDialogOpen(true);
  };


  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId);

      if (error) throw error;
      toast({ title: 'Product deleted' });
      fetchData();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  // Get effective availability for a product in the current outlet
  const getEffectiveAvailability = (product: Product): boolean => {
    if (selectedOutletId && product.id in outletOverrides) {
      return outletOverrides[product.id];
    }
    return product.is_available ?? true;
  };

  const toggleHidden = async (product: Product) => {
    try {
      const currentlyHidden = (product as any).is_hidden ?? false;
      // .select() so a permission-blocked update (0 rows, no error) fails loudly
      // instead of showing a false success.
      const { data: updated, error } = await supabase
        .from('products')
        .update({ is_hidden: !currentlyHidden } as any)
        .eq('id', product.id)
        .select('id');

      if (error) throw error;
      if (!updated || updated.length === 0) {
        throw new Error("You don't have permission to change this item. Ask the store owner for access.");
      }


      setProducts(prev => prev.map(p => p.id === product.id ? { ...p, is_hidden: !currentlyHidden } as any : p));
      toast({
        title: currentlyHidden ? 'Meal visible to customers' : 'Meal hidden from customers',
        description: currentlyHidden
          ? `${product.name} is now visible on your menu`
          : `${product.name} will no longer appear to customers`,
      });
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const toggleAvailability = async (product: Product) => {
    try {
      const currentAvailability = getEffectiveAvailability(product);
      const newAvailability = !currentAvailability;

      if (selectedOutletId) {
        // A branch is selected -> the branch override is the source of truth.
        const { data: saved, error } = await supabase
          .from('outlet_product_overrides')
          .upsert(
            {
              outlet_id: selectedOutletId,
              product_id: product.id,
              is_available: newAvailability,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'outlet_id,product_id' }
          )
          .select('product_id');

        if (error) throw error;
        // RLS denials return zero rows without an error — never show success.
        if (!saved || saved.length === 0) {
          throw new Error("You don't have permission to change availability for this branch. Ask the store owner for access.");
        }

        // Update local state immediately
        setOutletOverrides(prev => ({ ...prev, [product.id]: newAvailability }));
      } else {
        // No branch selected -> global availability.
        const { data: saved, error } = await supabase
          .from('products')
          .update({ is_available: newAvailability })
          .eq('id', product.id)
          .select('id');

        if (error) throw error;
        if (!saved || saved.length === 0) {
          throw new Error("You don't have permission to change this item's availability. Ask the store owner for access.");
        }
        fetchData();
      }

      // Handle combo availability cascade only for global availability mode
      if (!selectedOutletId) {
        const { data: comboItems } = await supabase
          .from('combo_items')
          .select('combo_id')
          .eq('product_id', product.id);

        if (comboItems && comboItems.length > 0) {
          const comboIds = [...new Set(comboItems.map(ci => ci.combo_id))];

          if (!newAvailability) {
            await supabase
              .from('combos')
              .update({ is_available: false })
              .in('id', comboIds);
          } else {
            for (const comboId of comboIds) {
              const { data: allItems } = await supabase
                .from('combo_items')
                .select('product_id, takeaway_pack_id')
                .eq('combo_id', comboId);

              if (!allItems) continue;

              const productIds = allItems.filter(i => i.product_id).map(i => i.product_id!);
              const packIds = allItems.filter(i => i.takeaway_pack_id).map(i => i.takeaway_pack_id!);

              let allAvailable = true;

              if (productIds.length > 0) {
                // Check outlet overrides for each product
                for (const pid of productIds) {
                  if (selectedOutletId && pid in outletOverrides) {
                    if (!outletOverrides[pid] && pid !== product.id) { allAvailable = false; break; }
                    if (pid === product.id && !newAvailability) { allAvailable = false; break; }
                  } else {
                    const { data: prods } = await supabase
                      .from('products')
                      .select('id, is_available')
                      .eq('id', pid);
                    if (prods?.some(p => p.is_available === false)) { allAvailable = false; break; }
                  }
                }
              }

              if (allAvailable && packIds.length > 0) {
                const { data: packs } = await supabase
                  .from('takeaway_packs')
                  .select('id, is_active')
                  .in('id', packIds);
                if (packs?.some(p => p.is_active === false)) allAvailable = false;
              }

              if (allAvailable) {
                await supabase
                  .from('combos')
                  .update({ is_available: true })
                  .eq('id', comboId);
              }
            }
          }
        }
      }

      setComboRefreshKey(k => k + 1);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const resetForm = () => {
    setEditingProduct(null);
    setStepIndex(0);
    setRestoredDraft(false);
    initialSnapshotRef.current = '';
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setFormData({
      name: '',
      description: '',
      price: '',
      discount_price: '',
      in_store_price: '',
      serving_unit: 'per plate',
      serving_size_grams: '',
      calories: '',
      protein_grams: '',
      carbs_grams: '',
      fats_grams: '',
      fiber_grams: '',
      is_available: true,
      calorie_classes: [],
      nutrient_tags: [],
      image_url: '',
      cuisine_category_id: '',
      drug_database_id: '',
      requires_prescription: false,
      medicine_classification: 'otc',
      pharmacist_dosage_instructions: '',
      default_dosage_frequency: 'twice_daily',
      default_dosage_duration_days: '',
      default_quantity_per_dose: '1',
      target_age_group: 'all',
      dosage_form: 'tablet',
      allows_sachet: false,
      sachet_price: '',
      sachet_unit_label: 'sachet',
      pack_unit_label: 'pack',
      sachets_per_pack: '',
      stock_quantity: '',
      low_stock_threshold: '5',
      portion_unit: 'plate',
      allows_fractional_qty: false,
      base_portion_size: '1',
      fulfillment_type: 'instant',
      preorder_lead_days: '',
    });
    setPortions([]);
    setRemovedPortionIds([]);
    setOrderingRules(emptyOrderingRulesDraft());
  };


  const toggleNutrientTag = (tag: NutrientTag) => {
    setFormData(prev => ({
      ...prev,
      nutrient_tags: prev.nutrient_tags.includes(tag)
        ? prev.nutrient_tags.filter(t => t !== tag)
        : [...prev.nutrient_tags, tag]
    }));
  };

  // Separate regular products from addon products
  const regularProducts = products.filter(p => (p as any).meal_type !== 'addon');
  const addonProducts = products.filter(p => (p as any).meal_type === 'addon');

  const filteredProducts = regularProducts.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const labels = getCategoryLabels(vendor?.category);
  const steps = getSteps(vendor?.category);
  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];
  const isLastStep = stepIndex >= steps.length - 1;

  const goToStep = (index: number) => {
    setStepIndex(Math.max(0, Math.min(index, steps.length - 1)));
    formBodyRef.current?.scrollTo({ top: 0 });
  };

  // ---- Drafts: a half-filled new item survives a closed dialog or lost signal ----
  const draftKey = vendor ? `fc_menu_draft_${vendor.id}` : null;
  const formSnapshot = JSON.stringify({ formData, portions, orderingRules });

  const clearDraft = () => {
    if (!draftKey) return;
    try { localStorage.removeItem(draftKey); } catch { /* storage unavailable */ }
  };

  useEffect(() => {
    if (!dialogOpen || editingProduct || !draftKey) return;
    if (!formData.name.trim() && !formData.price) return; // nothing worth keeping yet
    const t = setTimeout(() => {
      try { localStorage.setItem(draftKey, formSnapshot); } catch { /* storage full/unavailable */ }
    }, 600);
    return () => clearTimeout(t);
  }, [dialogOpen, editingProduct, draftKey, formSnapshot]);

  // Remember what the form looked like when it opened, to warn before losing edits.
  useEffect(() => {
    if (dialogOpen && !initialSnapshotRef.current) {
      const t = setTimeout(() => { initialSnapshotRef.current = formSnapshot; }, 0);
      return () => clearTimeout(t);
    }
  }, [dialogOpen, formSnapshot]);

  const openAddDialog = () => {
    resetForm();
    if (draftKey) {
      try {
        const raw = localStorage.getItem(draftKey);
        if (raw) {
          const draft = JSON.parse(raw);
          if (draft?.formData) setFormData(prev => ({ ...prev, ...draft.formData, image_url: '' }));
          if (Array.isArray(draft?.portions)) setPortions(draft.portions.map((pt: PortionDraft) => ({ ...pt, id: undefined })));
          if (draft?.orderingRules) setOrderingRules({ ...emptyOrderingRulesDraft(), ...draft.orderingRules });
          setRestoredDraft(true);
        }
      } catch { /* corrupt draft — ignore */ }
    }
    setDialogOpen(true);
  };

  const startFresh = () => {
    clearDraft();
    resetForm();
    initialSnapshotRef.current = '';
  };

  const closeDialog = () => {
    const dirty = initialSnapshotRef.current !== '' && initialSnapshotRef.current !== formSnapshot;
    if (editingProduct && dirty && !window.confirm('Discard your changes to this item?')) return;
    if (!editingProduct && dirty && (formData.name.trim() || formData.price)) {
      toast({ title: 'Saved as draft', description: `Tap "${labels.addButton}" to continue where you stopped.` });
    }
    setDialogOpen(false);
    resetForm();
  };

  const needsCaloriesCount = vendor?.category === 'restaurant'
    ? regularProducts.filter(p => !(Number(p.calories) > 0)).length
    : 0;

  if (authLoading || loading || permLoading || !outletReady) {
    return (
      <VendorLayout onOutletChange={setSelectedOutletId}>
        <div className="p-6 space-y-6">
          <Skeleton className="h-8 w-48" />
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        </div>
      </VendorLayout>
    );
  }

  if (!hasPermission('manage_menu')) {
    return (
      <VendorLayout vendorName={vendor?.name} permissions={permissions} onOutletChange={setSelectedOutletId}>
        <AccessDenied message="You don't have permission to manage the menu." />
      </VendorLayout>
    );
  }

  return (
    <VendorLayout vendorName={vendor?.name} permissions={permissions} onOutletChange={setSelectedOutletId}>
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{labels.pageTitle}</h1>
              <p className="text-muted-foreground">{products.length} {labels.itemPlural}</p>
            </div>
            <Button className="h-11 gap-2" onClick={() => {
              if (vendor?.category === 'pharmacy') {
                setDrugSearchOpen(true);
              } else {
                openAddDialog();
              }
            }}>
              <Plus className="w-4 h-4" />
              {labels.addButton}
            </Button>
          </div>

          {/* Product Add/Edit — full screen on phones, one short step at a time.
              Only mount when open to avoid Radix compose-refs infinite loop */}
          {dialogOpen && (
            <Dialog open onOpenChange={(open) => { if (!open) closeDialog(); }}>
              <DialogContent
                onInteractOutside={(e) => e.preventDefault()}
                className="flex h-[100dvh] max-h-[100dvh] w-full max-w-none flex-col gap-0 rounded-none p-0 sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-lg [&_input:not([type=file])]:h-11 [&_input]:text-base sm:[&_input]:text-sm [&_textarea]:text-base sm:[&_textarea]:text-sm [&_button[role=combobox]]:h-11"
              >
                <DialogHeader className="space-y-2 border-b px-4 pb-3 pt-4 pr-12 text-left">
                  <DialogTitle className="text-base">
                    {editingProduct ? labels.dialogTitleEdit : labels.dialogTitleAdd}
                  </DialogTitle>
                  {/* Step tabs — tap any step to jump to it */}
                  <div className="flex gap-1.5">
                    {steps.map((st, i) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => goToStep(i)}
                        className="flex-1 text-left"
                        aria-current={i === stepIndex ? 'step' : undefined}
                      >
                        <span className={`block h-1.5 rounded-full ${i <= stepIndex ? 'bg-primary' : 'bg-muted'}`} />
                        <span className={`mt-1 block truncate text-[11px] ${i === stepIndex ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                          {i + 1}. {st.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                  <div ref={formBodyRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
                  {restoredDraft && !editingProduct && stepIndex === 0 && (
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm">
                      <span>We kept your unsaved {labels.itemSingular}. Photos need to be added again.</span>
                      <Button type="button" variant="ghost" size="sm" onClick={startFresh}>Start fresh</Button>
                    </div>
                  )}

                  {/* ================= STEP: BASICS ================= */}
                  {currentStep.id === 'basics' && (
                    <>
                  {vendor?.category === 'pharmacy' && (
                    <div className="space-y-2">
                      {formData.drug_database_id && (
                        <p className="text-xs text-calorie-low">✅ Linked to central drug database</p>
                      )}
                      <Button type="button" variant="outline" className="h-11 w-full gap-2" onClick={() => setDrugSearchOpen(true)}>
                        <Search className="w-4 h-4" />
                        {formData.drug_database_id ? 'Change Drug from Database' : 'Find Drug in Database'}
                      </Button>
                    </div>
                  )}

                  {/* Photo — camera or gallery; big phone photos are shrunk automatically */}
                  <div className="space-y-2">
                    <Label>Photo</Label>
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
                    <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleImageSelect} className="hidden" />
                    {imagePreview ? (
                      <div className="relative h-44 w-full overflow-hidden rounded-lg bg-secondary">
                        <img src={imagePreview} alt="Product preview" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={removeImage}
                          aria-label="Remove photo"
                          className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          disabled={processingImage}
                          onClick={() => cameraInputRef.current?.click()}
                          className="flex h-28 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5"
                        >
                          {processingImage ? <Loader2 className="w-7 h-7 animate-spin text-muted-foreground" /> : <Camera className="w-7 h-7 text-muted-foreground" />}
                          <span className="text-sm text-muted-foreground">Take photo</span>
                        </button>
                        <button
                          type="button"
                          disabled={processingImage}
                          onClick={() => fileInputRef.current?.click()}
                          className="flex h-28 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5"
                        >
                          <ImagePlus className="w-7 h-7 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">From gallery</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">{labels.nameLabel} *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      enterKeyHint="next"
                      autoComplete="off"
                    />
                  </div>

                  {/* Cuisine Category */}
                  {vendor?.category === 'restaurant' && cuisineCategories.length > 0 && (
                    <div className="space-y-2">
                      <Label className="flex items-center gap-1.5">
                        <ChefHat className="w-4 h-4" /> Cuisine Category <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={formData.cuisine_category_id || ''}
                        onValueChange={(val) => setFormData({ ...formData, cuisine_category_id: val })}
                      >
                        <SelectTrigger className={!formData.cuisine_category_id ? 'border-destructive/60' : ''}>
                          <SelectValue placeholder="Select cuisine category" />
                        </SelectTrigger>
                        <SelectContent className="max-h-[60vh]">
                          {cuisineCategories.filter(c => !c.parent_id).map(parent => {
                            const subs = cuisineCategories.filter(c => c.parent_id === parent.id);
                            if (subs.length === 0) {
                              return <SelectItem key={parent.id} value={parent.id} className="py-2.5">{parent.icon} {parent.name}</SelectItem>;
                            }
                            return (
                              <SelectGroup key={parent.id}>
                                <SelectLabel className="text-xs font-semibold">{parent.icon} {parent.name}</SelectLabel>
                                {subs.map(sub => (
                                  <SelectItem key={sub.id} value={sub.id} className="py-2.5">{sub.icon} {sub.name}</SelectItem>
                                ))}
                              </SelectGroup>
                            );
                          })}
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">Helps customers find this dish when browsing by food type.</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₦) *</Label>
                    <Input
                      id="price"
                      type="number"
                      inputMode="decimal"
                      enterKeyHint="next"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      min="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description <span className="font-normal text-muted-foreground">(optional)</span></Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={2}
                      placeholder={vendor?.category === 'restaurant' ? 'e.g. Smoky party jollof with 2 pieces of chicken' : undefined}
                    />
                  </div>

                  {vendor?.category === 'pharmacy' && (
                    <>
                      <div className="space-y-1">
                        <Label className="text-sm">Medicine Classification</Label>
                        <Select
                          value={formData.medicine_classification}
                          onValueChange={(v: MedicineClassification) =>
                            setFormData({
                              ...formData,
                              medicine_classification: v,
                              requires_prescription: v === 'prescription' || v === 'controlled',
                            })
                          }
                        >
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="otc" className="py-2.5">🟢 OTC — no prescription needed</SelectItem>
                            <SelectItem value="pharmacist_review" className="py-2.5">🔵 Pharmacist review</SelectItem>
                            <SelectItem value="prescription" className="py-2.5">🟡 Prescription required</SelectItem>
                            <SelectItem value="controlled" className="py-2.5">🔴 Controlled drug</SelectItem>
                            <SelectItem value="restricted" className="py-2.5">⛔ Restricted — not on WhatsApp</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-[12px] text-muted-foreground">
                          {formData.medicine_classification === 'otc'
                            ? 'Customers can buy this immediately.'
                            : formData.medicine_classification === 'pharmacist_review'
                              ? 'Order goes through pharmacist review; no prescription upload required.'
                              : formData.medicine_classification === 'prescription'
                                ? 'Customers must upload a prescription; pharmacist must approve before checkout.'
                                : formData.medicine_classification === 'controlled'
                                  ? 'Prescription + pharmacist approval + enhanced audit trail required.'
                                  : 'Blocked from WhatsApp and self-service ordering; in-store/assisted only.'}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <Label className="text-sm">Age Group</Label>
                          <Select value={formData.target_age_group} onValueChange={v => setFormData({ ...formData, target_age_group: v })}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Ages</SelectItem>
                              <SelectItem value="adult">Adult Only</SelectItem>
                              <SelectItem value="children">Children Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-sm">Drug Form</Label>
                          <Select
                            value={formData.dosage_form}
                            onValueChange={v => setFormData({
                              ...formData,
                              dosage_form: v,
                              // Sachet only valid for tablet/capsule
                              allows_sachet: (v === 'tablet' || v === 'capsule') ? formData.allows_sachet : false,
                            })}
                          >
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="tablet">Tablet</SelectItem>
                              <SelectItem value="capsule">Capsule</SelectItem>
                              <SelectItem value="syrup">Syrup</SelectItem>
                              <SelectItem value="drops">Drops</SelectItem>
                              <SelectItem value="cream">Cream / Ointment</SelectItem>
                              <SelectItem value="injection">Injection</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </>
                  )}
                    </>
                  )}

                  {/* ================= STEP: CALORIES / NUTRITION ================= */}
                  {currentStep.id === 'calories' && (
                    <>
                  {/* One AI button: uses the photo when there is one, otherwise the name */}
                  <div className="space-y-2 rounded-xl border border-primary/30 bg-primary/5 p-3">
                    <p className="text-sm font-medium">
                      {caloriesRequired ? 'Calories are required for every meal.' : 'Nutrition is optional for store items.'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Let AI fill it in from your {imagePreview ? 'photo' : 'meal name'}, then check the numbers.
                    </p>
                    <Button
                      type="button"
                      className="h-11 w-full gap-2"
                      disabled={estimatingCalories || (!imagePreview && !formData.name.trim())}
                      onClick={() => runAiEstimate(imagePreview ? 'photo' : 'name')}
                    >
                      {estimatingCalories
                        ? <><Loader2 className="w-4 h-4 animate-spin" /> Working it out...</>
                        : <><Sparkles className="w-4 h-4" /> Fill with AI</>}
                    </Button>
                    {imagePreview && formData.name.trim() && !estimatingCalories && (
                      <button
                        type="button"
                        className="w-full py-1 text-center text-xs text-primary underline-offset-2 hover:underline"
                        onClick={() => runAiEstimate('name')}
                      >
                        Estimate from the meal name instead (also fills serving size)
                      </button>
                    )}
                    {!imagePreview && !formData.name.trim() && (
                      <p className="text-[12px] text-muted-foreground">Add a photo or name in step 1 first.</p>
                    )}
                  </div>

                  {/* Total calories — the number customers track */}
                  <div className={`rounded-xl border p-3 ${caloriesRequired && !(effectiveCalories > 0) ? 'border-destructive/50' : ''}`}>
                    <Label htmlFor="calories" className="flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-primary" /> Total calories (kcal){caloriesRequired && ' *'}
                    </Label>
                    <Input
                      id="calories"
                      type="number"
                      inputMode="numeric"
                      className="mt-2"
                      value={formData.calories}
                      onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                      placeholder={calculatedCalories > 0 ? `${calculatedCalories} (from nutrients below)` : 'e.g. 650'}
                    />
                    <p className="mt-1 text-[12px] text-muted-foreground">
                      {formData.calories
                        ? `Will save ${parseInt(formData.calories, 10) || 0} kcal.`
                        : calculatedCalories > 0
                          ? `Will save ${calculatedCalories} kcal, worked out from the nutrients below.`
                          : 'Type the total, or fill in the nutrients below and we work it out.'}
                    </p>
                    {formData.calories && calculatedCalories > 0 &&
                      Math.abs(parseInt(formData.calories, 10) - calculatedCalories) > calculatedCalories * 0.2 && (
                      <p className="mt-1 flex items-start gap-1 text-[12px] text-warning">
                        <AlertTriangle className="mt-0.5 w-3.5 h-3.5 shrink-0" />
                        The nutrients add up to {calculatedCalories} kcal — please double-check.
                      </p>
                    )}
                  </div>

                  {vendor?.category === 'restaurant' && (
                    <div className="space-y-1">
                      <Label htmlFor="serving_size_grams">Serving size (grams)</Label>
                      <Input
                        id="serving_size_grams"
                        type="number"
                        inputMode="numeric"
                        value={formData.serving_size_grams}
                        onChange={(e) => setFormData({ ...formData, serving_size_grams: e.target.value })}
                        placeholder="e.g. 350"
                        min="1"
                      />
                      <p className="text-[12px] text-muted-foreground">Weight of one portion — helps track calories accurately.</p>
                    </div>
                  )}

                  <div>
                    <p className="mb-2 text-sm font-medium">Nutrients (grams)</p>
                    <div className="grid grid-cols-2 gap-3">
                      {([
                        { key: 'carbs_grams', label: 'Carbs', factor: 4 },
                        { key: 'protein_grams', label: 'Protein', factor: 4 },
                        { key: 'fats_grams', label: 'Fats', factor: 9 },
                        { key: 'fiber_grams', label: 'Fiber', factor: 2 },
                      ] as const).map(({ key, label, factor }) => (
                        <div key={key} className="space-y-1">
                          <Label htmlFor={key} className="text-xs">{label} (g)</Label>
                          <Input
                            id={key}
                            type="number"
                            inputMode="decimal"
                            step="0.1"
                            value={formData[key]}
                            onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                          />
                          {formData[key] && (
                            <p className="text-[11px] text-muted-foreground">= {Math.round((parseFloat(formData[key]) || 0) * factor)} kcal</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Food Classes - Only show for restaurants */}
                  {vendor?.category === 'restaurant' && (
                    <div>
                      <p className="mb-2 text-sm font-medium">Food classes</p>
                      <div className="grid grid-cols-2 gap-2">
                        {([
                          { id: 'carbs' as CalorieClass, label: 'Carbohydrate', icon: Wheat },
                          { id: 'protein' as CalorieClass, label: 'Protein', icon: Drumstick },
                          { id: 'fats' as CalorieClass, label: 'Fat', icon: Droplets },
                          { id: 'fiber' as CalorieClass, label: 'Fiber', icon: Leaf },
                        ]).map(({ id, label, icon: Icon }) => (
                          <label
                            key={id}
                            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 transition-colors ${
                              formData.calorie_classes.includes(id)
                                ? 'bg-primary/10 border-primary text-primary'
                                : 'bg-muted/50 border-border hover:border-primary/50'
                            }`}
                          >
                            <Checkbox
                              checked={formData.calorie_classes.includes(id)}
                              onCheckedChange={() => toggleCalorieClass(id)}
                            />
                            <Icon className="w-4 h-4" />
                            <span className="text-sm">{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Nutrient Tags - restaurants and markets */}
                  {(vendor?.category === 'restaurant' || vendor?.category === 'market') && (
                    <div>
                      <p className="mb-2 text-sm font-medium">Nutrient tags</p>
                      <div className="grid grid-cols-2 gap-2">
                        {([
                          { id: 'water-rich' as NutrientTag, label: 'Water-rich', icon: Droplet, color: 'text-nutrient-water' },
                          { id: 'vitamin-rich' as NutrientTag, label: 'Vitamin-rich', icon: Apple, color: 'text-nutrient-vitamin' },
                          { id: 'mineral-rich' as NutrientTag, label: 'Mineral-rich', icon: Gem, color: 'text-nutrient-mineral' },
                        ]).map(({ id, label, icon: Icon, color }) => (
                          <label
                            key={id}
                            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 transition-colors ${
                              formData.nutrient_tags.includes(id)
                                ? 'bg-primary/10 border-primary text-primary'
                                : 'bg-muted/50 border-border hover:border-primary/50'
                            }`}
                          >
                            <Checkbox
                              checked={formData.nutrient_tags.includes(id)}
                              onCheckedChange={() => toggleNutrientTag(id)}
                            />
                            <Icon className={`w-4 h-4 ${formData.nutrient_tags.includes(id) ? '' : color}`} />
                            <span className="text-sm">{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                    </>
                  )}

                  {/* ================= SELLING UNIT (restaurant: own step; market: in extras) ================= */}
                  {(currentStep.id === 'sizes' || (currentStep.id === 'extras' && vendor?.category === 'market')) && (
                  <div className="space-y-2 rounded-lg border p-3">
                    <Label>How is this sold?</Label>
                    <Select
                      value={formData.portion_unit}
                      onValueChange={(unit) =>
                        setFormData({
                          ...formData,
                          portion_unit: unit,
                          allows_fractional_qty: isDivisibleUnit(unit),
                          serving_unit: (SERVING_UNIT_FROM_SELLING_UNIT[unit] as ServingUnit) || formData.serving_unit,
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent>
                        {SELLING_UNIT_OPTIONS.map(o => (
                          <SelectItem key={o.value} value={o.value} className="py-2.5">{o.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-[12px] text-muted-foreground">
                      Customers and cashiers see “₦{Number(formData.price) || 0} / {formData.portion_unit}”.
                    </p>
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div>
                        <p className="text-sm font-medium">Allow half / decimal quantities</p>
                        <p className="text-[12px] text-muted-foreground">e.g. 0.5, 1.5, 2.25 {formData.portion_unit}</p>
                      </div>
                      <Switch
                        checked={formData.allows_fractional_qty}
                        onCheckedChange={(v) => setFormData({ ...formData, allows_fractional_qty: v })}
                      />
                    </div>
                  </div>
                  )}

                  {currentStep.id === 'sizes' && vendor?.category === 'restaurant' && (
                    <ProductPortionsEditor
                      hideUnitPicker
                      portionUnit={formData.portion_unit}
                      onPortionUnitChange={(unit) => setFormData({ ...formData, portion_unit: unit })}
                      basePortionSize={formData.base_portion_size}
                      onBasePortionSizeChange={(size) => setFormData({ ...formData, base_portion_size: size })}
                      portions={portions}
                      onChange={handlePortionsChange}
                      basePrice={formData.price}
                      baseCalories={effectiveCalories > 0 ? String(effectiveCalories) : ''}
                    />
                  )}

                  {/* ================= STEP: PACKS & STOCK (pharmacy) ================= */}
                  {currentStep.id === 'stock' && vendor?.category === 'pharmacy' && (
                    <>
                      {/* Sachet pricing — only for tablets/capsules */}
                      {(formData.dosage_form === 'tablet' || formData.dosage_form === 'capsule') && (
                        <div className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <Label className="text-sm font-medium">Also sell per sachet/strip?</Label>
                              <p className="text-xs text-muted-foreground">
                                Lets customers buy a single {formData.dosage_form === 'capsule' ? 'strip' : 'sachet'} instead of the full pack.
                              </p>
                            </div>
                            <Switch
                              checked={formData.allows_sachet}
                              onCheckedChange={v => setFormData({ ...formData, allows_sachet: v })}
                            />
                          </div>
                          {formData.allows_sachet && (
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <Label className="text-xs">Price per Sachet (₦)</Label>
                                <Input
                                  type="number"
                                  inputMode="decimal"
                                  min="0"
                                  step="0.01"
                                  value={formData.sachet_price}
                                  onChange={e => setFormData({ ...formData, sachet_price: e.target.value })}
                                  placeholder="e.g. 200"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-xs">Sachet Label</Label>
                                <Select value={formData.sachet_unit_label} onValueChange={v => setFormData({ ...formData, sachet_unit_label: v })}>
                                  <SelectTrigger><SelectValue /></SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="sachet">Sachet</SelectItem>
                                    <SelectItem value="strip">Strip</SelectItem>
                                    <SelectItem value="card">Card</SelectItem>
                                    <SelectItem value="blister">Blister</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-1 col-span-2">
                                <Label className="text-xs">{formData.sachet_unit_label.charAt(0).toUpperCase() + formData.sachet_unit_label.slice(1)}s per Pack</Label>
                                <Input
                                  type="number"
                                  inputMode="numeric"
                                  min="1"
                                  step="1"
                                  value={formData.sachets_per_pack}
                                  onChange={e => setFormData({ ...formData, sachets_per_pack: e.target.value })}
                                  placeholder={`How many ${formData.sachet_unit_label}s in 1 pack? e.g. 10`}
                                />
                                {(() => {
                                  const packPrice = parseFloat(formData.price) || 0;
                                  const sachetPrice = parseFloat(formData.sachet_price) || 0;
                                  const perPack = parseInt(formData.sachets_per_pack, 10) || 0;
                                  if (packPrice > 0 && sachetPrice > 0 && perPack > 0) {
                                    const fullSachetCost = sachetPrice * perPack;
                                    const diff = fullSachetCost - packPrice;
                                    const pct = Math.round((diff / fullSachetCost) * 100);
                                    if (diff > 0) {
                                      return (
                                        <p className="text-[12px] text-primary font-medium">
                                          ✓ Customers save ₦{diff.toLocaleString()} ({pct}%) by buying a pack vs {perPack} {formData.sachet_unit_label}s.
                                        </p>
                                      );
                                    } else if (diff < 0) {
                                      return (
                                        <p className="text-[12px] text-destructive font-medium">
                                          ⚠ Pack costs ₦{Math.abs(diff).toLocaleString()} more than {perPack} {formData.sachet_unit_label}s. Consider lowering the pack price.
                                        </p>
                                      );
                                    }
                                    return <p className="text-[12px] text-muted-foreground">Pack price equals {perPack} × sachet price.</p>;
                                  }
                                  return null;
                                })()}
                              </div>
                              <p className="col-span-2 text-[12px] text-muted-foreground">
                                The pack price stays as the default. Customers will see a toggle to switch to per-{formData.sachet_unit_label} pricing at checkout.
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Stock Tracking - Pharmacy only */}
                      <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 space-y-2">
                        <div className="flex items-center justify-between flex-wrap gap-1">
                          <Label className="text-sm font-semibold flex items-center gap-1.5">
                            📦 Stock on Hand
                            {formData.allows_sachet && (
                              <span className="text-[10px] font-normal px-1.5 py-0.5 rounded bg-primary/15 text-primary">in sachets</span>
                            )}
                          </Label>
                          <span className="text-[12px] text-muted-foreground">Auto-decrements on every sale</span>
                        </div>
                        {formData.allows_sachet && (
                          <p className="text-[12px] text-muted-foreground -mt-1">
                            Enter stock as <span className="font-semibold text-foreground">packs + loose {formData.sachet_unit_label}s</span>. Selling 1 pack deducts{' '}
                            <span className="font-semibold text-foreground">
                              {parseInt(formData.sachets_per_pack, 10) || '?'}
                            </span>{' '}
                            {formData.sachet_unit_label}s automatically; selling 1 {formData.sachet_unit_label} deducts 1.
                          </p>
                        )}
                        {formData.allows_sachet && parseInt(formData.sachets_per_pack, 10) > 0 ? (
                          (() => {
                            const perPack = parseInt(formData.sachets_per_pack, 10);
                            const totalSachets = parseInt(formData.stock_quantity, 10) || 0;
                            const fullPacks = Math.floor(totalSachets / perPack);
                            const looseSachets = totalSachets % perPack;
                            return (
                              <div className="space-y-2">
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="space-y-1">
                                    <Label className="text-xs">Full packs in stock</Label>
                                    <Input
                                      type="number"
                                      inputMode="numeric"
                                      min="0"
                                      value={fullPacks}
                                      onChange={e => {
                                        const packs = Math.max(0, parseInt(e.target.value, 10) || 0);
                                        setFormData({ ...formData, stock_quantity: String(packs * perPack + looseSachets) });
                                      }}
                                      placeholder="e.g. 4"
                                    />
                                    <p className="text-[11px] text-muted-foreground">1 pack = {perPack} {formData.sachet_unit_label}s</p>
                                  </div>
                                  <div className="space-y-1">
                                    <Label className="text-xs">Loose {formData.sachet_unit_label}s</Label>
                                    <Input
                                      type="number"
                                      inputMode="numeric"
                                      min="0"
                                      max={perPack - 1}
                                      value={looseSachets}
                                      onChange={e => {
                                        let loose = Math.max(0, parseInt(e.target.value, 10) || 0);
                                        if (loose >= perPack) loose = perPack - 1;
                                        setFormData({ ...formData, stock_quantity: String(fullPacks * perPack + loose) });
                                      }}
                                      placeholder="e.g. 5"
                                    />
                                    <p className="text-[11px] text-muted-foreground">From an opened pack</p>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="rounded-md border border-border bg-background px-2 py-1.5">
                                    <p className="text-[11px] text-muted-foreground">Total {formData.sachet_unit_label}s</p>
                                    <p className="text-sm font-semibold text-foreground">
                                      {totalSachets} {formData.sachet_unit_label}{totalSachets === 1 ? '' : 's'}
                                    </p>
                                    <p className="text-[11px] text-primary">
                                      = {fullPacks} pack{fullPacks === 1 ? '' : 's'}
                                      {looseSachets > 0 ? ` + ${looseSachets} ${formData.sachet_unit_label}${looseSachets === 1 ? '' : 's'}` : ''}
                                    </p>
                                  </div>
                                  <div className="space-y-1">
                                    <Label className="text-xs">Low-stock alert at ({formData.sachet_unit_label}s)</Label>
                                    <Input
                                      type="number"
                                      inputMode="numeric"
                                      min="0"
                                      value={formData.low_stock_threshold}
                                      onChange={e => setFormData({ ...formData, low_stock_threshold: e.target.value })}
                                      placeholder="5"
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })()
                        ) : (
                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1">
                              <Label className="text-xs">Quantity in stock *</Label>
                              <Input
                                type="number"
                                inputMode="numeric"
                                min="0"
                                value={formData.stock_quantity}
                                onChange={e => setFormData({ ...formData, stock_quantity: e.target.value })}
                                placeholder="e.g. 100"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs">Low-stock alert at</Label>
                              <Input
                                type="number"
                                inputMode="numeric"
                                min="0"
                                value={formData.low_stock_threshold}
                                onChange={e => setFormData({ ...formData, low_stock_threshold: e.target.value })}
                                placeholder="5"
                              />
                            </div>
                          </div>
                        )}
                        <p className="text-[12px] text-muted-foreground">
                          When stock hits 0, the drug is automatically marked unavailable. Customers see live stock levels.
                        </p>
                      </div>
                    </>
                  )}

                  {/* ================= STEP: EXTRAS (prices, dosage, ordering rules) ================= */}
                  {currentStep.id === 'extras' && (
                    <>
                  {vendor?.category === 'pharmacy' && formData.medicine_classification !== 'otc' && (
                    <div className="space-y-3 rounded-xl border p-3">
                      <p className="flex items-center gap-2 text-sm font-medium">
                        <Pill className="w-4 h-4 text-primary" /> Dosage
                      </p>
                      <div className="space-y-1">
                        <Label className="text-sm">Pharmacist Dosage Instructions</Label>
                        <Textarea
                          value={formData.pharmacist_dosage_instructions}
                          onChange={e => setFormData({ ...formData, pharmacist_dosage_instructions: e.target.value })}
                          placeholder="e.g. Take 1 tablet twice daily after meals"
                          rows={2}
                        />
                        <p className="text-[12px] text-muted-foreground">
                          Sent to the customer's drug reminder schedule after pharmacist approval.
                        </p>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs">Frequency</Label>
                        <Select value={formData.default_dosage_frequency} onValueChange={v => setFormData({ ...formData, default_dosage_frequency: v })}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="once_daily">Once Daily</SelectItem>
                            <SelectItem value="twice_daily">Twice Daily</SelectItem>
                            <SelectItem value="three_times_daily">3x Daily</SelectItem>
                            <SelectItem value="four_times_daily">4x Daily</SelectItem>
                            <SelectItem value="every_6_hours">Every 6hrs</SelectItem>
                            <SelectItem value="every_8_hours">Every 8hrs</SelectItem>
                            <SelectItem value="as_needed">As Needed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <Label className="text-xs">Duration (days)</Label>
                          <Input type="number" inputMode="numeric" value={formData.default_dosage_duration_days} onChange={e => setFormData({ ...formData, default_dosage_duration_days: e.target.value })} placeholder="7" />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Qty per dose</Label>
                          <Input type="number" inputMode="numeric" value={formData.default_quantity_per_dose} onChange={e => setFormData({ ...formData, default_quantity_per_dose: e.target.value })} placeholder="1" />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 rounded-xl border p-3">
                    <p className="text-sm font-medium">Other prices <span className="font-normal text-muted-foreground">(optional)</span></p>
                    <div className="space-y-1">
                      <Label htmlFor="discount_price">Discount price (₦)</Label>
                      <Input
                        id="discount_price"
                        type="number"
                        inputMode="decimal"
                        value={formData.discount_price}
                        onChange={(e) => setFormData({ ...formData, discount_price: e.target.value })}
                        placeholder="Leave blank for no discount"
                        min="0"
                      />
                      {formData.discount_price && formData.price && parseFloat(formData.discount_price) < parseFloat(formData.price) && (
                        <p className="text-xs text-calorie-low font-medium">
                          {Math.round(((parseFloat(formData.price) - parseFloat(formData.discount_price)) / parseFloat(formData.price)) * 100)}% off
                        </p>
                      )}
                      {formData.discount_price && formData.price && parseFloat(formData.discount_price) >= parseFloat(formData.price) && (
                        <p className="text-xs text-warning">Must be lower than the price, otherwise it is ignored.</p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="in_store_price">🏪 In-store (POS) price (₦)</Label>
                      <Input
                        id="in_store_price"
                        type="number"
                        inputMode="decimal"
                        value={formData.in_store_price}
                        onChange={(e) => setFormData({ ...formData, in_store_price: e.target.value })}
                        placeholder="Leave blank to use online price"
                        min="0"
                      />
                      <p className="text-[12px] text-muted-foreground leading-relaxed">
                        Only if your counter price differs from your online price. Used by the POS when the outlet's pricing mode is <strong>Per-item</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Shared ordering rules: every channel (WhatsApp, app, POS) enforces these.
                      This is the single place to choose instant vs pre-order. */}
                  <ProductOrderingRulesEditor
                    value={orderingRules}
                    onChange={(next) => {
                      setOrderingRules(next);
                      setFormData(prev => ({ ...prev, fulfillment_type: next.order_mode === 'preorder' ? 'preorder' : 'instant' }));
                    }}
                    isPharmacy={vendor?.category === 'pharmacy'}
                  />

                  {editingProduct && vendor ? (
                    <RecommendedAddonsManager productId={editingProduct.id} vendorId={vendor.id} />
                  ) : vendor?.category === 'restaurant' ? (
                    <p className="text-[12px] text-muted-foreground">Recommended add-ons can be linked after you save this meal (tap Edit).</p>
                  ) : null}

                  <div className="flex items-center justify-between rounded-xl border p-3">
                    <Label htmlFor="available">Available for order</Label>
                    <Switch
                      id="available"
                      checked={formData.is_available}
                      onCheckedChange={(checked) => setFormData({ ...formData, is_available: checked })}
                    />
                  </div>
                    </>
                  )}
                  </div>

                  {/* Sticky footer — always reachable with a thumb */}
                  <div className="flex gap-2 border-t bg-background px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                    {stepIndex > 0 ? (
                      <Button type="button" variant="outline" className="h-12 gap-1" onClick={() => goToStep(stepIndex - 1)}>
                        <ChevronLeft className="w-4 h-4" /> Back
                      </Button>
                    ) : (
                      <Button type="button" variant="ghost" className="h-12" onClick={closeDialog}>Cancel</Button>
                    )}
                    {!isLastStep && (
                      <Button
                        type="button"
                        variant={editingProduct ? 'outline' : 'default'}
                        className="h-12 flex-1 gap-1"
                        onClick={() => goToStep(stepIndex + 1)}
                      >
                        {editingProduct ? 'Next' : `Next: ${steps[stepIndex + 1].title}`} <ChevronRight className="w-4 h-4" />
                      </Button>
                    )}
                    {(isLastStep || editingProduct) && (
                      <Button type="submit" className="h-12 flex-1 gap-1" disabled={uploadingImage || saving || processingImage}>
                        {uploadingImage || saving ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                        ) : (
                          <><Check className="w-4 h-4" /> {editingProduct ? 'Save' : labels.addButton}</>
                        )}
                      </Button>
                    )}
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          )}

          <Tabs defaultValue="items" className="space-y-4">
            <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto p-1 sm:w-auto">
              <TabsTrigger value="items" className="min-h-10 px-4">{labels.itemPlural.charAt(0).toUpperCase() + labels.itemPlural.slice(1)} ({regularProducts.length})</TabsTrigger>
              {vendor && vendor.category !== 'pharmacy' && (
                <TabsTrigger value="addons" className="min-h-10 px-4">Add-ons</TabsTrigger>
              )}
              {vendor && <TabsTrigger value="combos" className="min-h-10 px-4">Combos</TabsTrigger>}
              {vendor && vendor.category === 'restaurant' && (
                <TabsTrigger value="packs" className="min-h-10 px-4">Packs</TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="items" className="mt-0 space-y-4">
          {/* Search */}
          <div className="relative sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder={labels.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 pl-10 text-base sm:text-sm"
            />
          </div>


          {needsCaloriesCount > 0 && (
            <div className="flex items-start gap-2 rounded-xl border border-warning/40 bg-warning/10 p-3 text-sm">
              <AlertTriangle className="mt-0.5 w-4 h-4 shrink-0 text-warning" />
              <p>
                <strong>{needsCaloriesCount} {needsCaloriesCount === 1 ? 'meal has' : 'meals have'} no calories.</strong>{' '}
                Customers can't track them. Tap edit on each one and use "Fill with AI" — meals can't be saved without calories.
              </p>
            </div>
          )}
          {/* Products List */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-2xl border border-border">
              <p className="text-muted-foreground mb-4">
                {searchQuery ? `No ${labels.itemPlural} found` : labels.emptyState}
              </p>
              {!searchQuery && (
                <Button className="h-11" onClick={() => {
                  if (vendor?.category === 'pharmacy') {
                    setDrugSearchOpen(true);
                  } else {
                    openAddDialog();
                  }
                }}>{labels.addFirstButton}</Button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`bg-card rounded-xl border overflow-hidden ${(product as any).is_hidden ? 'opacity-50 border-warning/40' : !getEffectiveAvailability(product) ? 'opacity-60 border-destructive/40' : 'border-border'}`}
                >
                  <div className="p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0 ${!getEffectiveAvailability(product) ? 'grayscale' : ''}`}
                      />
                    ) : (
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-muted flex items-center justify-center text-2xl shrink-0">
                        {labels.defaultEmoji}
                      </div>
                    )}


                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap min-w-0">
                        <h3 className="font-semibold text-foreground break-words min-w-0">{product.name}</h3>
                        {(product as any).is_hidden && (
                          <Badge variant="outline" className="text-xs border-warning text-warning">Hidden</Badge>
                        )}
                        {!getEffectiveAvailability(product) && (
                          <Badge variant="destructive" className="text-xs">Unavailable</Badge>
                        )}
                        {vendor?.category === 'restaurant' && !(Number(product.calories) > 0) && (
                          <Badge variant="outline" className="text-xs border-warning text-warning">Needs calories</Badge>
                        )}
                        {/* Food class badges */}
                        {product.calorie_classes && (product.calorie_classes as string[]).length > 0 && (
                          <div className="flex gap-1">
                            {(product.calorie_classes as string[]).map((cls) => (
                              <Badge key={cls} variant="outline" className="text-xs py-0 px-1.5">
                                {cls === 'carbs' && <Wheat className="w-3 h-3" />}
                                {cls === 'protein' && <Drumstick className="w-3 h-3" />}
                                {cls === 'fats' && <Droplets className="w-3 h-3" />}
                                {cls === 'fiber' && <Leaf className="w-3 h-3" />}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      {/* Cuisine category badge */}
                      {(() => {
                        const embedded = (product as any).cuisine_category;
                        const cat = embedded || cuisineCategories.find(c => c.id === (product as any).cuisine_category_id);
                        if (!cat) return null;
                        const parent = cat.parent_id ? cuisineCategories.find(c => c.id === cat.parent_id) : null;
                        return (
                          <Badge variant="outline" className="text-xs gap-1 mt-0.5">
                            <ChefHat className="w-3 h-3" />
                            {parent ? `${parent.icon} ` : ''}{cat.icon} {cat.name}
                          </Badge>
                        );
                      })()}

                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {product.description || 'No description'}
                      </p>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                      {(product as any).discount_price && (product as any).discount_price < product.price ? (
                          <>
                            <span className="font-bold text-primary">
                              ₦{(product as any).discount_price.toLocaleString()}
                            </span>
                            <span className="text-xs text-muted-foreground line-through">
                              ₦{product.price.toLocaleString()}
                            </span>
                          </>
                        ) : (
                          <span className="font-bold text-primary">
                            ₦{product.price.toLocaleString()}
                          </span>
                        )}
                        {(product as any).allows_sachet && Number((product as any).sachet_price) > 0 && (() => {
                          const sp = Number((product as any).sachet_price);
                          const label = (product as any).sachet_unit_label || 'sachet';
                          const perPack = Number((product as any).sachets_per_pack) || 0;
                          const packPrice = (product as any).discount_price && (product as any).discount_price < product.price
                            ? (product as any).discount_price
                            : product.price;
                          let savingsPct = 0;
                          if (perPack > 0 && sp > 0 && packPrice > 0) {
                            const fullSachetCost = sp * perPack;
                            if (fullSachetCost > packPrice) {
                              savingsPct = Math.round(((fullSachetCost - packPrice) / fullSachetCost) * 100);
                            }
                          }
                          return (
                            <span className="text-xs text-muted-foreground">
                              ₦{sp.toLocaleString()} / {label}
                              {savingsPct > 0 && (
                                <span className="ml-1 text-primary font-medium">• Save {savingsPct}% per pack</span>
                              )}
                            </span>
                          );
                        })()}
                        {product.calories && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Flame className="w-3 h-3" />
                            {product.calories} cal
                          </span>
                        )}
                        {/* Macro breakdown */}
                        {(product.carbs_grams || product.protein_grams || product.fats_grams) && (
                          <span className="text-xs text-muted-foreground">
                            {product.carbs_grams && `C: ${product.carbs_grams}g`}
                            {product.carbs_grams && product.protein_grams && ' | '}
                            {product.protein_grams && `P: ${product.protein_grams}g`}
                            {(product.carbs_grams || product.protein_grams) && product.fats_grams && ' | '}
                            {product.fats_grams && `F: ${product.fats_grams}g`}
                          </span>
                        )}
                      </div>
                    </div>
                    </div>

                    <div className="flex items-center flex-wrap gap-1 sm:gap-2 sm:flex-shrink-0 justify-end border-t sm:border-t-0 border-border pt-2 sm:pt-0">
                      <Switch
                        checked={getEffectiveAvailability(product)}
                        onCheckedChange={() => toggleAvailability(product)}
                      />

                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 sm:h-8 sm:w-8"
                        title={(product as any).is_hidden ? 'Hidden from customers — click to show' : 'Visible to customers — click to hide'}
                        onClick={() => toggleHidden(product)}
                      >
                        {(product as any).is_hidden ? (
                          <EyeOff className="w-4 h-4 text-destructive" />
                        ) : (
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 text-xs hidden sm:flex"
                        onClick={() => setAddonDialogProductId(product.id)}
                      >
                        <Settings2 className="w-3.5 h-3.5" />
                        Add-ons
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="sm:hidden h-10 w-10"
                        onClick={() => setAddonDialogProductId(product.id)}
                      >
                        <Settings2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 sm:h-8 sm:w-8"
                        onClick={() => handleEdit(product)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive h-10 w-10 sm:h-8 sm:w-8"
                        onClick={() => handleDelete(product.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

            </TabsContent>

            <TabsContent value="addons" className="mt-0">
          {/* Add-On Meals Management Section - hidden for pharmacy */}
          {vendor && vendor.category !== 'pharmacy' && (
            <div className="bg-card rounded-xl border border-border p-4">
              <AddonMealsList vendor={vendor} addonProducts={addonProducts} onRefresh={fetchData} getEffectiveAvailability={getEffectiveAvailability} onToggleAvailability={toggleAvailability} />
            </div>
          )}

            </TabsContent>
            <TabsContent value="combos" className="mt-0">
          {/* Combo Management Section */}
          {vendor && (
            <div className="bg-card rounded-xl border border-border p-4">
              <ComboManagement vendor={vendor} products={regularProducts} onRefresh={fetchData} refreshKey={comboRefreshKey} />
            </div>
          )}

            </TabsContent>
            <TabsContent value="packs" className="mt-0">
          {/* Takeaway Pack Management Section - Only for restaurants */}
          {vendor && vendor.category === 'restaurant' && user && (
            <div className="bg-card rounded-xl border border-border p-4">
              <TakeawayPackManagement vendorId={vendor.id} userId={user.id} />
            </div>
          )}

            </TabsContent>
          </Tabs>

          {/* Add-on Management Dialog - only mount when open to avoid Radix compose-refs conflicts */}
          {addonDialogProductId && vendor && (
            <Dialog open onOpenChange={(open) => { if (!open) setAddonDialogProductId(null); }}>
              <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Settings2 className="w-5 h-5 text-primary" />
                    Manage Add-Ons
                  </DialogTitle>
                </DialogHeader>
                <AddonGroupManager productId={addonDialogProductId} vendorId={vendor.id} />
              </DialogContent>
            </Dialog>
          )}

          {/* Drug Search Dialog for Pharmacy vendors */}
          <DrugSearchDialog
            open={drugSearchOpen}
            onClose={() => setDrugSearchOpen(false)}
            onSelect={(drug) => {
              setFormData(prev => ({
                ...prev,
                name: drug.name + (drug.strength ? ` ${drug.strength}` : ''),
                drug_database_id: drug.id,
                requires_prescription: drug.requires_prescription,
                medicine_classification: drug.requires_prescription ? 'prescription' : 'otc',
                pharmacist_dosage_instructions: drug.common_dosage_instructions || prev.pharmacist_dosage_instructions,
                default_dosage_frequency: drug.default_dosage_frequency || prev.default_dosage_frequency,
                default_dosage_duration_days: drug.default_dosage_duration_days?.toString() || prev.default_dosage_duration_days,
                default_quantity_per_dose: drug.default_quantity_per_dose?.toString() || prev.default_quantity_per_dose,
                image_url: drug.image_url || prev.image_url,
                dosage_form: (drug as any).dosage_form || prev.dosage_form,
              }));
              if (drug.image_url) {
                setImagePreview(drug.image_url);
              }
              setDialogOpen(true);
            }}
            onManualAdd={() => openAddDialog()}
          />
      </div>
    </VendorLayout>
  );
}
