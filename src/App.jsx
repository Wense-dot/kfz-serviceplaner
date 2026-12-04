import React, { useState, useEffect } from 'react';
import {
  Car,
  Wrench,
  History,
  Plus,
  Trash2,
  Check,
  ChevronRight,
  Printer,
  Edit3,
  FileText,
  CheckCircle2,
  AlertCircle,
  Gauge,
  Calendar,
  ShieldCheck,
  Disc,
  Droplet,
  Camera,
  Image as ImageIcon,
  X,
  User,
  Phone,
  Copy,
  KeyRound,
  Search,
  StickyNote,
  Pin,
  ScanLine,
  Sparkles,
  CheckSquare,
  Clock,
  Package,
  Play,
  Square,
  FilePlus2
} from 'lucide-react';

// Kundentypen mit Smiley & Farb-Badge
const CUSTOMER_TYPES = {
  exact: {
    id: 'exact',
    smiley: '🧐',
    label: 'Genau & Pünktlich',
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200'
  },
  normal: {
    id: 'normal',
    smiley: '🙂',
    label: 'Normal',
    bg: 'bg-sky-50',
    text: 'text-sky-800',
    border: 'border-sky-200'
  },
  relaxed: {
    id: 'relaxed',
    smiley: '😎',
    label: 'Entspannt',
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200'
  }
};

// Helper Component to Render Dynamic Icons
const RenderIcon = ({ name, className }) => {
  switch (name) {
    case 'disc':
      return <Disc className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'droplet':
      return <Droplet className={className} />;
    case 'wrench':
    default:
      return <Wrench className={className} />;
  }
};

// --- INITIAL DEFAULT DATA ---
const DEFAULT_VEHICLES = [
  {
    id: 'v1',
    brand: 'Volkswagen',
    model: 'Golf 7 GTI',
    licensePlate: 'M-KW 2024',
    year: '2019',
    mileage: '85000',
    tuvDate: '2025-11',
    notes: '2.0 TSI Engine, TFSI DSG',
    customer: {
      name: 'Markus Weber',
      phone: '+49 171 4829104',
      email: 'm.weber@beispiel.de',
      address: 'Hauptstraße 14, 80331 München',
      type: 'exact',
      loanerCar: true,
      loanerDetails: 'VW Polo Ersatzwagen (M-LW 102)',
      notes: 'Möchte Altteile im Kofferraum sehen, ruft pünktlich um 16:00 an.'
    }
  },
  {
    id: 'v2',
    brand: 'BMW',
    model: '320d Touring',
    licensePlate: 'B-MA 4567',
    year: '2021',
    mileage: '62000',
    tuvDate: '2026-04',
    notes: 'Farbe: Mineralgrau Metallic',
    customer: {
      name: 'Sarah Lindner',
      phone: '+49 152 9384712',
      email: '',
      address: '',
      type: 'relaxed',
      loanerCar: false,
      loanerDetails: '',
      notes: 'Kann das Auto gerne auch erst am nächsten Tag abholen.'
    }
  }
];

const DEFAULT_TEMPLATES = [
  {
    id: 't1',
    title: 'Kundendienst / Inspektion',
    icon: 'wrench',
    description: 'Große Inspektion inkl. Flüssigkeiten und Filtern',
    items: [
      { text: 'Motoröl & Ölfilter wechseln', checked: false },
      { text: 'Luftfilter & Innenraumfilter (Pollenfilter) ersetzen', checked: false },
      { text: 'Zündkerzen / Glühkerzen prüfen & ggf. erneuern', checked: false },
      { text: 'Bremsflüssigkeit prüfen / testen (Siedepunkt)', checked: false },
      { text: 'Kühlflüssigkeit & Frostschutz prüfen', checked: false },
      { text: 'Batterie-Gesundheitscheck (Spannung & Startstrom)', checked: false },
      { text: 'Beleuchtungsanlage & Scheibenwaschanlage testen', checked: false },
      { text: 'Fahrwerk, Aufhängung & Manschetten auf Spiel/Risse prüfen', checked: false }
    ]
  },
  {
    id: 't2',
    title: 'Saisonaler Reifenwechsel',
    icon: 'disc',
    description: 'Räderwechsel Sommer/Winter inkl. Sicherheits-Check',
    items: [
      { text: 'Räder abmontieren und Bremsscheiben visuell prüfen', checked: false },
      { text: 'Profiltiefe aller 4 Reifen messen (Min. 1.6 mm, Empfohlen: 4 mm)', checked: false },
      { text: 'Reifenfülldruck gemäß Herstellervorgabe anpassen', checked: false },
      { text: 'Radnaben säubern und dünn einfetten', checked: false },
      { text: 'Räder montieren und mit Drehmomentschlüssel anziehen (z.B. 120 Nm)', checked: false },
      { text: 'RDKS (Reifendruck-Kontrollsystem) im Bordcomputer zurücksetzen', checked: false }
    ]
  },
  {
    id: 't3',
    title: 'Bremsen-Service',
    icon: 'shield',
    description: 'Komplette Wartung von Bremsbelägen und Scheiben',
    items: [
      { text: 'Dicke der Bremsbeläge prüfen (Vorder- & Hinterachse)', checked: false },
      { text: 'Bremsscheiben auf Grat, Rillen und Stärke kontrollieren', checked: false },
      { text: 'Bremsführungsschienen reinigen & Führungsbolzen fetten', checked: false },
      { text: 'Bremsflüssigkeit wechseln & System entlüften', checked: false },
      { text: 'Handbremse / Elektronische Parkbremse auf Funktion testen', checked: false },
      { text: 'Probefahrt & Einbremsen der neuen Komponenten', checked: false }
    ]
  },
  {
    id: 't4',
    title: 'Ölwechsel & Basis-Service',
    icon: 'droplet',
    description: 'Schnellservice für Motoröl und Dichtungen',
    items: [
      { text: 'Altöl bei betriebswarmem Motor vollständig ablassen', checked: false },
      { text: 'Ölfiltergehäuse säubern und neuen Filter mit O-Ring einsetzen', checked: false },
      { text: 'Ölablassschraube mit neuem Kupfer-Dichtring festziehen', checked: false },
      { text: 'Neues Marken-Motoröl (Herstellerfreigabe beachten) auffüllen', checked: false },
      { text: 'Ölstand per Messstab / Bordcomputer prüfen', checked: false },
      { text: 'Service-Intervall-Anzeige im Fahrzeug zurücksetzen', checked: false }
    ]
  }
];

const DEFAULT_NOTES = [
  {
    id: 'n1',
    title: 'Teilebestellung Golf 7 GTI (M-KW 2024)',
    category: 'Teile & Bestellung',
    vehicleId: 'v1',
    pinned: true,
    updatedAt: 'Heute, 09:15',
    content: 'Öl 5W-30 LL (5,7 Liter) + Mann Ölfilter HU 6013 z bestellen. Luftfilter ebenfalls fällig.',
    checklist: [
      { text: '6L Castrol Edge 5W-30 LL', done: true },
      { text: 'Ölfilter + Ablassschraube', done: false },
      { text: 'Innenraumfilter Aktivkohle', done: false }
    ]
  },
  {
    id: 'n2',
    title: 'Drehmomente & Füllmengen Merker',
    category: 'Werkstatt-Info',
    vehicleId: '',
    pinned: false,
    updatedAt: 'Gestern',
    content: 'VAG Alufelgen Standard: 120 Nm\nBMW 3er G20/F31 Alufelgen: 140 Nm\nBremsflüssigkeit DOT 4 LV verwenden.',
    checklist: []
  }
];

export default function App() {
  // --- NAVIGATION & TAB STATE ---
  const [activeTab, setActiveTab] = useState('vehicles'); // 'vehicles' | 'customers' | 'templates' | 'new-service' | 'notes' | 'history'

  // Search & Filter States
  const [vehicleSearchQuery, setVehicleSearchQuery] = useState('');
  const [historySearchQuery, setHistorySearchQuery] = useState('');
  const [noteSearchQuery, setNoteSearchQuery] = useState('');
  const [noteCategoryFilter, setNoteCategoryFilter] = useState('Alle');
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');
  const [customerMoodFilter, setCustomerMoodFilter] = useState('all'); // 'all' | 'exact' | 'normal' | 'relaxed' | 'loaner'
  const [showCustomersColumnOnDesktop, setShowCustomersColumnOnDesktop] = useState(true);

  // Data State with LocalStorage Sync
  const [vehicles, setVehicles] = useState(() => {
    try {
      const saved = localStorage.getItem('kfz_vehicles');
      return saved ? JSON.parse(saved) : DEFAULT_VEHICLES;
    } catch {
      return DEFAULT_VEHICLES;
    }
  });

  const [templates, setTemplates] = useState(() => {
    try {
      const saved = localStorage.getItem('kfz_templates');
      return saved ? JSON.parse(saved) : DEFAULT_TEMPLATES;
    } catch {
      return DEFAULT_TEMPLATES;
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('kfz_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [smartNotes, setSmartNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('kfz_smart_notes');
      return saved ? JSON.parse(saved) : DEFAULT_NOTES;
    } catch {
      return DEFAULT_NOTES;
    }
  });

  // Active Service Execution State
  const [activeServices, setActiveServices] = useState(() => {
    try {
      const saved = localStorage.getItem('kfz_active_services');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  // Digitaler Freier Auftrag (ohne Vorlage) Modal State
  const [isCustomOrderModalOpen, setIsCustomOrderModalOpen] = useState(false);
  const [customOrderForm, setCustomOrderForm] = useState({
    vehicleId: '',
    title: '',
    hourlyRate: '85',
    tasksText: '',
    initialMaterialName: '',
    initialMaterialQty: '1',
    initialMaterialPrice: ''
  });
  const [newActiveTaskText, setNewActiveTaskText] = useState('');
  const [newMaterialRow, setNewMaterialRow] = useState({
    name: '',
    partNumber: '',
    qty: '1',
    unitPrice: ''
  });
  const [newTimeEntry, setNewTimeEntry] = useState({
    description: '',
    minutes: '30',
    hourlyRate: '85'
  });
  const [nowTick, setNowTick] = useState(Date.now());

  // Modals & Edit States
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);

  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);

  const [selectedReport, setSelectedReport] = useState(null);

  // Kundenkartei Modal State
  const [customerCardVehicleId, setCustomerCardVehicleId] = useState(null);
  const [copiedPhoneId, setCopiedPhoneId] = useState(null);
  const [customerForm, setCustomerForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    type: 'normal',
    loanerCar: false,
    loanerDetails: '',
    notes: ''
  });

  // Smart Note Modal State
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [noteForm, setNoteForm] = useState({
    title: '',
    category: 'Allgemein',
    vehicleId: '',
    pinned: false,
    content: '',
    checklistText: ''
  });

  // Image Order Scanner Modal State
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [scanImageUrl, setScanImageUrl] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedRawText, setScannedRawText] = useState('');
  const [scanParsedTitle, setScanParsedTitle] = useState('');
  const [scanParsedPlate, setScanParsedPlate] = useState('');
  const [scanParsedMileage, setScanParsedMileage] = useState('');
  const [scanParsedNotes, setScanParsedNotes] = useState('');
  const [scanParsedItems, setScanParsedItems] = useState([]);
  const [scanSelectedVehicleId, setScanSelectedVehicleId] = useState('');
  const [newScanItemText, setNewScanItemText] = useState('');

  // LocalStorage Sync (mit Quota-Schutz, damit große Fotos keinen weißen Bildschirm auslösen)
  useEffect(() => {
    try {
      localStorage.setItem('kfz_vehicles', JSON.stringify(vehicles));
    } catch (err) {
      console.warn('LocalStorage Speicherlimit für Fahrzeuge erreicht:', err);
    }
  }, [vehicles]);

  useEffect(() => {
    try {
      localStorage.setItem('kfz_templates', JSON.stringify(templates));
    } catch (err) {
      console.warn('LocalStorage Speicherlimit für Vorlagen erreicht:', err);
    }
  }, [templates]);

  useEffect(() => {
    try {
      localStorage.setItem('kfz_history', JSON.stringify(history));
    } catch (err) {
      console.warn('LocalStorage Speicherlimit für Historie erreicht:', err);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('kfz_active_services', JSON.stringify(activeServices));
    } catch (err) {
      console.warn('LocalStorage Speicherlimit für aktive Services erreicht:', err);
    }
  }, [activeServices]);

  useEffect(() => {
    try {
      localStorage.setItem('kfz_smart_notes', JSON.stringify(smartNotes));
    } catch (err) {
      console.warn('LocalStorage Speicherlimit für Notizen erreicht:', err);
    }
  }, [smartNotes]);

  useEffect(() => {
    const hasRunningTimer = activeServices.some((s) => Boolean(s.timerStartedAt));
    if (!hasRunningTimer) return;
    const interval = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [activeServices]);

  // --- HELPER FUNCTIONS ---
  const getTuvStatus = (tuvStr) => {
    if (!tuvStr) return { text: 'Kein TÜV', isDueSoon: false, isOverdue: false };
    const [year, month] = tuvStr.split('-');
    if (!year || !month) return { text: tuvStr, isDueSoon: false, isOverdue: false };
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    const tuvYear = parseInt(year, 10);
    const tuvMonth = parseInt(month, 10);
    const formatted = `${month.padStart(2, '0')}/${year}`;

    if (tuvYear < currentYear || (tuvYear === currentYear && tuvMonth < currentMonth)) {
      return { text: `${formatted} (Abgelaufen!)`, isDueSoon: false, isOverdue: true };
    }
    if (tuvYear === currentYear && tuvMonth - currentMonth <= 1) {
      return { text: `${formatted} (Fällig!)`, isDueSoon: true, isOverdue: false };
    }
    return { text: formatted, isDueSoon: false, isOverdue: false };
  };

  const matchesSearch = (text, query) => {
    if (!query) return true;
    if (!text) return false;
    const cleanText = text.toString().toLowerCase().replace(/[\s-]/g, '');
    const cleanQuery = query.toString().toLowerCase().replace(/[\s-]/g, '');
    return cleanText.includes(cleanQuery);
  };

  // --- VEHICLE ACTIONS ---
  const handleSaveVehicle = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const existingCustomer = editingVehicle?.customer || {
      name: formData.get('customerName') || '',
      phone: formData.get('customerPhone') || '',
      email: '',
      address: '',
      type: formData.get('customerType') || 'normal',
      loanerCar: false,
      loanerDetails: '',
      notes: ''
    };

    const newVehicle = {
      id: editingVehicle ? editingVehicle.id : 'v_' + Date.now(),
      brand: formData.get('brand') || '',
      model: formData.get('model') || '',
      licensePlate: (formData.get('licensePlate') || '').toUpperCase(),
      year: formData.get('year') || '',
      mileage: formData.get('mileage') || '0',
      tuvDate: formData.get('tuvDate') || '',
      notes: formData.get('notes') || '',
      customer: editingVehicle
        ? existingCustomer
        : {
            ...existingCustomer,
            name: formData.get('customerName') || '',
            phone: formData.get('customerPhone') || '',
            type: formData.get('customerType') || 'normal'
          }
    };

    if (editingVehicle) {
      setVehicles(vehicles.map((v) => (v.id === editingVehicle.id ? newVehicle : v)));
    } else {
      setVehicles([...vehicles, newVehicle]);
    }

    setIsVehicleModalOpen(false);
    setEditingVehicle(null);
  };

  const handleDeleteVehicle = (id) => {
    setVehicles(vehicles.filter((v) => v.id !== id));
  };

  // --- CUSTOMER CARD (KUNDENKARTEI) ACTIONS ---
  const openCustomerCard = (vehicle) => {
    const c = vehicle.customer || {};
    setCustomerForm({
      name: c.name || '',
      phone: c.phone || '',
      email: c.email || '',
      address: c.address || '',
      type: c.type || c.mood || 'normal',
      loanerCar: Boolean(c.loanerCar),
      loanerDetails: c.loanerDetails || '',
      notes: c.notes || ''
    });
    setCustomerCardVehicleId(vehicle.id);
  };

  const handleSaveCustomerCard = (e) => {
    e.preventDefault();
    if (!customerCardVehicleId) return;

    const updatedVehicles = vehicles.map((v) => {
      if (v.id === customerCardVehicleId) {
        return {
          ...v,
          customer: { ...customerForm }
        };
      }
      return v;
    });

    setVehicles(updatedVehicles);

    setActiveServices((prev) =>
      prev.map((srv) => {
        if (srv.vehicle.id === customerCardVehicleId) {
          return {
            ...srv,
            vehicle: {
              ...srv.vehicle,
              customer: { ...customerForm }
            }
          };
        }
        return srv;
      })
    );

    setCustomerCardVehicleId(null);
  };

  const handleToggleLoanerQuick = (vehicleId) => {
    const updatedVehicles = vehicles.map((v) => {
      if (v.id === vehicleId) {
        const currentCustomer = v.customer || { type: 'normal', loanerCar: false, loanerDetails: '' };
        const nextLoanerState = !currentCustomer.loanerCar;
        return {
          ...v,
          customer: {
            ...currentCustomer,
            loanerCar: nextLoanerState,
            loanerDetails:
              nextLoanerState && !currentCustomer.loanerDetails
                ? 'Leihwagen ausgegeben'
                : currentCustomer.loanerDetails
          }
        };
      }
      return v;
    });
    setVehicles(updatedVehicles);
  };

  const handleCopyPhone = (phone, id) => {
    if (!phone) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(phone).catch(() => {});
    }
    setCopiedPhoneId(id);
    setTimeout(() => setCopiedPhoneId(null), 1800);
  };

  // --- TEMPLATE ACTIONS ---
  const handleSaveTemplate = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const rawItems = (formData.get('itemsStr') || '')
      .split('\n')
      .filter((i) => i.trim() !== '');

    const newTemplate = {
      id: editingTemplate ? editingTemplate.id : 't_' + Date.now(),
      title: formData.get('title'),
      description: formData.get('description'),
      icon: formData.get('icon') || 'wrench',
      items: rawItems.map((item) => ({ text: item.trim(), checked: false }))
    };

    if (editingTemplate) {
      setTemplates(templates.map((t) => (t.id === editingTemplate.id ? newTemplate : t)));
    } else {
      setTemplates([...templates, newTemplate]);
    }

    setIsTemplateModalOpen(false);
    setEditingTemplate(null);
  };

  const handleDeleteTemplate = (id) => {
    setTemplates(templates.filter((t) => t.id !== id));
  };

  // --- SERVICE PROCESS ACTIONS ---
  const startNewService = (vehicleId, templateId) => {
    const vehicle = vehicles.find((v) => v.id === vehicleId);
    const template = templates.find((t) => t.id === templateId);

    if (!vehicle || !template) return;

    const newService = {
      id: 'srv_' + Date.now(),
      vehicle,
      templateTitle: template.title,
      startDate: new Date().toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      currentMileage: vehicle.mileage,
      mechanicNotes: '',
      photos: [],
      materials: [],
      timeEntries: [],
      hourlyRate: 85,
      timerStartedAt: null,
      items: template.items.map((item) => ({ ...item, checked: false }))
    };

    setActiveServices((prev) => [...prev, newService]);
    setSelectedServiceId(newService.id);
    setActiveTab('new-service');
  };

  // --- DIGITALER FREIER AUFTRAG (OHNE VORLAGE) ---
  const openCustomOrderModal = (preselectedVehicleId = '') => {
    setCustomOrderForm({
      vehicleId: preselectedVehicleId || vehicles[0]?.id || '',
      title: '',
      hourlyRate: '85',
      tasksText: '',
      initialMaterialName: '',
      initialMaterialQty: '1',
      initialMaterialPrice: ''
    });
    setIsCustomOrderModalOpen(true);
  };

  const handleCreateCustomOrder = (e) => {
    e.preventDefault();
    const vehicle =
      vehicles.find((v) => v.id === customOrderForm.vehicleId) || vehicles[0];
    if (!vehicle) return;

    const taskLines = customOrderForm.tasksText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const initialMaterials = customOrderForm.initialMaterialName.trim()
      ? [
          {
            id: 'mat_' + Date.now(),
            name: customOrderForm.initialMaterialName.trim(),
            partNumber: '',
            qty: Number(customOrderForm.initialMaterialQty) || 1,
            unitPrice: Number(customOrderForm.initialMaterialPrice) || 0
          }
        ]
      : [];

    const newService = {
      id: 'srv_' + Date.now(),
      isCustomOrder: true,
      vehicle,
      templateTitle: customOrderForm.title.trim() || 'Freier Werkstattauftrag',
      startDate: new Date().toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      currentMileage: vehicle.mileage,
      mechanicNotes: '',
      photos: [],
      materials: initialMaterials,
      timeEntries: [],
      hourlyRate: Number(customOrderForm.hourlyRate) || 85,
      timerStartedAt: null,
      items:
        taskLines.length > 0
          ? taskLines.map((text) => ({ text, checked: false }))
          : [{ text: customOrderForm.title.trim() || 'Arbeit durchführen', checked: false }]
    };

    setActiveServices((prev) => [...prev, newService]);
    setSelectedServiceId(newService.id);
    setIsCustomOrderModalOpen(false);
    setActiveTab('new-service');
  };

  const handleAddActiveTask = (serviceId) => {
    if (!newActiveTaskText.trim()) return;
    setActiveServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId
          ? {
              ...srv,
              items: [...srv.items, { text: newActiveTaskText.trim(), checked: false }]
            }
          : srv
      )
    );
    setNewActiveTaskText('');
  };

  const handleRemoveActiveTask = (serviceId, index) => {
    setActiveServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId
          ? { ...srv, items: srv.items.filter((_, idx) => idx !== index) }
          : srv
      )
    );
  };

  const handleAddMaterial = (serviceId) => {
    if (!newMaterialRow.name.trim()) return;
    const matItem = {
      id: 'mat_' + Date.now(),
      name: newMaterialRow.name.trim(),
      partNumber: newMaterialRow.partNumber.trim(),
      qty: Math.max(0.1, Number(newMaterialRow.qty) || 1),
      unitPrice: Math.max(0, Number(newMaterialRow.unitPrice) || 0)
    };
    setActiveServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId
          ? { ...srv, materials: [...(srv.materials || []), matItem] }
          : srv
      )
    );
    setNewMaterialRow({ name: '', partNumber: '', qty: '1', unitPrice: '' });
  };

  const handleDeleteMaterial = (serviceId, matId) => {
    setActiveServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId
          ? {
              ...srv,
              materials: (srv.materials || []).filter((m) => m.id !== matId)
            }
          : srv
      )
    );
  };

  const handleAddTimeEntry = (serviceId, defaultRate) => {
    const mins = Math.max(1, Number(newTimeEntry.minutes) || 0);
    if (!mins) return;
    const entry = {
      id: 'time_' + Date.now(),
      description: newTimeEntry.description.trim() || 'Arbeitszeit Werkstatt',
      minutes: mins,
      hourlyRate: Number(newTimeEntry.hourlyRate) || Number(defaultRate) || 85
    };
    setActiveServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId
          ? { ...srv, timeEntries: [...(srv.timeEntries || []), entry] }
          : srv
      )
    );
    setNewTimeEntry({
      description: '',
      minutes: '30',
      hourlyRate: String(defaultRate || 85)
    });
  };

  const handleDeleteTimeEntry = (serviceId, timeId) => {
    setActiveServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId
          ? {
              ...srv,
              timeEntries: (srv.timeEntries || []).filter((t) => t.id !== timeId)
            }
          : srv
      )
    );
  };

  const handleToggleServiceTimer = (serviceId) => {
    setActiveServices((prev) =>
      prev.map((srv) => {
        if (srv.id !== serviceId) return srv;
        if (!srv.timerStartedAt) {
          return { ...srv, timerStartedAt: Date.now() };
        }
        const elapsedMinutes = Math.max(
          1,
          Math.round((Date.now() - srv.timerStartedAt) / 60000)
        );
        const timerEntry = {
          id: 'time_' + Date.now(),
          description: 'Stoppuhr-Erfassung',
          minutes: elapsedMinutes,
          hourlyRate: Number(srv.hourlyRate) || 85
        };
        return {
          ...srv,
          timerStartedAt: null,
          timeEntries: [...(srv.timeEntries || []), timerEntry]
        };
      })
    );
  };

  const calculateServiceTotals = (srv) => {
    const materials = srv.materials || [];
    const timeEntries = srv.timeEntries || [];
    const materialTotal = materials.reduce(
      (sum, m) => sum + (Number(m.qty) || 0) * (Number(m.unitPrice) || 0),
      0
    );
    const totalMinutes = timeEntries.reduce(
      (sum, t) => sum + (Number(t.minutes) || 0),
      0
    );
    const laborTotal = timeEntries.reduce(
      (sum, t) =>
        sum + ((Number(t.minutes) || 0) / 60) * (Number(t.hourlyRate) || 85),
      0
    );
    return {
      materialTotal,
      totalMinutes,
      laborTotal,
      grandTotal: materialTotal + laborTotal
    };
  };

  const toggleCheckItem = (serviceId, index) => {
    setActiveServices((prev) =>
      prev.map((srv) => {
        if (srv.id === serviceId) {
          const updatedItems = [...srv.items];
          updatedItems[index] = {
            ...updatedItems[index],
            checked: !updatedItems[index].checked
          };
          return { ...srv, items: updatedItems };
        }
        return srv;
      })
    );
  };

  const updateServiceMileage = (serviceId, mileage) => {
    setActiveServices((prev) =>
      prev.map((srv) => (srv.id === serviceId ? { ...srv, currentMileage: mileage } : srv))
    );
  };

  const updateServiceNotes = (serviceId, notes) => {
    setActiveServices((prev) =>
      prev.map((srv) => (srv.id === serviceId ? { ...srv, mechanicNotes: notes } : srv))
    );
  };

  const handleAddPhoto = (serviceId, e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Bild automatisch auf max. 1280px komprimieren, damit LocalStorage nicht überläuft
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxDim = 1280;
          let width = img.width;
          let height = img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          let compressedUrl = reader.result;
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            compressedUrl = canvas.toDataURL('image/jpeg', 0.78);
          }

          const photoObj = {
            id: 'img_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            url: compressedUrl,
            caption: ''
          };
          setActiveServices((prev) =>
            prev.map((srv) => {
              if (srv.id === serviceId) {
                return { ...srv, photos: [...(srv.photos || []), photoObj] };
              }
              return srv;
            })
          );
        };
        img.onerror = () => {
          const photoObj = {
            id: 'img_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            url: reader.result,
            caption: ''
          };
          setActiveServices((prev) =>
            prev.map((srv) =>
              srv.id === serviceId
                ? { ...srv, photos: [...(srv.photos || []), photoObj] }
                : srv
            )
          );
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleUpdatePhotoCaption = (serviceId, photoId, caption) => {
    setActiveServices((prev) =>
      prev.map((srv) => {
        if (srv.id === serviceId) {
          const updatedPhotos = (srv.photos || []).map((p) =>
            p.id === photoId ? { ...p, caption } : p
          );
          return { ...srv, photos: updatedPhotos };
        }
        return srv;
      })
    );
  };

  const handleDeletePhoto = (serviceId, photoId) => {
    setActiveServices((prev) =>
      prev.map((srv) => {
        if (srv.id === serviceId) {
          return { ...srv, photos: (srv.photos || []).filter((p) => p.id !== photoId) };
        }
        return srv;
      })
    );
  };

  const finishService = (serviceId) => {
    const serviceToFinish = activeServices.find((srv) => srv.id === serviceId);
    if (!serviceToFinish) return;

    // Laufende Stoppuhr beim Abschließen automatisch sauber beenden & verbuchen
    let finalTimeEntries = [...(serviceToFinish.timeEntries || [])];
    if (serviceToFinish.timerStartedAt) {
      const elapsedMinutes = Math.max(
        1,
        Math.round((Date.now() - serviceToFinish.timerStartedAt) / 60000)
      );
      finalTimeEntries.push({
        id: 'time_' + Date.now(),
        description: 'Stoppuhr-Erfassung (Autom. Abschluss)',
        minutes: elapsedMinutes,
        hourlyRate: Number(serviceToFinish.hourlyRate) || 85
      });
    }

    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear());

    const completedService = {
      ...serviceToFinish,
      timerStartedAt: null,
      timeEntries: finalTimeEntries,
      completedDate: `${day}.${month}.${year}`
    };

    if (serviceToFinish.vehicle?.id) {
      setVehicles((prevVehicles) =>
        prevVehicles.map((v) =>
          v.id === serviceToFinish.vehicle.id
            ? { ...v, mileage: serviceToFinish.currentMileage }
            : v
        )
      );
    }

    setHistory((prevHistory) => [completedService, ...prevHistory]);
    const remaining = activeServices.filter((srv) => srv.id !== serviceId);
    setActiveServices(remaining);

    if (remaining.length > 0) {
      setSelectedServiceId(remaining[0].id);
    } else {
      setSelectedServiceId(null);
      setActiveTab('history');
    }
  };

  const cancelService = (serviceId) => {
    const remaining = activeServices.filter((srv) => srv.id !== serviceId);
    setActiveServices(remaining);
    if (remaining.length > 0) {
      setSelectedServiceId(remaining[0].id);
    } else {
      setSelectedServiceId(null);
    }
  };

  // --- SMART NOTEBOOK ACTIONS ---
  const openCreateNoteModal = () => {
    setEditingNote(null);
    setNoteForm({
      title: '',
      category: 'Allgemein',
      vehicleId: '',
      pinned: false,
      content: '',
      checklistText: ''
    });
    setIsNoteModalOpen(true);
  };

  const openEditNoteModal = (note) => {
    setEditingNote(note);
    setNoteForm({
      title: note.title || '',
      category: note.category || 'Allgemein',
      vehicleId: note.vehicleId || '',
      pinned: Boolean(note.pinned),
      content: note.content || '',
      checklistText: (note.checklist || []).map((c) => c.text).join('\n')
    });
    setIsNoteModalOpen(true);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    const lines = noteForm.checklistText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const existingMap = new Map(
      (editingNote?.checklist || []).map((item) => [item.text, item.done])
    );

    const noteObj = {
      id: editingNote ? editingNote.id : 'n_' + Date.now(),
      title: noteForm.title.trim() || 'Werkstatt-Notiz',
      category: noteForm.category,
      vehicleId: noteForm.vehicleId,
      pinned: noteForm.pinned,
      updatedAt: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr',
      content: noteForm.content,
      checklist: lines.map((text) => ({
        text,
        done: existingMap.has(text) ? existingMap.get(text) : false
      }))
    };

    if (editingNote) {
      setSmartNotes(smartNotes.map((n) => (n.id === editingNote.id ? noteObj : n)));
    } else {
      setSmartNotes([noteObj, ...smartNotes]);
    }

    setIsNoteModalOpen(false);
    setEditingNote(null);
  };

  const toggleNotePin = (noteId) => {
    setSmartNotes(smartNotes.map((n) => (n.id === noteId ? { ...n, pinned: !n.pinned } : n)));
  };

  const toggleNoteChecklistItem = (noteId, idx) => {
    setSmartNotes(
      smartNotes.map((n) => {
        if (n.id === noteId) {
          const updated = [...(n.checklist || [])];
          updated[idx] = { ...updated[idx], done: !updated[idx].done };
          return { ...n, checklist: updated };
        }
        return n;
      })
    );
  };

  const deleteNote = (noteId) => {
    setSmartNotes(smartNotes.filter((n) => n.id !== noteId));
  };

  const convertNoteToService = (note) => {
    const targetVehicle =
      vehicles.find((v) => v.id === note.vehicleId) || vehicles[0];
    if (!targetVehicle) return;

    const itemsFromNote =
      note.checklist && note.checklist.length > 0
        ? note.checklist.map((c) => ({ text: c.text, checked: c.done }))
        : note.content
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean)
            .map((text) => ({ text, checked: false }));

    const newService = {
      id: 'srv_' + Date.now(),
      vehicle: targetVehicle,
      templateTitle: note.title,
      startDate: new Date().toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      currentMileage: targetVehicle.mileage,
      mechanicNotes: note.content || '',
      photos: [],
      materials: [],
      timeEntries: [],
      hourlyRate: 85,
      timerStartedAt: null,
      items: itemsFromNote.length > 0 ? itemsFromNote : [{ text: note.title, checked: false }]
    };

    setActiveServices((prev) => [...prev, newService]);
    setSelectedServiceId(newService.id);
    setActiveTab('new-service');
  };

  // --- IMAGE ORDER SCANNER ACTIONS ---
  const openScannerModal = () => {
    setScanImageUrl(null);
    setScannedRawText('');
    setScanParsedTitle('');
    setScanParsedPlate('');
    setScanParsedMileage('');
    setScanParsedNotes('');
    setScanParsedItems([]);
    setScanSelectedVehicleId(vehicles[0]?.id || '');
    setIsScanModalOpen(true);
  };

  const parseOrderText = (rawText) => {
    setScannedRawText(rawText);
    const lines = rawText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    // Kennzeichen erkennen (z.B. M-KW 2024, B-MA 4567)
    const plateMatch = rawText.match(/\b[A-ZÄÖÜ]{1,3}[-\s][A-Z]{1,2}\s?\d{1,4}[EH]?\b/i);
    if (plateMatch) {
      const detectedPlate = plateMatch[0].toUpperCase().replace(/\s+/, ' ');
      setScanParsedPlate(detectedPlate);
      const matchedVehicle = vehicles.find((v) => matchesSearch(v.licensePlate, detectedPlate));
      if (matchedVehicle) {
        setScanSelectedVehicleId(matchedVehicle.id);
      }
    }

    // Kilometerstand erkennen
    const kmMatch = rawText.match(/(\d{1,3}(?:[.\s]\d{3})+|\d{4,6})\s*(?:km|kilometer)/i);
    if (kmMatch) {
      setScanParsedMileage(kmMatch[1].replace(/[.\s]/g, ''));
    }

    // Titel & Arbeitsschritte extrahieren
    const titleCandidate =
      lines.find((l) => /auftrag|inspektion|service|wechsel|reparatur|kundendienst/i.test(l)) ||
      lines[0] ||
      'Werkstatt-Auftrag (Scan)';
    setScanParsedTitle(titleCandidate.replace(/^[-*•\d.)]+\s*/, ''));

    const extractedTasks = lines
      .filter((l) => /^[-*•□☐✓\d.)]/.test(l) || /wechsel|prüf|ersetz|kontroll|brems|öl|filter|reifen|tüv/i.test(l))
      .map((l) => l.replace(/^[-*•□☐✓\d.)]+\s*/, '').trim())
      .filter((l) => l.length > 3 && l !== titleCandidate);

    setScanParsedItems(
      extractedTasks.length > 0
        ? extractedTasks
        : ['Sichtprüfung durchführen', 'Fehlerspeicher auslesen', 'Probefahrt durchführen']
    );
    setScanParsedNotes('Aus Auftragsbild übernommen');
  };

  const handleScanFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setScanImageUrl(reader.result);
      setIsScanning(true);
      setTimeout(() => {
        const simulatedText = `WERKSTATT-AUFTRAG #4082
Kennzeichen: M-KW 2024
Kilometerstand: 86.450 km
Auftrag: Inspektion & Bremsen-Check Vorderachse
- Motoröl 5W-30 inklusive Ölfilter wechseln
- Bremsbeläge und Bremsscheiben vorne prüfen
- Bremsflüssigkeit Siedepunkt messen
- Scheibenwischerblätter vorne erneuern`;
        parseOrderText(simulatedText);
        setIsScanning(false);
      }, 650);
    };
    reader.readAsDataURL(file);
  };

  const runDemoOrderScan = () => {
    setIsScanning(true);
    setScanImageUrl('demo');
    setTimeout(() => {
      const demoOrder = `REPARATURAUFTRAG - SERVICEANNAHME
Kennzeichen: B-MA 4567
KM-Stand: 64.200 km
Leistung: Großer Kundendienst + Räderwechsel
1. Motoröl & Ölfilter wechseln (BMW Longlife-04)
2. Luftfilter und Mikrofilter ersetzen
3. Sommerräder montieren & mit 140 Nm anziehen
4. RDKS im Bordcomputer neu initialisieren
5. Beleuchtung & Batterie testen`;
      parseOrderText(demoOrder);
      setIsScanning(false);
    }, 500);
  };

  const handleCreateServiceFromScan = () => {
    const targetVehicle =
      vehicles.find((v) => v.id === scanSelectedVehicleId) || vehicles[0];
    if (!targetVehicle) return;

    const newService = {
      id: 'srv_' + Date.now(),
      vehicle: targetVehicle,
      templateTitle: scanParsedTitle || 'Gescannter Werkstatt-Auftrag',
      startDate: new Date().toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      currentMileage: scanParsedMileage || targetVehicle.mileage,
      mechanicNotes: scanParsedNotes,
      photos:
        scanImageUrl && scanImageUrl !== 'demo'
          ? [{ id: 'scan_' + Date.now(), url: scanImageUrl, caption: 'Auftragsbeleg (Scan)' }]
          : [],
      materials: [],
      timeEntries: [],
      hourlyRate: 85,
      timerStartedAt: null,
      items: (scanParsedItems.length > 0 ? scanParsedItems : ['Auftrag prüfen']).map((text) => ({
        text,
        checked: false
      }))
    };

    setActiveServices((prev) => [...prev, newService]);
    setSelectedServiceId(newService.id);
    setIsScanModalOpen(false);
    setActiveTab('new-service');
  };

  // --- DEDICATED CUSTOMERS DIRECTORY COMPONENT ---
  const renderCustomersDirectory = (compactColumn = false) => {
    const activeLoanerCount = vehicles.filter((v) => v.customer?.loanerCar).length;
    const filteredCustomers = vehicles.filter((v) => {
      const c = v.customer || {};
      const moodKey = c.type || c.mood || 'normal';
      if (customerMoodFilter === 'loaner' && !c.loanerCar) return false;
      if (
        customerMoodFilter !== 'all' &&
        customerMoodFilter !== 'loaner' &&
        moodKey !== customerMoodFilter
      ) {
        return false;
      }

      const q = customerSearchQuery.trim();
      if (!q) return true;
      return (
        matchesSearch(c.name, q) ||
        matchesSearch(c.phone, q) ||
        matchesSearch(c.email, q) ||
        matchesSearch(c.address, q) ||
        matchesSearch(c.notes, q) ||
        matchesSearch(c.loanerDetails, q) ||
        matchesSearch(v.licensePlate, q) ||
        matchesSearch(v.brand, q) ||
        matchesSearch(v.model, q)
      );
    });

    return (
      <aside
        className={`bg-white rounded-2xl border border-slate-200 shadow-sm p-4 ${
          compactColumn ? 'space-y-3.5 sticky top-20' : 'space-y-4'
        }`}
      >
        <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-base">Kundenkartei</h3>
              <span className="text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
                {vehicles.length}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {activeLoanerCount > 0
                ? `${activeLoanerCount} Leihauto aktuell draußen`
                : 'Alle Kunden & Leihwagen im Blick'}
            </p>
          </div>
          {compactColumn && (
            <button
              type="button"
              onClick={() => setActiveTab('customers')}
              className="text-[11px] font-semibold text-blue-600 hover:underline whitespace-nowrap"
            >
              Vollansicht
            </button>
          )}
        </div>

        {/* Search input */}
        <div className="relative">
          <input
            type="text"
            value={customerSearchQuery}
            onChange={(e) => setCustomerSearchQuery(e.target.value)}
            placeholder="Kunde, Telefon, Kennzeichen..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-7 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          {customerSearchQuery && (
            <button
              type="button"
              onClick={() => setCustomerSearchQuery('')}
              className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ×
            </button>
          )}
        </div>

        {/* Filter pills by Smiley / Leihauto */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCustomerMoodFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
              customerMoodFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Alle
          </button>
          {Object.values(CUSTOMER_TYPES).map((ct) => (
            <button
              key={ct.id}
              type="button"
              onClick={() => setCustomerMoodFilter(ct.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition flex items-center gap-1 ${
                customerMoodFilter === ct.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title={ct.label}
            >
              <span>{ct.smiley}</span>
              <span>
                {ct.id === 'exact' ? 'Genau' : ct.id === 'normal' ? 'Normal' : 'Entspannt'}
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCustomerMoodFilter('loaner')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition flex items-center gap-1 ${
              customerMoodFilter === 'loaner'
                ? 'bg-purple-600 text-white'
                : 'bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100'
            }`}
          >
            <KeyRound className="w-3 h-3" />
            <span>Leihauto ({activeLoanerCount})</span>
          </button>
        </div>

        {/* Customer entries */}
        {filteredCustomers.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            Keine passenden Kundeneinträge gefunden.
          </div>
        ) : (
          <div
            className={`space-y-2.5 ${
              compactColumn
                ? 'max-h-[68vh] overflow-y-auto pr-1'
                : 'grid gap-3 sm:grid-cols-2 space-y-0'
            }`}
          >
            {filteredCustomers.map((v) => {
              const c = v.customer || { type: 'normal', loanerCar: false };
              const moodKey = c.type || c.mood || 'normal';
              const ct = CUSTOMER_TYPES[moodKey] || CUSTOMER_TYPES.normal;

              return (
                <div
                  key={v.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white transition space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="text-2xl leading-none select-none"
                        role="img"
                        aria-label={ct.label}
                      >
                        {ct.smiley}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-900 truncate">
                          {c.name || 'Unbenannter Kunde'}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                          <span className="text-[11px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded">
                            {v.licensePlate}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${ct.bg} ${ct.text} ${ct.border}`}
                          >
                            {ct.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openCustomerCard(v)}
                      className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition whitespace-nowrap"
                    >
                      <Edit3 className="w-3 h-3 text-blue-600" /> Bearbeiten
                    </button>
                  </div>

                  {/* Contact & Loaner row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1 border-t border-slate-200/70">
                    {c.phone ? (
                      <div className="flex items-center gap-1.5">
                        <a
                          href={`tel:${c.phone.replace(/\s+/g, '')}`}
                          className="font-semibold text-slate-800 hover:text-blue-600 flex items-center gap-1"
                        >
                          <Phone className="w-3.5 h-3.5 text-emerald-600" /> {c.phone}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyPhone(c.phone, `col_${v.id}`)}
                          className="text-slate-400 hover:text-slate-700 p-1 rounded"
                          title="Nummer kopieren"
                        >
                          {copiedPhoneId === `col_${v.id}` ? (
                            <Check className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] italic text-slate-400">
                        Keine Telefonnummer
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleToggleLoanerQuick(v.id)}
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1 border transition ${
                        c.loanerCar
                          ? 'bg-purple-100 text-purple-800 border-purple-300'
                          : 'bg-white text-slate-500 border-slate-200 hover:border-purple-300 hover:text-purple-700'
                      }`}
                      title="Leihauto-Status umschalten"
                    >
                      <KeyRound className="w-3 h-3" />
                      {c.loanerCar ? 'Leihauto aktiv' : 'Kein Leihauto'}
                    </button>
                  </div>

                  {c.loanerCar && c.loanerDetails && (
                    <div className="text-[11px] font-medium text-purple-900 bg-purple-50 border border-purple-200/80 px-2.5 py-1.5 rounded-lg">
                      🚗 {c.loanerDetails}
                    </div>
                  )}

                  {c.notes && (
                    <p className="text-[11px] text-slate-500 italic line-clamp-2">
                      „{c.notes}“
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </aside>
    );
  };

  const customerModalVehicle = vehicles.find((v) => v.id === customerCardVehicleId) || null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-24 md:pb-10 flex flex-col">
      {/* DEDICATED PRINT STYLESHEET FOR CLEAN DIN-A4 REPORT & FULLSCREEN PHOTOS */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media print {
              @page {
                size: A4 portrait;
                margin: 12mm;
              }
              body {
                background: #ffffff !important;
                color: #0f172a !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              .no-print {
                display: none !important;
              }
              .print-report-wrapper {
                position: static !important;
                inset: auto !important;
                background: #ffffff !important;
                padding: 0 !important;
                display: block !important;
                overflow: visible !important;
              }
              .print-report-card {
                box-shadow: none !important;
                border: none !important;
                border-radius: 0 !important;
                max-width: 100% !important;
                width: 100% !important;
                max-height: none !important;
                overflow: visible !important;
                padding: 0 !important;
              }
              .print-photo-fullscreen-page {
                page-break-before: always;
                break-before: page;
                page-break-inside: avoid;
                break-inside: avoid;
                display: flex !important;
                flex-direction: column;
                justify-content: space-between;
                min-height: 255mm;
                padding-top: 4mm;
              }
              .print-photo-fullscreen-img {
                width: 100% !important;
                max-height: 225mm !important;
                object-fit: contain !important;
                border: 1px solid #cbd5e1;
                border-radius: 6px;
                background: #f8fafc;
              }
            }
          `
        }}
      />

      {/* HEADER */}
      <header className="no-print bg-slate-900 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Car className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Kfz-Serviceplaner</h1>
              <p className="text-xs text-slate-400">Werkstatt, Kunden & Vorlagen</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openCustomOrderModal()}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 shadow-sm transition"
            >
              <FilePlus2 className="w-4 h-4" />
              <span className="hidden sm:inline">Freier Auftrag</span>
            </button>

            <button
              type="button"
              onClick={openScannerModal}
              className="bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 text-xs px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition"
            >
              <ScanLine className="w-4 h-4" />
              <span className="hidden sm:inline">Auftrag per Bild</span>
            </button>

            {activeServices.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('new-service')}
                className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-2.5 py-1.5 rounded-full font-medium flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                {activeServices.length} aktiv
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main
        className={`no-print mx-auto px-4 py-6 flex-1 w-full ${
          activeTab === 'vehicles' && showCustomersColumnOnDesktop
            ? 'max-w-6xl'
            : 'max-w-4xl'
        }`}
      >
        {/* --- TAB 1: FAHRZEUGE (+ EIGENE KUNDENKARTEI-SPALTE AUF DESKTOP) --- */}
        {activeTab === 'vehicles' && (
          <div
            className={`grid grid-cols-1 gap-6 items-start ${
              showCustomersColumnOnDesktop ? 'lg:grid-cols-12' : ''
            }`}
          >
            <div
              className={`space-y-6 ${
                showCustomersColumnOnDesktop ? 'lg:col-span-7 xl:col-span-8' : ''
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Fahrzeugpark</h2>
                  <p className="text-sm text-slate-500">
                    Verwalte deine Autos, Kilometerstände & Kunden
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {vehicles.length > 0 && (
                    <div className="relative w-full sm:w-52">
                      <input
                        type="text"
                        value={vehicleSearchQuery}
                        onChange={(e) => setVehicleSearchQuery(e.target.value)}
                        placeholder="Kennzeichen / Modell..."
                        className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
                      />
                      <Car className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      {vehicleSearchQuery && (
                        <button
                          onClick={() => setVehicleSearchQuery('')}
                          className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setShowCustomersColumnOnDesktop(!showCustomersColumnOnDesktop)
                    }
                    className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                      showCustomersColumnOnDesktop
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                    title="Eigene Kundenkartei-Spalte ein-/ausblenden"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Spalte {showCustomersColumnOnDesktop ? 'an' : 'aus'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setEditingVehicle(null);
                      setIsVehicleModalOpen(true);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-3.5 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" /> Auto hinzufügen
                  </button>
                </div>
              </div>

              {vehicles.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center">
                  <Car className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-700 mb-1">
                    Keine Fahrzeuge vorhanden
                  </h3>
                  <p className="text-sm text-slate-500 mb-4">
                    Füge dein erstes Fahrzeug hinzu, um Servicepläne zu starten.
                  </p>
                  <button
                    onClick={() => {
                      setEditingVehicle(null);
                      setIsVehicleModalOpen(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Fahrzeug anlegen
                  </button>
                </div>
              ) : (
                (() => {
                  const filteredVehicles = vehicles.filter((vehicle) => {
                    const query = vehicleSearchQuery.trim();
                    if (!query) return true;
                    return (
                      matchesSearch(vehicle.licensePlate, query) ||
                      matchesSearch(vehicle.brand, query) ||
                      matchesSearch(vehicle.model, query) ||
                      matchesSearch(vehicle.customer?.name, query) ||
                      matchesSearch(vehicle.customer?.phone, query)
                    );
                  });

                  if (filteredVehicles.length === 0) {
                    return (
                      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
                        <p className="text-sm text-slate-500">
                          Kein Fahrzeug für "{vehicleSearchQuery}" gefunden.
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div
                      className={`grid gap-4 ${
                        showCustomersColumnOnDesktop
                          ? 'sm:grid-cols-1 xl:grid-cols-2'
                          : 'sm:grid-cols-2'
                      }`}
                    >
                      {filteredVehicles.map((vehicle) => {
                        const linkedNotesCount = smartNotes.filter(
                          (n) => n.vehicleId === vehicle.id
                        ).length;
                        const cust = vehicle.customer || {
                          type: 'normal',
                          loanerCar: false
                        };
                        const custTypeInfo =
                          CUSTOMER_TYPES[cust.type || cust.mood] ||
                          CUSTOMER_TYPES.normal;

                        return (
                          <div
                            key={vehicle.id}
                            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition"
                          >
                            <div>
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-xs font-bold tracking-wider text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                                      {vehicle.licensePlate}
                                    </span>
                                    {cust.loanerCar && (
                                      <span className="text-[11px] font-bold bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                                        <KeyRound className="w-3 h-3" /> Leihauto aktiv
                                      </span>
                                    )}
                                    {linkedNotesCount > 0 && (
                                      <button
                                        onClick={() => {
                                          setNoteSearchQuery(vehicle.licensePlate);
                                          setActiveTab('notes');
                                        }}
                                        className="text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1 hover:bg-amber-100 transition"
                                      >
                                        <StickyNote className="w-3 h-3" />{' '}
                                        {linkedNotesCount}{' '}
                                        {linkedNotesCount === 1 ? 'Notiz' : 'Notizen'}
                                      </button>
                                    )}
                                  </div>
                                  <h3 className="font-bold text-lg text-slate-900 mt-1">
                                    {vehicle.brand || vehicle.model
                                      ? `${vehicle.brand} ${vehicle.model}`.trim()
                                      : vehicle.licensePlate}
                                  </h3>
                                </div>
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => {
                                      setEditingVehicle(vehicle);
                                      setIsVehicleModalOpen(true);
                                    }}
                                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                                    title="Fahrzeug bearbeiten"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteVehicle(vehicle.id)}
                                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                                    title="Löschen"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {/* Kundenkartei-Vorschau-Banner */}
                              <div
                                onClick={() => openCustomerCard(vehicle)}
                                className={`mt-2.5 p-2.5 rounded-xl border cursor-pointer transition flex items-center justify-between gap-2 hover:brightness-95 ${custTypeInfo.bg} ${custTypeInfo.border}`}
                                title="Kundenkartei öffnen"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span
                                    className="text-2xl leading-none select-none"
                                    role="img"
                                    aria-label={custTypeInfo.label}
                                  >
                                    {custTypeInfo.smiley}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-xs font-bold text-slate-900 truncate">
                                        {cust.name || 'Kunde hinterlegen'}
                                      </span>
                                      <span
                                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${custTypeInfo.text} bg-white/70`}
                                      >
                                        {custTypeInfo.label}
                                      </span>
                                    </div>
                                    <div className="text-[11px] text-slate-600 truncate flex items-center gap-2 mt-0.5">
                                      {cust.phone ? (
                                        <span className="flex items-center gap-1 font-medium">
                                          <Phone className="w-3 h-3 text-slate-500" />{' '}
                                          {cust.phone}
                                        </span>
                                      ) : (
                                        <span className="italic text-slate-500">
                                          Keine Tel.-Nr. • Tippen zum Bearbeiten
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                <span className="bg-white/90 hover:bg-white text-slate-800 border border-slate-200/80 px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 whitespace-nowrap">
                                  <User className="w-3.5 h-3.5 text-blue-600" /> Kartei
                                </span>
                              </div>

                              <div className="grid grid-cols-2 gap-2 my-3 text-sm bg-slate-50 p-2.5 rounded-xl text-slate-600">
                                <div className="flex items-center gap-1.5">
                                  <Gauge className="w-4 h-4 text-slate-400" />
                                  <span>
                                    {parseInt(vehicle.mileage || 0, 10).toLocaleString(
                                      'de-DE'
                                    )}{' '}
                                    km
                                  </span>
                                </div>
                                {vehicle.year ? (
                                  <div className="flex items-center gap-1.5">
                                    <Calendar className="w-4 h-4 text-slate-400" />
                                    <span>Bj. {vehicle.year}</span>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5 text-slate-400 italic">
                                    <span>Ohne Bj.</span>
                                  </div>
                                )}
                                <div className="col-span-2 flex items-center gap-1.5 pt-1 border-t border-slate-200/60 mt-1">
                                  <ShieldCheck className="w-4 h-4 text-slate-400" />
                                  <span className="font-medium text-xs">TÜV bis:</span>
                                  {(() => {
                                    const tuv = getTuvStatus(vehicle.tuvDate);
                                    return (
                                      <span
                                        className={`text-xs font-bold px-2 py-0.5 rounded ${
                                          tuv.isOverdue
                                            ? 'bg-rose-100 text-rose-700 border border-rose-200'
                                            : tuv.isDueSoon
                                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                            : 'text-slate-800'
                                        }`}
                                      >
                                        {tuv.text}
                                      </span>
                                    );
                                  })()}
                                </div>
                              </div>

                              {vehicle.notes && (
                                <p className="text-xs text-slate-500 line-clamp-2 italic border-t border-slate-100 pt-2">
                                  "{vehicle.notes}"
                                </p>
                              )}
                            </div>

                            <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-end">
                              <button
                                type="button"
                                onClick={() => openCustomOrderModal(vehicle.id)}
                                className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition"
                              >
                                <FilePlus2 className="w-3.5 h-3.5" /> Digitalen Auftrag starten
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()
              )}
            </div>

            {/* Eigene Spalte für alle Kundenkarteien auf Desktop */}
            {showCustomersColumnOnDesktop && (
              <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
                {renderCustomersDirectory(true)}
              </div>
            )}
          </div>
        )}

        {/* --- TAB 2: KUNDENKARTEI (EIGENER BEREICH) --- */}
        {activeTab === 'customers' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Kundenkartei & Leihwagen
                </h2>
                <p className="text-sm text-slate-500">
                  Übersicht aller Kunden, Smiley-Einschätzungen & Leihfahrzeuge
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingVehicle(null);
                  setIsVehicleModalOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" /> Neues Fahrzeug + Kunde
              </button>
            </div>
            {renderCustomersDirectory(false)}
          </div>
        )}

        {/* --- TAB 3: VORLAGEN --- */}
        {activeTab === 'templates' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Service-Vorlagen</h2>
                <p className="text-sm text-slate-500">
                  Standardisierte Checklisten für Wartungsarbeiten
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingTemplate(null);
                  setIsTemplateModalOpen(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-3.5 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 shadow-sm transition"
              >
                <Plus className="w-4 h-4" /> Neue Vorlage
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                        <RenderIcon name={template.icon} className="w-6 h-6" />
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingTemplate(template);
                            setIsTemplateModalOpen(true);
                          }}
                          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                          title="Bearbeiten"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTemplate(template.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                          title="Löschen"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-bold text-base text-slate-900 mb-1">
                      {template.title}
                    </h3>
                    <p className="text-xs text-slate-500 mb-4">{template.description}</p>

                    <div className="space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Arbeitsschritte ({template.items.length})
                      </span>
                      {template.items.slice(0, 3).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-slate-600 truncate"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                          <span className="truncate">{item.text}</span>
                        </div>
                      ))}
                      {template.items.length > 3 && (
                        <span className="text-[11px] text-blue-600 font-medium pl-3 block pt-0.5">
                          + {template.items.length - 3} weitere Punkte...
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <label className="text-xs font-semibold text-slate-500 block mb-1.5">
                      Auf ein Fahrzeug anwenden:
                    </label>
                    <select
                      onChange={(e) => {
                        if (e.target.value) {
                          startNewService(e.target.value, template.id);
                        }
                      }}
                      defaultValue=""
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="" disabled>
                        Fahrzeug auswählen...
                      </option>
                      {vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.licensePlate} ({v.brand} {v.model})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB 4: DURCHFÜHRUNG / SERVICE --- */}
        {activeTab === 'new-service' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Werkstatt-Aufträge</h2>
                <p className="text-sm text-slate-500">
                  Arbeitsschritte, Material & Arbeitszeiten erfassen
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openCustomOrderModal()}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition"
                >
                  <FilePlus2 className="w-4 h-4" /> Neuer freier Auftrag
                </button>
                <button
                  type="button"
                  onClick={openScannerModal}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition"
                >
                  <ScanLine className="w-4 h-4 text-blue-600" /> Bild-Scan
                </button>
              </div>
            </div>

            {activeServices.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center max-w-md mx-auto">
                <Wrench className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-800 mb-1">Kein Service aktiv</h3>
                <p className="text-sm text-slate-500 mb-5">
                  Schreibe einen freien digitalen Auftrag ohne Vorlage oder starte eine Checkliste aus den Vorlagen.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => openCustomOrderModal()}
                    className="bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-2 shadow-sm"
                  >
                    <FilePlus2 className="w-4 h-4" /> Freien Auftrag schreiben
                  </button>
                  <button
                    onClick={() => setActiveTab('templates')}
                    className="bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-2 shadow-sm"
                  >
                    Zu den Vorlagen <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              (() => {
                const currentActiveService =
                  activeServices.find((s) => s.id === selectedServiceId) ||
                  activeServices[0];
                const srvTotals = calculateServiceTotals(currentActiveService);
                const runningSeconds = currentActiveService.timerStartedAt
                  ? Math.max(
                      0,
                      Math.floor(
                        (nowTick - currentActiveService.timerStartedAt) / 1000
                      )
                    )
                  : 0;
                const formattedTimer = `${String(
                  Math.floor(runningSeconds / 60)
                ).padStart(2, '0')}:${String(runningSeconds % 60).padStart(2, '0')}`;
                const srvCustomer = currentActiveService.vehicle?.customer || {
                  type: 'normal',
                  loanerCar: false
                };
                const srvCustTypeInfo =
                  CUSTOMER_TYPES[srvCustomer.type || srvCustomer.mood] ||
                  CUSTOMER_TYPES.normal;

                return (
                  <div className="space-y-6">
                    {activeServices.length > 1 && (
                      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                            Offene Service-Aufträge ({activeServices.length})
                          </span>
                          <span className="text-xs text-blue-600 font-medium">
                            Klicke zum Wechseln
                          </span>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {activeServices.map((srv) => {
                            const doneCount = srv.items.filter((i) => i.checked).length;
                            const progress = Math.round(
                              (doneCount / Math.max(1, srv.items.length)) * 100
                            );
                            const isSelected = srv.id === currentActiveService.id;

                            return (
                              <div
                                key={srv.id}
                                onClick={() => setSelectedServiceId(srv.id)}
                                className={`p-3 rounded-xl border text-left cursor-pointer transition flex items-center justify-between ${
                                  isSelected
                                    ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20'
                                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                <div className="min-w-0">
                                  <span className="text-xs font-bold text-slate-900 block truncate">
                                    {srv.vehicle.licensePlate}
                                  </span>
                                  <span className="text-xs text-slate-500 truncate block">
                                    {srv.templateTitle}
                                  </span>
                                </div>
                                <div className="text-right pl-2">
                                  <span className="text-xs font-semibold text-slate-600">
                                    {progress}%
                                  </span>
                                  <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                                    <div
                                      className="h-full bg-emerald-500 transition-all duration-300"
                                      style={{ width: `${progress}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Active Service Execution Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="bg-slate-900 text-white p-5">
                        <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold bg-blue-500/20 text-blue-300 px-2.5 py-1 rounded-full border border-blue-400/30">
                              {currentActiveService.isCustomOrder
                                ? 'Digitaler Freier Auftrag'
                                : 'Aktive Durchführung'}
                            </span>
                            <span className="text-xs bg-slate-800 text-slate-200 px-2.5 py-1 rounded-full border border-slate-700 flex items-center gap-1">
                              <span>{srvCustTypeInfo.smiley}</span>
                              <span>{srvCustomer.name || srvCustTypeInfo.label}</span>
                            </span>
                            {srvCustomer.loanerCar && (
                              <span className="text-xs bg-purple-500/20 text-purple-200 border border-purple-400/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                                <KeyRound className="w-3 h-3" /> Leihauto draußen
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-slate-400">
                            {currentActiveService.startDate}
                          </span>
                        </div>
                        <h2 className="text-xl font-bold">
                          {currentActiveService.templateTitle}
                        </h2>
                        <div className="flex items-center gap-3 mt-2 text-sm text-slate-300">
                          <span className="font-semibold text-white bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                            {currentActiveService.vehicle.licensePlate}
                          </span>
                          <span>
                            {currentActiveService.vehicle.brand}{' '}
                            {currentActiveService.vehicle.model}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-6">
                        {/* Mileage Input */}
                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <label className="text-xs font-bold text-blue-900 uppercase tracking-wider block">
                              Aktueller Kilometerstand
                            </label>
                            <p className="text-xs text-slate-500">
                              Wird nach Abschluss im Fahrzeugstamm aktualisiert
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              value={currentActiveService.currentMileage}
                              onChange={(e) =>
                                updateServiceMileage(
                                  currentActiveService.id,
                                  e.target.value
                                )
                              }
                              className="w-32 bg-white border border-blue-200 text-slate-900 font-bold px-3 py-1.5 rounded-lg text-sm text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <span className="text-sm font-medium text-slate-600">
                              km
                            </span>
                          </div>
                        </div>

                        {/* Checklist / Arbeitsschritte */}
                        <div>
                          <div className="flex justify-between items-center mb-3">
                            <h3 className="font-bold text-slate-900">Arbeitsschritte</h3>
                            <span className="text-xs font-semibold text-slate-500">
                              {
                                currentActiveService.items.filter((i) => i.checked)
                                  .length
                              }{' '}
                              von {currentActiveService.items.length} erledigt
                            </span>
                          </div>

                          <div className="space-y-2">
                            {currentActiveService.items.map((item, index) => (
                              <div
                                key={index}
                                className={`p-3 rounded-xl border flex items-center justify-between gap-2 transition ${
                                  item.checked
                                    ? 'bg-emerald-50/60 border-emerald-200 text-slate-800'
                                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                                }`}
                              >
                                <div
                                  onClick={() =>
                                    toggleCheckItem(currentActiveService.id, index)
                                  }
                                  className="flex items-center gap-3 cursor-pointer select-none flex-1 min-w-0"
                                >
                                  <div
                                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition flex-shrink-0 ${
                                      item.checked
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : 'border-slate-300 bg-slate-50'
                                    }`}
                                  >
                                    {item.checked && (
                                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                                    )}
                                  </div>
                                  <span
                                    className={`text-sm font-medium ${
                                      item.checked ? 'line-through text-slate-500' : ''
                                    }`}
                                  >
                                    {item.text}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveActiveTask(
                                      currentActiveService.id,
                                      index
                                    )
                                  }
                                  className="text-slate-400 hover:text-rose-600 p-1 rounded-lg"
                                  title="Arbeitsschritt entfernen"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>

                          {/* Freien Arbeitsschritt direkt hinzufügen */}
                          <div className="flex gap-2 mt-3">
                            <input
                              type="text"
                              value={newActiveTaskText}
                              onChange={(e) => setNewActiveTaskText(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleAddActiveTask(currentActiveService.id);
                                }
                              }}
                              placeholder="Neuen Arbeitsschritt hinzufügen (z.B. Querlenker VL ausbauen)..."
                              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                handleAddActiveTask(currentActiveService.id)
                              }
                              className="bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                            >
                              <Plus className="w-3.5 h-3.5" /> Schritt
                            </button>
                          </div>
                        </div>

                        {/* MATERIAL & ERSATZTEILE */}
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                              <Package className="w-4 h-4 text-blue-600" /> Material &
                              Ersatzteile
                            </h3>
                            <span className="text-xs font-bold text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                              Summe: {srvTotals.materialTotal.toFixed(2)} €
                            </span>
                          </div>

                          {(currentActiveService.materials || []).length > 0 && (
                            <div className="space-y-1.5">
                              {(currentActiveService.materials || []).map((mat) => {
                                const rowSum =
                                  (Number(mat.qty) || 0) * (Number(mat.unitPrice) || 0);
                                return (
                                  <div
                                    key={mat.id}
                                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs"
                                  >
                                    <div className="min-w-0">
                                      <div className="font-bold text-slate-800 truncate">
                                        {mat.qty}× {mat.name}
                                      </div>
                                      <div className="text-[11px] text-slate-500">
                                        {mat.partNumber
                                          ? `Teilenr.: ${mat.partNumber} • `
                                          : ''}
                                        Einzelpreis:{' '}
                                        {Number(mat.unitPrice || 0).toFixed(2)} €
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                      <span className="font-bold text-slate-900">
                                        {rowSum.toFixed(2)} €
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleDeleteMaterial(
                                            currentActiveService.id,
                                            mat.id
                                          )
                                        }
                                        className="text-slate-400 hover:text-rose-600 p-1"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          <div className="grid grid-cols-12 gap-2">
                            <input
                              type="text"
                              value={newMaterialRow.name}
                              onChange={(e) =>
                                setNewMaterialRow({
                                  ...newMaterialRow,
                                  name: e.target.value
                                })
                              }
                              placeholder="Material / Teil (z.B. Ölfilter)"
                              className="col-span-12 sm:col-span-5 px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs"
                            />
                            <input
                              type="text"
                              value={newMaterialRow.partNumber}
                              onChange={(e) =>
                                setNewMaterialRow({
                                  ...newMaterialRow,
                                  partNumber: e.target.value
                                })
                              }
                              placeholder="Teilenr. (opt.)"
                              className="col-span-5 sm:col-span-3 px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs"
                            />
                            <input
                              type="number"
                              step="0.1"
                              min="0.1"
                              value={newMaterialRow.qty}
                              onChange={(e) =>
                                setNewMaterialRow({
                                  ...newMaterialRow,
                                  qty: e.target.value
                                })
                              }
                              placeholder="Menge"
                              className="col-span-3 sm:col-span-1 px-2 py-2 bg-white border border-slate-200 rounded-xl text-xs text-center"
                            />
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              value={newMaterialRow.unitPrice}
                              onChange={(e) =>
                                setNewMaterialRow({
                                  ...newMaterialRow,
                                  unitPrice: e.target.value
                                })
                              }
                              placeholder="€/Stk"
                              className="col-span-4 sm:col-span-2 px-2 py-2 bg-white border border-slate-200 rounded-xl text-xs text-right"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                handleAddMaterial(currentActiveService.id)
                              }
                              className="col-span-12 sm:col-span-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2 text-xs font-bold flex items-center justify-center"
                              title="Material hinzufügen"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* ARBEITSZEITEN & STOPPUHR */}
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                              <Clock className="w-4 h-4 text-blue-600" /> Arbeitszeiten
                            </h3>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleServiceTimer(currentActiveService.id)
                                }
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                                  currentActiveService.timerStartedAt
                                    ? 'bg-rose-600 text-white animate-pulse'
                                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                }`}
                              >
                                {currentActiveService.timerStartedAt ? (
                                  <>
                                    <Square className="w-3.5 h-3.5" /> Stopp (
                                    {formattedTimer})
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3.5 h-3.5" /> Stoppuhr starten
                                  </>
                                )}
                              </button>
                              <span className="text-xs font-bold text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                                {srvTotals.totalMinutes} Min. (
                                {srvTotals.laborTotal.toFixed(2)} €)
                              </span>
                            </div>
                          </div>

                          {(currentActiveService.timeEntries || []).length > 0 && (
                            <div className="space-y-1.5">
                              {(currentActiveService.timeEntries || []).map((t) => {
                                const laborCost =
                                  ((Number(t.minutes) || 0) / 60) *
                                  (Number(t.hourlyRate) || 85);
                                return (
                                  <div
                                    key={t.id}
                                    className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs"
                                  >
                                    <div>
                                      <span className="font-bold text-slate-800">
                                        {t.description}
                                      </span>
                                      <span className="text-slate-500 ml-2">
                                        {t.minutes} Min. × {t.hourlyRate} €/h
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-slate-900">
                                        {laborCost.toFixed(2)} €
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleDeleteTimeEntry(
                                            currentActiveService.id,
                                            t.id
                                          )
                                        }
                                        className="text-slate-400 hover:text-rose-600 p-1"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          <div className="grid grid-cols-12 gap-2">
                            <input
                              type="text"
                              value={newTimeEntry.description}
                              onChange={(e) =>
                                setNewTimeEntry({
                                  ...newTimeEntry,
                                  description: e.target.value
                                })
                              }
                              placeholder="Tätigkeit (z.B. Fehlersuche & Montage)"
                              className="col-span-12 sm:col-span-6 px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs"
                            />
                            <input
                              type="number"
                              min="1"
                              value={newTimeEntry.minutes}
                              onChange={(e) =>
                                setNewTimeEntry({
                                  ...newTimeEntry,
                                  minutes: e.target.value
                                })
                              }
                              placeholder="Min."
                              className="col-span-5 sm:col-span-2 px-2 py-2 bg-white border border-slate-200 rounded-xl text-xs text-center"
                            />
                            <input
                              type="number"
                              min="0"
                              value={newTimeEntry.hourlyRate}
                              onChange={(e) =>
                                setNewTimeEntry({
                                  ...newTimeEntry,
                                  hourlyRate: e.target.value
                                })
                              }
                              placeholder="€/Std"
                              className="col-span-5 sm:col-span-3 px-2 py-2 bg-white border border-slate-200 rounded-xl text-xs text-right"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                handleAddTimeEntry(
                                  currentActiveService.id,
                                  currentActiveService.hourlyRate
                                )
                              }
                              className="col-span-2 sm:col-span-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2 text-xs font-bold flex items-center justify-center"
                              title="Zeit buchen"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Gesamtkosten-Vorschau für den Auftrag */}
                          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-900">
                            <span>Gesamtsumme Auftrag (Material + Zeit):</span>
                            <span className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                              {srvTotals.grandTotal.toFixed(2)} €
                            </span>
                          </div>
                        </div>

                        {/* Mechanic Notes */}
                        <div>
                          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                            Werkstatt-Notizen & Mängel
                          </label>
                          <textarea
                            rows="3"
                            value={currentActiveService.mechanicNotes}
                            onChange={(e) =>
                              updateServiceNotes(
                                currentActiveService.id,
                                e.target.value
                              )
                            }
                            placeholder="Besondere Beobachtungen, ausgetauschte Teilenummern oder empfohlene Folgereparaturen..."
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                          ></textarea>
                        </div>

                        {/* Photo Attachment Section */}
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                              <Camera className="w-4 h-4 text-blue-600" /> Fotos &
                              Dokumentation
                            </label>
                            <label className="bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition">
                              <Plus className="w-3.5 h-3.5" /> Foto hinzufügen
                              <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(e) =>
                                  handleAddPhoto(currentActiveService.id, e)
                                }
                                className="hidden"
                              />
                            </label>
                          </div>

                          {!currentActiveService.photos ||
                          currentActiveService.photos.length === 0 ? (
                            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-xl p-4 text-center">
                              <ImageIcon className="w-8 h-8 text-slate-300 mx-auto mb-1" />
                              <p className="text-xs text-slate-400">
                                Keine Fotos angehängt. Nutze die Kamera oder Uploads für
                                Beweisbilder.
                              </p>
                            </div>
                          ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                              {currentActiveService.photos.map((photo) => (
                                <div
                                  key={photo.id}
                                  className="relative group bg-slate-100 border border-slate-200 rounded-xl overflow-hidden p-1.5 space-y-1.5"
                                >
                                  <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                                    <img
                                      src={photo.url}
                                      alt="Service Foto"
                                      className="w-full h-full object-cover"
                                    />
                                    <button
                                      onClick={() =>
                                        handleDeletePhoto(
                                          currentActiveService.id,
                                          photo.id
                                        )
                                      }
                                      className="absolute top-1 right-1 bg-slate-900/80 text-white p-1 rounded-full hover:bg-rose-600 transition"
                                      title="Foto löschen"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                  <input
                                    type="text"
                                    value={photo.caption}
                                    onChange={(e) =>
                                      handleUpdatePhotoCaption(
                                        currentActiveService.id,
                                        photo.id,
                                        e.target.value
                                      )
                                    }
                                    placeholder="Beschriftung..."
                                    className="w-full text-xs p-1 bg-white border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="pt-2 flex flex-col sm:flex-row gap-3">
                          <button
                            onClick={() => finishService(currentActiveService.id)}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-medium py-3 rounded-xl shadow-md flex items-center justify-center gap-2 transition"
                          >
                            <CheckCircle2 className="w-5 h-5" /> Service abschließen &
                            Speichern
                          </button>
                          <button
                            onClick={() => cancelService(currentActiveService.id)}
                            className="px-4 py-3 border border-slate-200 text-slate-500 hover:bg-slate-50 rounded-xl text-sm font-medium transition"
                          >
                            Abbrechen
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* --- TAB 5: SMARTER NOTIZBLOCK --- */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Smarter Notizblock
                </h2>
                <p className="text-sm text-slate-500">
                  Teilelisten, Füllmengen & Merker – direkt in Service umwandelbar
                </p>
              </div>
              <button
                type="button"
                onClick={openCreateNoteModal}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl text-sm font-medium inline-flex items-center gap-1.5 shadow-sm transition self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" /> Neue Notiz
              </button>
            </div>

            {/* Filter & Suche */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={noteSearchQuery}
                  onChange={(e) => setNoteSearchQuery(e.target.value)}
                  placeholder="Notizen, Teile oder Kennzeichen suchen..."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Alle', 'Teile & Bestellung', 'Werkstatt-Info', 'Allgemein'].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNoteCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                        noteCategoryFilter === cat
                          ? 'bg-slate-900 text-white'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            {(() => {
              const filteredNotes = [...smartNotes]
                .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
                .filter((note) => {
                  if (
                    noteCategoryFilter !== 'Alle' &&
                    note.category !== noteCategoryFilter
                  ) {
                    return false;
                  }
                  const q = noteSearchQuery.trim();
                  if (!q) return true;
                  const linkedVehicle = vehicles.find((v) => v.id === note.vehicleId);
                  return (
                    matchesSearch(note.title, q) ||
                    matchesSearch(note.content, q) ||
                    matchesSearch(linkedVehicle?.licensePlate, q)
                  );
                });

              if (filteredNotes.length === 0) {
                return (
                  <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center">
                    <StickyNote className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-500">
                      Keine Notizen gefunden. Lege oben eine neue Werkstatt-Notiz an.
                    </p>
                  </div>
                );
              }

              return (
                <div className="grid gap-4 sm:grid-cols-2">
                  {filteredNotes.map((note) => {
                    const linkedVehicle = vehicles.find(
                      (v) => v.id === note.vehicleId
                    );
                    return (
                      <div
                        key={note.id}
                        className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between space-y-4 ${
                          note.pinned
                            ? 'border-amber-300 ring-1 ring-amber-200/60'
                            : 'border-slate-200'
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                                {note.category}
                              </span>
                              {linkedVehicle && (
                                <span className="text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-md">
                                  {linkedVehicle.licensePlate}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => toggleNotePin(note.id)}
                                className={`p-1.5 rounded-lg transition ${
                                  note.pinned
                                    ? 'text-amber-600 bg-amber-50'
                                    : 'text-slate-400 hover:bg-slate-100'
                                }`}
                                title="Anpinnen"
                              >
                                <Pin className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditNoteModal(note)}
                                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                                title="Bearbeiten"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteNote(note.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                                title="Löschen"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <h3 className="font-bold text-slate-900 text-base">
                            {note.title}
                          </h3>

                          {note.content && (
                            <p className="text-xs text-slate-600 whitespace-pre-line bg-slate-50 p-3 rounded-xl border border-slate-100">
                              {note.content}
                            </p>
                          )}

                          {note.checklist && note.checklist.length > 0 && (
                            <div className="space-y-1.5 pt-1">
                              {note.checklist.map((item, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() =>
                                    toggleNoteChecklistItem(note.id, idx)
                                  }
                                  className="w-full flex items-center gap-2 text-left text-xs p-2 rounded-lg bg-slate-50 hover:bg-slate-100 transition"
                                >
                                  <span
                                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                                      item.done
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : 'border-slate-300 bg-white'
                                    }`}
                                  >
                                    {item.done && <Check className="w-3 h-3" />}
                                  </span>
                                  <span
                                    className={
                                      item.done
                                        ? 'line-through text-slate-400'
                                        : 'text-slate-700 font-medium'
                                    }
                                  >
                                    {item.text}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-400">
                            Aktualisiert: {note.updatedAt}
                          </span>
                          <button
                            type="button"
                            onClick={() => convertNoteToService(note)}
                            className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                          >
                            <Wrench className="w-3.5 h-3.5" /> In Service übernehmen
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {/* --- TAB 6: HISTORIE --- */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Service-Historie</h2>
                <p className="text-sm text-slate-500">
                  Alle bereits durchgeführten Kundendienste und Protokolle
                </p>
              </div>

              {history.length > 0 && (
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    value={historySearchQuery}
                    onChange={(e) => setHistorySearchQuery(e.target.value)}
                    placeholder="Suchen nach Kennzeichen oder Service..."
                    className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
                  />
                  <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  {historySearchQuery && (
                    <button
                      onClick={() => setHistorySearchQuery('')}
                      className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                      ×
                    </button>
                  )}
                </div>
              )}
            </div>

            {history.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center">
                <History className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-700 mb-1">
                  Keine Protokolle vorhanden
                </h3>
                <p className="text-sm text-slate-500">
                  Schließe deinen ersten Service ab, um Historien-Einträge zu sehen.
                </p>
              </div>
            ) : (
              (() => {
                const filteredHistory = history.filter((record) => {
                  if (!record || !record.vehicle) return false;
                  const query = historySearchQuery.trim();
                  if (!query) return true;
                  return (
                    matchesSearch(record.vehicle.licensePlate, query) ||
                    matchesSearch(record.templateTitle, query) ||
                    matchesSearch(record.vehicle.brand, query) ||
                    matchesSearch(record.vehicle.model, query)
                  );
                });

                if (filteredHistory.length === 0) {
                  return (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
                      <p className="text-sm text-slate-500">
                        Keine Service-Einträge für "{historySearchQuery}" gefunden.
                      </p>
                    </div>
                  );
                }

                const groupedByYear = filteredHistory.reduce((acc, record) => {
                  const dateParts = String(record.completedDate || '').split('.');
                  const year =
                    dateParts.length >= 3 && dateParts[2]
                      ? dateParts[2]
                      : String(new Date().getFullYear());
                  if (!acc[year]) acc[year] = [];
                  acc[year].push(record);
                  return acc;
                }, {});

                const sortedYears = Object.keys(groupedByYear).sort((a, b) =>
                  String(b).localeCompare(String(a))
                );

                return (
                  <div className="space-y-6">
                    {sortedYears.map((year) => (
                      <div key={year} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold bg-slate-200 text-slate-700 px-3 py-1 rounded-full">
                            {year}
                          </span>
                          <div className="h-[1px] bg-slate-200 flex-1"></div>
                        </div>

                        <div className="space-y-3">
                          {groupedByYear[year].map((record) => {
                            const recTotals = calculateServiceTotals(record);
                            return (
                              <div
                                key={record.id}
                                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl mt-0.5">
                                    <CheckCircle2 className="w-5 h-5" />
                                  </div>
                                  <div>
                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                        {record.vehicle.licensePlate}
                                      </span>
                                      <span className="text-xs text-slate-400">
                                        • {record.completedDate}
                                      </span>
                                      {recTotals.grandTotal > 0 && (
                                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                          {recTotals.grandTotal.toFixed(2)} €
                                        </span>
                                      )}
                                    </div>
                                    <h3 className="font-bold text-slate-900 text-base">
                                      {record.templateTitle}
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                      {record.vehicle.brand} {record.vehicle.model} •
                                      Kilometerstand:{' '}
                                      {parseInt(
                                        record.currentMileage || 0,
                                        10
                                      ).toLocaleString('de-DE')}{' '}
                                      km
                                    </p>
                                  </div>
                                </div>

                                <button
                                  onClick={() => setSelectedReport(record)}
                                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition self-end sm:self-center"
                                >
                                  <FileText className="w-4 h-4 text-slate-500" />{' '}
                                  Protokoll ansehen
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()
            )}
          </div>
        )}
      </main>

      {/* --- MODAL: DIGITALER FREIER AUFTRAG (OHNE VORLAGE) --- */}
      {isCustomOrderModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FilePlus2 className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">
                  Digitalen Auftrag schreiben
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomOrderModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomOrder} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    Fahrzeug *
                  </label>
                  <select
                    required
                    value={customOrderForm.vehicleId}
                    onChange={(e) =>
                      setCustomOrderForm({
                        ...customOrderForm,
                        vehicleId: e.target.value
                      })
                    }
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.licensePlate} ({v.brand} {v.model})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    Stundensatz (€/h)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={customOrderForm.hourlyRate}
                    onChange={(e) =>
                      setCustomOrderForm({
                        ...customOrderForm,
                        hourlyRate: e.target.value
                      })
                    }
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Auftragstitel / Schadenbild *
                </label>
                <input
                  required
                  type="text"
                  value={customOrderForm.title}
                  onChange={(e) =>
                    setCustomOrderForm({
                      ...customOrderForm,
                      title: e.target.value
                    })
                  }
                  placeholder="z.B. Auspuffanlage ab Kat erneuern & Fehlersuche"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Geplante Arbeitsschritte (ein Punkt pro Zeile)
                </label>
                <textarea
                  rows="4"
                  value={customOrderForm.tasksText}
                  onChange={(e) =>
                    setCustomOrderForm({
                      ...customOrderForm,
                      tasksText: e.target.value
                    })
                  }
                  placeholder={
                    'Fahrzeug auf Hebebühne nehmen\nAlten Endschalldämpfer demontieren\nNeuen Schalldämpfer & Schellen montieren\nDichtheitsprüfung bei laufendem Motor'
                  }
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[11px] font-bold text-slate-500 uppercase block">
                  Erstes Material direkt vormerken (optional)
                </span>
                <div className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    value={customOrderForm.initialMaterialName}
                    onChange={(e) =>
                      setCustomOrderForm({
                        ...customOrderForm,
                        initialMaterialName: e.target.value
                      })
                    }
                    placeholder="Ersatzteil / Material"
                    className="col-span-7 p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                  <input
                    type="number"
                    step="0.1"
                    value={customOrderForm.initialMaterialQty}
                    onChange={(e) =>
                      setCustomOrderForm({
                        ...customOrderForm,
                        initialMaterialQty: e.target.value
                      })
                    }
                    placeholder="Menge"
                    className="col-span-2 p-2 bg-white border border-slate-200 rounded-lg text-xs text-center"
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={customOrderForm.initialMaterialPrice}
                    onChange={(e) =>
                      setCustomOrderForm({
                        ...customOrderForm,
                        initialMaterialPrice: e.target.value
                      })
                    }
                    placeholder="€/Stk"
                    className="col-span-3 p-2 bg-white border border-slate-200 rounded-lg text-xs text-right"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCustomOrderModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-sm"
                >
                  Auftrag eröffnen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: KUNDENKARTEI PRO FAHRZEUG --- */}
      {customerModalVehicle && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                  {customerModalVehicle.licensePlate}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Kundenkartei bearbeiten
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCustomerCardVehicleId(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomerCard} className="space-y-3.5">
              {/* Kundentyp / Smiley Auswahl */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  Kundentyp & Einschätzung (Smiley)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(CUSTOMER_TYPES).map((ct) => {
                    const active = customerForm.type === ct.id;
                    return (
                      <button
                        key={ct.id}
                        type="button"
                        onClick={() =>
                          setCustomerForm({ ...customerForm, type: ct.id })
                        }
                        className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1 ${
                          active
                            ? `${ct.bg} ${ct.border} ring-2 ring-blue-500/30`
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span className="text-2xl">{ct.smiley}</span>
                        <span className="text-[11px] font-bold text-slate-800 leading-tight">
                          {ct.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Kundenname
                </label>
                <input
                  type="text"
                  value={customerForm.name}
                  onChange={(e) =>
                    setCustomerForm({ ...customerForm, name: e.target.value })
                  }
                  placeholder="z.B. Max Mustermann"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    Telefonnummer
                  </label>
                  <input
                    type="tel"
                    value={customerForm.phone}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, phone: e.target.value })
                    }
                    placeholder="+49 170 1234567"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    E-Mail (optional)
                  </label>
                  <input
                    type="email"
                    value={customerForm.email}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, email: e.target.value })
                    }
                    placeholder="kunde@mail.de"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Leihauto Schalter */}
              <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 space-y-2.5">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-purple-700" />
                    <span className="text-xs font-bold text-purple-900">
                      Leihauto herausgegeben?
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={customerForm.loanerCar}
                    onChange={(e) =>
                      setCustomerForm({
                        ...customerForm,
                        loanerCar: e.target.checked
                      })
                    }
                    className="w-4 h-4 accent-purple-600 rounded"
                  />
                </label>

                {customerForm.loanerCar && (
                  <input
                    type="text"
                    value={customerForm.loanerDetails}
                    onChange={(e) =>
                      setCustomerForm({
                        ...customerForm,
                        loanerDetails: e.target.value
                      })
                    }
                    placeholder="Welches Leihauto? (z.B. VW Polo M-LW 102)"
                    className="w-full p-2 bg-white border border-purple-200 rounded-lg text-xs focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Kundennotizen & Besonderheiten
                </label>
                <textarea
                  rows="2"
                  value={customerForm.notes}
                  onChange={(e) =>
                    setCustomerForm({ ...customerForm, notes: e.target.value })
                  }
                  placeholder="z.B. Rückruf vor Zusatzarbeiten erwünscht..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCustomerCardVehicleId(null)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium shadow-sm"
                >
                  Kartei speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: NEUE / BEARBEITETE NOTIZ --- */}
      {isNoteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900">
              {editingNote ? 'Notiz bearbeiten' : 'Neue Smarte Notiz'}
            </h3>

            <form onSubmit={handleSaveNote} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Titel *
                </label>
                <input
                  required
                  type="text"
                  value={noteForm.title}
                  onChange={(e) =>
                    setNoteForm({ ...noteForm, title: e.target.value })
                  }
                  placeholder="z.B. Teilebestellung Bremsen vorne"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    Kategorie
                  </label>
                  <select
                    value={noteForm.category}
                    onChange={(e) =>
                      setNoteForm({ ...noteForm, category: e.target.value })
                    }
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="Allgemein">Allgemein</option>
                    <option value="Teile & Bestellung">Teile & Bestellung</option>
                    <option value="Werkstatt-Info">Werkstatt-Info</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    Fahrzeug verknüpfen
                  </label>
                  <select
                    value={noteForm.vehicleId}
                    onChange={(e) =>
                      setNoteForm({ ...noteForm, vehicleId: e.target.value })
                    }
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="">Kein Fahrzeug</option>
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.licensePlate}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Freitext / Notiz
                </label>
                <textarea
                  rows="3"
                  value={noteForm.content}
                  onChange={(e) =>
                    setNoteForm({ ...noteForm, content: e.target.value })
                  }
                  placeholder="Notizen, Teilenummern, Rückruf-Infos..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Teile- / Aufgaben-Checkliste (ein Punkt pro Zeile)
                </label>
                <textarea
                  rows="3"
                  value={noteForm.checklistText}
                  onChange={(e) =>
                    setNoteForm({ ...noteForm, checklistText: e.target.value })
                  }
                  placeholder={'Bremsscheiben 312mm\nBremsbelagsatz VA\nVerschleißwarnkontakt'}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={noteForm.pinned}
                  onChange={(e) =>
                    setNoteForm({ ...noteForm, pinned: e.target.checked })
                  }
                  className="rounded accent-amber-500"
                />
                Oben im Notizblock anpinnen
              </label>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNoteModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium shadow-sm"
                >
                  Speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: BILD-AUFTRAG SCANNER --- */}
      {isScanModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ScanLine className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">
                  Auftrag per Bild erfassen
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsScanModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-xl p-3 text-xs font-bold flex flex-col items-center justify-center gap-1.5 cursor-pointer transition text-center">
                <Camera className="w-5 h-5" />
                <span>Auftragsfoto hochladen</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleScanFileUpload}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={runDemoOrderScan}
                className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl p-3 text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition text-center"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Beispiel-Auftrag testen</span>
              </button>
            </div>

            {isScanning && (
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-center text-xs font-semibold text-blue-800 animate-pulse">
                Auftragsbild wird analysiert & Positionen werden erkannt...
              </div>
            )}

            {scannedRawText && !isScanning && (
              <div className="space-y-3 border-t border-slate-100 pt-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      Ziel-Fahrzeug
                    </label>
                    <select
                      value={scanSelectedVehicleId}
                      onChange={(e) => setScanSelectedVehicleId(e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
                    >
                      {vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.licensePlate} ({v.brand} {v.model})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      Erkannter KM-Stand
                    </label>
                    <input
                      type="number"
                      value={scanParsedMileage}
                      onChange={(e) => setScanParsedMileage(e.target.value)}
                      placeholder="z.B. 86450"
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Auftragstitel
                  </label>
                  <input
                    type="text"
                    value={scanParsedTitle}
                    onChange={(e) => setScanParsedTitle(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Erkannte Arbeitsschritte ({scanParsedItems.length})
                  </label>
                  <div className="space-y-1.5 max-h-40 overflow-y-auto">
                    {scanParsedItems.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg text-xs"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <CheckSquare className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setScanParsedItems(
                              scanParsedItems.filter((_, idx) => idx !== i)
                            )
                          }
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-1.5 mt-2">
                    <input
                      type="text"
                      value={newScanItemText}
                      onChange={(e) => setNewScanItemText(e.target.value)}
                      placeholder="Weiteren Punkt hinzufügen..."
                      className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newScanItemText.trim()) return;
                        setScanParsedItems([
                          ...scanParsedItems,
                          newScanItemText.trim()
                        ]);
                        setNewScanItemText('');
                      }}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-3 rounded-lg text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCreateServiceFromScan}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md flex items-center justify-center gap-2 transition"
                >
                  <CheckCircle2 className="w-4 h-4" /> Als aktiven Service übernehmen
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- MODAL: FAHRZEUG FORMULAR --- */}
      {isVehicleModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900">
              {editingVehicle ? 'Fahrzeug bearbeiten' : 'Neues Fahrzeug anlegen'}
            </h3>

            <form onSubmit={handleSaveVehicle} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Kennzeichen *
                </label>
                <input
                  required
                  name="licensePlate"
                  defaultValue={editingVehicle?.licensePlate || ''}
                  placeholder="z.B. M-XY 1234"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Kilometerstand (km) *
                </label>
                <input
                  required
                  type="number"
                  name="mileage"
                  defaultValue={editingVehicle?.mileage || ''}
                  placeholder="z.B. 75000"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  TÜV gültig bis (Monat/Jahr) *
                </label>
                <input
                  required
                  type="month"
                  name="tuvDate"
                  defaultValue={editingVehicle?.tuvDate || ''}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">
                    Marke (optional)
                  </label>
                  <input
                    name="brand"
                    defaultValue={editingVehicle?.brand || ''}
                    placeholder="z.B. Audi"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">
                    Modell (optional)
                  </label>
                  <input
                    name="model"
                    defaultValue={editingVehicle?.model || ''}
                    placeholder="z.B. A4 Avant"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1">
                  Baujahr (optional)
                </label>
                <input
                  name="year"
                  defaultValue={editingVehicle?.year || ''}
                  placeholder="z.B. 2020"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {!editingVehicle && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">
                    Kundendaten direkt anlegen (optional)
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      name="customerName"
                      placeholder="Kundenname"
                      className="p-2 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                    <input
                      name="customerPhone"
                      placeholder="Telefonnummer"
                      className="p-2 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <select
                    name="customerType"
                    defaultValue="normal"
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="exact">🧐 Genau & Pünktlich</option>
                    <option value="normal">🙂 Normal</option>
                    <option value="relaxed">😎 Entspannt</option>
                  </select>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1">
                  Notizen / Spezifikationen (optional)
                </label>
                <textarea
                  name="notes"
                  rows="2"
                  defaultValue={editingVehicle?.notes || ''}
                  placeholder="z.B. Motoröl 5W-30, Reifengröße 225/45 R17"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsVehicleModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium shadow-sm"
                >
                  Speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: VORLAGE FORMULAR --- */}
      {isTemplateModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900">
              {editingTemplate ? 'Vorlage bearbeiten' : 'Neue Vorlage erstellen'}
            </h3>

            <form onSubmit={handleSaveTemplate} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Titel der Vorlage *
                </label>
                <input
                  required
                  name="title"
                  defaultValue={editingTemplate?.title || ''}
                  placeholder="z.B. Getriebeöl-Service"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Beschreibung
                </label>
                <input
                  name="description"
                  defaultValue={editingTemplate?.description || ''}
                  placeholder="Kurze Übersicht über die Arbeiten"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Icon
                </label>
                <select
                  name="icon"
                  defaultValue={editingTemplate?.icon || 'wrench'}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="wrench">Schraubenschlüssel (Inspektion)</option>
                  <option value="disc">Reifen / Rad</option>
                  <option value="shield">Sicherheit / Bremsen</option>
                  <option value="droplet">Öl / Flüssigkeit</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Checklisten-Punkte (Ein Punkt pro Zeile) *
                </label>
                <textarea
                  required
                  name="itemsStr"
                  rows="6"
                  defaultValue={
                    editingTemplate
                      ? editingTemplate.items.map((i) => i.text).join('\n')
                      : ''
                  }
                  placeholder={'Altöl ablassen\nNeuen Filter einbauen\nÖl auffüllen'}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsTemplateModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium shadow-sm"
                >
                  Speichern
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: BERICHT / DRUCK-ANSICHT --- */}
      {selectedReport && (
        <div className="print-report-wrapper fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="print-report-card bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl space-y-4 max-h-[92vh] overflow-y-auto">
            {/* Screen Header */}
            <div className="no-print flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Service-Protokoll & Druckvorschau
                  </h3>
                  <p className="text-xs text-slate-500">
                    Sauberer DIN-A4 Ausdruck inkl. Vollbild-Fotoseiten
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xl px-2"
              >
                ×
              </button>
            </div>

            {/* Print-Only Werkstatt-Briefkopf */}
            <div className="hidden print:flex items-start justify-between border-b-2 border-slate-900 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-slate-900 text-white p-2.5 rounded-lg">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
                    WERKSTATT- & SERVICE-PROTOKOLL
                  </h1>
                  <p className="text-xs text-slate-500">
                    Kfz-Serviceplaner • Digitaler Wartungsnachweis
                  </p>
                </div>
              </div>
              <div className="text-right text-xs text-slate-600">
                <div className="font-bold text-slate-900">
                  Auftrags-Nr.: {selectedReport.id.replace('srv_', '#')}
                </div>
                <div>Abgeschlossen am: {selectedReport.completedDate}</div>
              </div>
            </div>

            {/* Hauptbereich Protokoll */}
            <div className="space-y-4 text-slate-800 bg-slate-50 print:bg-white p-4 print:p-0 rounded-xl border border-slate-200 print:border-0">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-400 block">Fahrzeug:</span>
                  <span className="font-bold text-slate-900 text-sm">
                    {selectedReport.vehicle.brand || selectedReport.vehicle.model
                      ? `${selectedReport.vehicle.brand} ${selectedReport.vehicle.model}`.trim()
                      : selectedReport.vehicle.licensePlate}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Kennzeichen:</span>
                  <span className="font-bold text-slate-900 text-sm">
                    {selectedReport.vehicle.licensePlate}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Kilometerstand:</span>
                  <span className="font-semibold text-slate-800">
                    {parseInt(
                      selectedReport.currentMileage || 0,
                      10
                    ).toLocaleString('de-DE')}{' '}
                    km
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Datum:</span>
                  <span className="font-semibold text-slate-800">
                    {selectedReport.completedDate}
                  </span>
                </div>
                {selectedReport.vehicle.customer?.name && (
                  <div className="col-span-2 pt-2 border-t border-slate-100">
                    <span className="text-slate-400 block">Kunde:</span>
                    <span className="font-semibold text-slate-800">
                      {selectedReport.vehicle.customer.name}
                      {selectedReport.vehicle.customer.phone
                        ? ` (${selectedReport.vehicle.customer.phone})`
                        : ''}
                    </span>
                  </div>
                )}
                {selectedReport.vehicle.tuvDate && (
                  <div className="col-span-2 pt-2 border-t border-slate-100">
                    <span className="text-slate-400 block">Nächste HU / TÜV:</span>
                    <span className="font-semibold text-slate-800">
                      {getTuvStatus(selectedReport.vehicle.tuvDate).text}
                    </span>
                  </div>
                )}
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <h4 className="font-bold text-sm text-slate-900 mb-2.5 border-b border-slate-100 pb-1.5">
                  Durchgeführte Arbeiten: {selectedReport.templateTitle}
                </h4>
                <div className="space-y-1.5">
                  {selectedReport.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs">
                      {item.checked ? (
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      )}
                      <span
                        className={
                          item.checked
                            ? 'text-slate-700'
                            : 'text-amber-700 font-medium'
                        }
                      >
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedReport.mechanicNotes && (
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <span className="text-xs font-bold text-slate-500 block mb-1">
                    Werkstatt-Anmerkungen & Hinweise:
                  </span>
                  <p className="text-xs text-slate-700 whitespace-pre-line">
                    {selectedReport.mechanicNotes}
                  </p>
                </div>
              )}

              {((selectedReport.materials && selectedReport.materials.length > 0) ||
                (selectedReport.timeEntries &&
                  selectedReport.timeEntries.length > 0)) && (
                <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2.5">
                  <span className="text-xs font-bold text-slate-700 block border-b border-slate-100 pb-1">
                    Material- & Zeiterfassung:
                  </span>
                  {selectedReport.materials &&
                    selectedReport.materials.length > 0 && (
                      <div className="space-y-1 text-xs">
                        {selectedReport.materials.map((m) => (
                          <div
                            key={m.id}
                            className="flex justify-between text-slate-700"
                          >
                            <span>
                              {m.qty}× {m.name}
                              {m.partNumber ? ` (${m.partNumber})` : ''}
                            </span>
                            <span className="font-semibold">
                              {(
                                (Number(m.qty) || 0) * (Number(m.unitPrice) || 0)
                              ).toFixed(2)}{' '}
                              €
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  {selectedReport.timeEntries &&
                    selectedReport.timeEntries.length > 0 && (
                      <div className="space-y-1 text-xs pt-1 border-t border-slate-100">
                        {selectedReport.timeEntries.map((t) => (
                          <div
                            key={t.id}
                            className="flex justify-between text-slate-700"
                          >
                            <span>
                              {t.description} ({t.minutes} Min.)
                            </span>
                            <span className="font-semibold">
                              {(
                                ((Number(t.minutes) || 0) / 60) *
                                (Number(t.hourlyRate) || 85)
                              ).toFixed(2)}{' '}
                              €
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  <div className="flex justify-between text-xs font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Gesamtkosten (netto/gesamt):</span>
                    <span>
                      {calculateServiceTotals(selectedReport).grandTotal.toFixed(2)}{' '}
                      €
                    </span>
                  </div>
                </div>
              )}

              {/* Unterschriftsfeld nur im Ausdruck */}
              <div className="hidden print:grid grid-cols-2 gap-8 pt-8 mt-6 text-xs text-slate-500">
                <div className="border-t border-slate-400 pt-1.5">
                  Datum, Unterschrift Werkstatt / Mechaniker
                </div>
                <div className="border-t border-slate-400 pt-1.5">
                  Datum, Unterschrift Kunde (Fahrzeug übernommen)
                </div>
              </div>

              {/* Bildschirm-Vorschau der Fotos (wird beim Drucken ausgeblendet, da eigene Vollbild-Seiten folgen) */}
              {selectedReport.photos && selectedReport.photos.length > 0 && (
                <div className="no-print pt-2 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-500 block mb-2 flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5 text-blue-600" />{' '}
                    Fotodokumentation ({selectedReport.photos.length} – wird im Druck jeweils im Vollbild ausgegeben):
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedReport.photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="bg-white p-1.5 rounded-lg border border-slate-200 space-y-1"
                      >
                        <img
                          src={photo.url}
                          alt="Dokumentationsfoto"
                          className="w-full aspect-video object-cover rounded"
                        />
                        {photo.caption && (
                          <p className="text-[11px] text-slate-600 font-medium px-1 truncate">
                            {photo.caption}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Vollbild-Seiten für Dokumentationsbilder (nur beim Drucken sichtbar, 1 Foto pro DIN-A4-Seite) */}
            {selectedReport.photos && selectedReport.photos.length > 0 && (
              <div className="hidden print:block">
                {selectedReport.photos.map((photo, index) => (
                  <div key={photo.id} className="print-photo-fullscreen-page">
                    <div className="flex items-center justify-between border-b border-slate-300 pb-2 mb-3 text-xs text-slate-600">
                      <span className="font-bold text-slate-900">
                        Fotodokumentation • {selectedReport.vehicle.licensePlate} (
                        {selectedReport.templateTitle})
                      </span>
                      <span>
                        Bild {index + 1} von {selectedReport.photos.length} •{' '}
                        {selectedReport.completedDate}
                      </span>
                    </div>

                    <div className="flex-1 flex items-center justify-center my-auto">
                      <img
                        src={photo.url}
                        alt={photo.caption || `Dokumentationsfoto ${index + 1}`}
                        className="print-photo-fullscreen-img"
                      />
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-300 text-xs">
                      <span className="font-bold text-slate-700">Beschreibung: </span>
                      <span className="text-slate-800">
                        {photo.caption || 'Ohne zusätzliche Beschriftung'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="no-print flex gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-medium transition flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" /> Protokoll & Vollbild-Fotos drucken
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- BOTTOM NAVIGATION BAR (6 TABS) --- */}
      <nav className="no-print fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40">
        <div className="max-w-4xl mx-auto flex justify-around p-1 sm:p-2">
          <button
            onClick={() => setActiveTab('vehicles')}
            className={`flex flex-col items-center py-1.5 px-1.5 sm:px-3 rounded-xl transition ${
              activeTab === 'vehicles'
                ? 'text-blue-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Car className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] sm:text-[11px]">Fahrzeuge</span>
          </button>

          <button
            onClick={() => setActiveTab('customers')}
            className={`flex flex-col items-center py-1.5 px-1.5 sm:px-3 rounded-xl relative transition ${
              activeTab === 'customers'
                ? 'text-blue-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] sm:text-[11px]">Kunden</span>
            {vehicles.some((v) => v.customer?.loanerCar) && (
              <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-purple-600"></span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('templates')}
            className={`flex flex-col items-center py-1.5 px-1.5 sm:px-3 rounded-xl transition ${
              activeTab === 'templates'
                ? 'text-blue-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <FileText className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] sm:text-[11px]">Vorlagen</span>
          </button>

          <button
            onClick={() => setActiveTab('new-service')}
            className={`flex flex-col items-center py-1.5 px-1.5 sm:px-3 rounded-xl relative transition ${
              activeTab === 'new-service'
                ? 'text-blue-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Wrench className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] sm:text-[11px]">Service</span>
            {activeServices.length > 0 && (
              <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-emerald-500"></span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`flex flex-col items-center py-1.5 px-1.5 sm:px-3 rounded-xl relative transition ${
              activeTab === 'notes'
                ? 'text-blue-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <StickyNote className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] sm:text-[11px]">Notizen</span>
            {smartNotes.length > 0 && (
              <span className="absolute top-1 right-1.5 text-[9px] font-bold bg-slate-100 text-slate-600 px-1 rounded-full">
                {smartNotes.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center py-1.5 px-1.5 sm:px-3 rounded-xl transition ${
              activeTab === 'history'
                ? 'text-blue-600 font-bold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <History className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] sm:text-[11px]">Historie</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
