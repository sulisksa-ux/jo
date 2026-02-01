import React, { useState, useEffect, useRef } from 'react';
import {
    ShoppingCart, Menu, X, Settings, Plus, Minus, ChevronRight,
    Package, Users, Clock, Trash2, Upload, MapPin, Building,
    User, ShieldCheck, Phone, Lock, FileText, CheckCircle, Info
} from 'lucide-react';

// --- Components ---

const OTPModal = ({ isOpen, onClose, onVerify, phoneNumber }) => {
    const [otp, setOtp] = useState(['', '', '', '']);
    const inputs = useRef([]);

    if (!isOpen) return null;

    const handleChange = (index, value) => {
        if (value.length > 1) value = value[0];
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 3) {
            inputs.current[index + 1].focus();
        }
    };

    const handleVerify = () => {
        if (otp.join('').length === 4) {
            onVerify();
        } else {
            alert('الرجاء إدخال الرمز المكون من 4 أرقام (جرب 1234)');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="text-center mb-6">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShieldCheck className="text-primary w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">تحقق من رقم الجوال</h3>
                    <p className="text-gray-500 text-sm">تم إرسال رمز التحقق إلى {phoneNumber}</p>
                </div>

                <div className="flex justify-center gap-3 mb-8" dir="ltr">
                    {otp.map((digit, idx) => (
                        <input
                            key={idx}
                            ref={el => inputs.current[idx] = el}
                            type="text"
                            maxLength="1"
                            value={digit}
                            onChange={(e) => handleChange(idx, e.target.value)}
                            className="w-12 h-12 border-2 border-gray-200 rounded-xl text-center text-2xl font-bold focus:border-primary focus:outline-none transition-colors"
                        />
                    ))}
                </div>

                <button
                    onClick={handleVerify}
                    className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-green-600 transition-colors"
                >
                    تأكيد
                </button>
                <button onClick={onClose} className="w-full mt-3 text-gray-400 text-sm">إلغاء</button>
            </div>
        </div>
    );
};

const FileUpload = ({ label }) => (
    <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-gray-400 hover:border-primary hover:text-primary hover:bg-green-50/50 transition-colors cursor-pointer group">
            <Upload className="mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-xs">اضغط لرفع الملف (PDF, PNG)</span>
        </div>
    </div>
);

const AuthPage = ({ onLogin }) => {
    const [isRegister, setIsRegister] = useState(true);
    const [accountType, setAccountType] = useState('individual'); // individual, institution, company
    const [formData, setFormData] = useState({ phone: '', password: '', name: '', location: '' });
    const [showOTP, setShowOTP] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isRegister) {
            setShowOTP(true);
        } else {
            // Simulating login for prototype - allow entry
            onLogin();
        }
    };

    const handleOTPVerify = () => {
        setShowOTP(false);
        onLogin();
    };

    return (
        <div className="min-h-screen bg-light flex flex-col lg:flex-row">
            {/* Left Side (Image) */}
            <div className="lg:w-1/2 bg-primary relative hidden lg:flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
                <div className="relative z-10 text-white text-center p-12">
                    <h1 className="text-5xl font-bold mb-6">مجموعتي</h1>
                    <p className="text-xl text-green-100 max-w-md mx-auto">
                        منصتك الأولى للشراء الجماعي. وفر أكثر، واشتري بذكاء مع المجتمع.
                    </p>
                </div>
            </div>

            {/* Right Side (Form) */}
            <div className="lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
                <div className="w-full max-w-md bg-white p-6 sm:p-10 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
                        {isRegister ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
                    </h2>
                    <p className="text-center text-gray-500 mb-8">
                        {isRegister ? 'سجّل بياناتك وابدأ التوفير اليوم' : 'مرحباً بعودتك!'}
                    </p>

                    <form onSubmit={handleSubmit}>
                        {isRegister && (
                            <div className="mb-6 bg-gray-50 p-1 rounded-xl flex">
                                <button type="button" onClick={() => setAccountType('individual')}
                                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${accountType === 'individual' ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}>
                                    <User size={16} className="inline ml-1" /> فرد
                                </button>
                                <button type="button" onClick={() => setAccountType('institution')}
                                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${accountType === 'institution' ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}>
                                    <Building size={16} className="inline ml-1" /> مؤسسة
                                </button>
                                <button type="button" onClick={() => setAccountType('company')}
                                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${accountType === 'company' ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}>
                                    <Building size={16} className="inline ml-1" /> شركة
                                </button>
                            </div>
                        )}

                        <div className="space-y-4">
                            {/* Common Fields */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">رقم الجوال</label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        required
                                        placeholder="05xxxxxxxx"
                                        className="w-full p-3 pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    <Phone className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" size={18} />
                                </div>
                            </div>

                            {/* Logic for Registration Fields */}
                            {isRegister && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {accountType === 'individual' ? 'الاسم الكامل' : 'اسم المنشأة'}
                                        </label>
                                        <div className="relative">
                                            <input type="text" required
                                                className="w-full p-3 pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                            />
                                            <User className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" size={18} />
                                        </div>
                                    </div>

                                    {(accountType === 'institution' || accountType === 'company') && (
                                        <div className="bg-gray-50 p-4 rounded-xl space-y-3 animate-in slide-in-from-top-4">
                                            <h4 className="font-bold text-sm text-gray-600 mb-2 flex items-center gap-1">
                                                <FileText size={16} /> المستندات الرسمية
                                            </h4>
                                            <FileUpload label="السجل التجاري" />
                                            <FileUpload label="شهادة القيمة المضافة" />
                                        </div>
                                    )}

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">الموقع</label>
                                        <button type="button" className="w-full p-3 border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-gray-500 hover:border-primary hover:text-primary transition-colors bg-white">
                                            <MapPin size={18} /> تحديد موقعي على الخريطة
                                        </button>
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        required={false}
                                        className="w-full p-3 pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                    />
                                    <Lock className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" size={18} />
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-primary text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-green-600 hover:shadow-xl transition-all flex items-center justify-center gap-2">
                                {isRegister ? (
                                    <>تسجيل حساب <ChevronRight size={18} className="rotate-180" /></>
                                ) : (
                                    'دخول آمن'
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-500 text-sm">
                            {isRegister ? 'لديك حساب بالفعل؟ ' : 'ليس لديك حساب؟ '}
                            <button
                                onClick={() => setIsRegister(!isRegister)}
                                className="text-primary font-bold hover:underline"
                            >
                                {isRegister ? 'سجل دخولك' : 'أنشئ حساب جديد'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>

            <OTPModal
                isOpen={showOTP}
                onClose={() => setShowOTP(false)}
                onVerify={handleOTPVerify}
                phoneNumber={formData.phone}
            />
        </div>
    );
};

// --- UI Components ---
const Toast = ({ message, type, onClose }) => {
    const toastRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (toastRef.current) {
                toastRef.current.classList.add('animate-out', 'fade-out', 'slide-out-to-bottom-full');
                toastRef.current.addEventListener('animationend', onClose, { once: true });
            }
        }, 3000); // Toast visible for 3 seconds

        return () => clearTimeout(timer);
    }, [onClose]);

    const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
    const icon = type === 'success' ? <CheckCircle size={20} /> : type === 'error' ? <X size={20} /> : <Info size={20} />;

    return (
        <div
            ref={toastRef}
            className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[100] p-4 rounded-xl shadow-lg text-white flex items-center gap-3 animate-in fade-in slide-in-from-bottom-full duration-300 ${bgColor}`}
            role="alert"
        >
            {icon}
            <span>{message}</span>
            <button onClick={onClose} className="ml-2 opacity-75 hover:opacity-100">
                <X size={16} />
            </button>
        </div>
    );
};

const Header = ({ cartCount, toggleAdmin, setPage, onLogout }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 w-full bg-white shadow-sm z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-600 hover:text-gray-800">
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <a href="#" className="text-2xl font-bold text-primary">مجموعة</a>
                </div>

                <nav className="hidden md:flex items-center gap-6">
                    <button onClick={() => setPage('home')} className="text-gray-600 hover:text-primary font-medium">الرئيسية</button>
                    <button onClick={() => setPage('admin')} className="text-gray-600 hover:text-primary font-medium">لوحة التحكم</button>
                    <button onClick={onLogout} className="text-gray-600 hover:text-primary font-medium">تسجيل الخروج</button>
                </nav>

                <div className="flex items-center gap-4">
                    <button onClick={() => setPage('cart')} className="relative text-gray-600 hover:text-primary">
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 py-4 animate-in slide-in-from-top-full duration-200">
                    <nav className="flex flex-col items-center gap-4">
                        <button onClick={() => { setPage('home'); setIsMobileMenuOpen(false); }} className="text-gray-600 hover:text-primary font-medium py-2">الرئيسية</button>
                        <button onClick={() => { setPage('admin'); setIsMobileMenuOpen(false); }} className="text-gray-600 hover:text-primary font-medium py-2">لوحة التحكم</button>
                        <button onClick={() => { onLogout(); setIsMobileMenuOpen(false); }} className="text-gray-600 hover:text-primary font-medium py-2">تسجيل الخروج</button>
                    </nav>
                </div>
            )}
        </header>
    );
};

const Hero = ({ content }) => {
    // Default content fallback
    const {
        title = "تسوق بذكاء، وفر أكثر مع مجموعة!",
        subtitle = "انضم إلى صفقات الشراء الجماعي ووفر على مشترياتك اليومية.",
        image = null
    } = content || {};

    return (
        <div className="relative bg-gradient-to-r from-primary to-green-400 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between overflow-hidden mb-8 mt-8 shadow-xl">
            <div className="absolute inset-0 z-0">
                {image ? (
                    <img src={image} alt="Banner Background" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
                ) : (
                    <div className="absolute inset-0 opacity-10">
                        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
                            <circle cx="20" cy="20" r="15" />
                            <circle cx="80" cy="80" r="10" />
                            <rect x="50" y="10" width="20" height="20" rx="5" />
                        </svg>
                    </div>
                )}
            </div>

            <div className="relative z-10 text-center md:text-right mb-6 md:mb-0 max-w-lg">
                <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3 drop-shadow-md">
                    {title}
                </h1>
                <p className="text-lg opacity-90 max-w-md mx-auto md:mx-0 drop-shadow-sm">
                    {subtitle}
                </p>
                <button className="mt-6 bg-white text-primary px-6 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors">
                    اكتشف الصفقات
                </button>
            </div>
            <div className="relative z-10">
                <ShoppingCart size={150} className="text-white/30 drop-shadow-xl" />
            </div>
        </div>
    );
};

const CategoryNav = ({ categories, selectedCategory, onSelect }) => {
    return (
        <div className="sticky top-16 bg-white z-40 border-b border-gray-100 overflow-x-auto no-scrollbar">
            <div className="container mx-auto px-4 flex items-center gap-2 py-3 overflow-x-auto whitespace-nowrap">
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => onSelect(cat.name)}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${selectedCategory === cat.name
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

const ProductCard = ({ product, addToCart }) => {
    const [count, setCount] = useState(1);
    const remaining = product.targetQuantity - product.soldQuantity;
    const progress = (product.soldQuantity / product.targetQuantity) * 100;

    const increment = () => setCount(c => Math.min(remaining, c + 1));
    const decrement = () => setCount(c => Math.max(1, c - 1));

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden group">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-sm font-bold text-gray-700 flex items-center gap-1 shadow-sm">
                    <Clock size={14} className="text-orange-500" /> {product.expiry}
                </div>
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{product.title}</h3>
                        <p className="text-sm text-gray-500">{product.unit}</p>
                    </div>
                    <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full">
                        {Math.round(((product.originalPrice - product.currentPrice) / product.originalPrice) * 100)}% خصم
                    </span>
                </div>

                <div className="flex items-center gap-3 mt-4 mb-4">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-400">السعر السابق</span>
                        <span className="text-sm text-gray-400 line-through font-medium">{product.originalPrice} ر.س</span>
                    </div>
                    <div className="w-px h-8 bg-gray-200"></div>
                    <div className="flex flex-col">
                        <span className="text-xs text-primary font-bold">السعر الحالي</span>
                        <span className="text-2xl font-bold text-primary">{product.currentPrice} <span className="text-sm text-gray-500 font-normal">ر.س</span></span>
                    </div>
                </div>

                <div className="bg-gray-100 rounded-full h-2.5 mb-2 overflow-hidden">
                    <div
                        className="bg-secondary h-2.5 rounded-full transition-all duration-1000 ease-out relative"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute top-0 left-0 w-full h-full bg-white/30 animate-pulse"></div>
                    </div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mb-4">
                    <span>تم بيع {product.soldQuantity} {product.unit}</span>
                    <span>متبقي {remaining} {product.unit}</span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200">
                        <button onClick={decrement} className="p-2 hover:text-primary transition-colors"><Minus size={18} /></button>
                        <span className="font-bold w-6 text-center">{count}</span>
                        <button onClick={increment} disabled={count >= remaining} className="p-2 hover:text-primary transition-colors disabled:opacity-50"><Plus size={18} /></button>
                    </div>
                    <button
                        onClick={() => addToCart(product, count)}
                        disabled={remaining === 0}
                        className="flex-1 bg-primary hover:bg-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-200 disabled:bg-gray-300 disabled:shadow-none"
                    >
                        <ShoppingCart size={20} />
                        {remaining === 0 ? 'نفذت الكمية' : 'الشراء الآن'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const AddProductModal = ({ isOpen, onClose, onAdd, categories }) => {
    const [formData, setFormData] = useState({
        title: '',
        originalPrice: '',
        currentPrice: '',
        targetQuantity: 50,
        unit: 'وزن',
        quantity: '1',
        category: categories[0]?.name || 'عام',
        expiry: '24 ساعة',
        image: ''
    });

    if (!isOpen) return null;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({
            ...formData,
            originalPrice: Number(formData.originalPrice),
            currentPrice: Number(formData.currentPrice),
            targetQuantity: Number(formData.targetQuantity),
            soldQuantity: 0,
            image: formData.image || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000",
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold">إضافة منتج جديد</h3>
                    <button onClick={onClose}><X size={24} className="text-gray-400 hover:text-red-500" /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">صورة المنتج</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-primary hover:bg-green-50 transition-colors cursor-pointer relative">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            {formData.image ? (
                                <img src={formData.image} alt="Preview" className="h-32 mx-auto rounded-lg object-contain" />
                            ) : (
                                <div className="text-gray-400">
                                    <Upload className="mx-auto mb-2" />
                                    <span className="text-sm">اضغط لرفع صورة</span>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">اسم المنتج</label>
                        <input required type="text" className="w-full p-3 border rounded-xl" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">السعر السابق</label>
                            <input required type="number" className="w-full p-3 border rounded-xl" value={formData.originalPrice} onChange={e => setFormData({ ...formData, originalPrice: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">السعر الحالي</label>
                            <input required type="number" className="w-full p-3 border rounded-xl text-green-600 font-bold" value={formData.currentPrice} onChange={e => setFormData({ ...formData, currentPrice: e.target.value })} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">نوع الوحدة</label>
                            <select className="w-full p-3 border rounded-xl bg-white" value={formData.unit} onChange={e => setFormData({ ...formData, unit: e.target.value })}>
                                <option value="وزن">وزن</option>
                                <option value="كرتون">كرتون</option>
                                <option value="شوال">شوال</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">القيمة (مثال: 5 كجم)</label>
                            <input required type="text" className="w-full p-3 border rounded-xl" value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">القسم</label>
                        <select className="w-full p-3 border rounded-xl bg-white" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                            {categories.filter(c => c.id !== 'all').map(c => (
                                <option key={c.id} value={c.name}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">الكمية الاجمالية للمجموعة</label>
                        <input required type="number" className="w-full p-3 border rounded-xl" value={formData.targetQuantity} onChange={e => setFormData({ ...formData, targetQuantity: e.target.value })} />
                    </div>

                    <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-green-600 mt-4">إضافة المنتج</button>
                </form>
            </div>
        </div>
    );
};

const AdminDashboard = ({ products, categories, updateProduct, addProduct, addCategory, deleteCategory, heroContent, updateHeroContent }) => {
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [heroForm, setHeroForm] = useState(heroContent);

    const handleHeroChange = (field, value) => {
        setHeroForm(prev => ({ ...prev, [field]: value }));
    };

    const handleHeroImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleHeroChange('image', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const saveHero = () => {
        updateHeroContent(heroForm);
    };

    const startEdit = (product) => {
        setEditingId(product.id);
        setEditForm({ ...product });
    };

    const handleSave = () => {
        updateProduct(editForm);
        setEditingId(null);
    };

    const handleAddCategory = (e) => {
        e.preventDefault();
        if (newCategoryName) {
            addCategory(newCategoryName);
            setNewCategoryName('');
        }
    };

    return (
        <div className="p-4 space-y-6">
            {/* Hero Management */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Settings size={20} /> تخصيص البنر الرئيسي</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">العنوان الرئيسي</label>
                            <input type="text" className="w-full p-2 border rounded-xl" value={heroForm.title} onChange={e => handleHeroChange('title', e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">النص الفرعي</label>
                            <textarea className="w-full p-2 border rounded-xl" rows="3" value={heroForm.subtitle} onChange={e => handleHeroChange('subtitle', e.target.value)}></textarea>
                        </div>
                        <button onClick={saveHero} className="bg-primary text-white px-6 py-2 rounded-xl font-bold hover:bg-green-600 transition-colors">حفظ التغييرات</button>
                    </div>
                    <div className="space-y-4">
                        <label className="block text-sm font-bold text-gray-700 mb-1">صورة الخلفية</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-primary transition-colors relative h-40 flex items-center justify-center overflow-hidden group">
                            <input type="file" accept="image/*" onChange={handleHeroImageUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                            {heroForm.image ? (
                                <img src={heroForm.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-70" />
                            ) : (
                                <div className="text-gray-400">
                                    <Upload className="mx-auto mb-2" />
                                    <span>اضغط لتغيير الصورة</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Theme Management */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Settings size={20} /> ألوان الموقع</h2>
                <div className="flex gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">اللون الرئيسي</label>
                        <div className="flex items-center gap-2">
                            <input type="color" className="w-12 h-12 rounded cursor-pointer"
                                onChange={(e) => {
                                    document.documentElement.style.setProperty('--color-primary', e.target.value);
                                }}
                                defaultValue="#10B981"
                            />
                            <span className="text-xs text-gray-500">اختر لون الهوية</span>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">اللون الثانوي</label>
                        <div className="flex items-center gap-2">
                            <input type="color" className="w-12 h-12 rounded cursor-pointer"
                                onChange={(e) => {
                                    document.documentElement.style.setProperty('--color-secondary', e.target.value);
                                }}
                                defaultValue="#F59E0B"
                            />
                            <span className="text-xs text-gray-500">اختر لون التمييز</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Management */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Menu size={20} /> إدارة الأقسام</h2>
                <div className="flex flex-wrap gap-2 mb-4">
                    {categories.filter(c => c.id !== 'all').map(cat => (
                        <span key={cat.id} className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-2">
                            {cat.name}
                            <button onClick={() => deleteCategory(cat.id)} className="text-red-500 hover:text-red-700"><X size={14} /></button>
                        </span>
                    ))}
                </div>
                <form onSubmit={handleAddCategory} className="flex gap-2">
                    <input
                        type="text"
                        placeholder="اسم القسم الجديد..."
                        className="flex-1 p-2 border rounded-xl"
                        value={newCategoryName}
                        onChange={e => setNewCategoryName(e.target.value)}
                    />
                    <button type="submit" className="bg-secondary text-white px-4 py-2 rounded-xl font-bold">إضافة</button>
                </form>
            </div>

            {/* Product Management */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Settings className="text-gray-600" />
                        المنتجات
                    </h2>
                    <button onClick={() => setIsAddModalOpen(true)} className="bg-primary text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-green-600 transition-colors">
                        <Plus size={20} /> إضافة منتج
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-right">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="p-4 rounded-tr-xl">المنتج</th>
                                <th className="p-4">قبل الخصم</th>
                                <th className="p-4">بعد الخصم</th>
                                <th className="p-4">الوحدة</th>
                                <th className="p-4 rounded-tl-xl">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map(product => (
                                <tr key={product.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-medium">{product.title}</td>
                                    <td className="p-4 text-gray-400">
                                        {editingId === product.id ? (
                                            <input
                                                type="number"
                                                value={editForm.originalPrice}
                                                onChange={e => setEditForm({ ...editForm, originalPrice: Number(e.target.value) })}
                                                className="w-20 p-2 border rounded"
                                            />
                                        ) : product.originalPrice}
                                    </td>
                                    <td className="p-4 text-green-600 font-bold">
                                        {editingId === product.id ? (
                                            <input
                                                type="number"
                                                value={editForm.currentPrice}
                                                onChange={e => setEditForm({ ...editForm, currentPrice: Number(e.target.value) })}
                                                className="w-20 p-2 border rounded"
                                            />
                                        ) : product.currentPrice}
                                    </td>
                                    <td className="p-4">{product.unit}</td>
                                    <td className="p-4">
                                        {editingId === product.id ? (
                                            <button onClick={handleSave} className="text-green-600 font-bold">حفظ</button>
                                        ) : (
                                            <button onClick={() => startEdit(product)} className="text-blue-500 hover:text-blue-700">تعديل</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AddProductModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={addProduct}
                categories={categories}
            />
        </div>
    );
};

const Cart = ({ cart, updateQuantity, removeFromCart, setPage }) => {
    const total = cart.reduce((sum, item) => sum + (item.currentPrice * item.count), 0);

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
                <ShoppingCart size={64} className="text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">سلتك فارغة</h2>
                <p className="text-gray-500 mb-6">لم تقم بإضافة أي منتجات بعد</p>
                <button onClick={() => setPage('home')} className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors">
                    تصفح المنتجات
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">سلة المشتريات</h1>
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="lg:w-2/3 space-y-4">
                    {cart.map(item => (
                        <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
                            <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-lg" />
                            <div className="flex-1">
                                <h3 className="font-bold text-lg">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.originalPrice} ر.س / {item.unit}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center bg-gray-50 rounded-lg border">
                                    <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-gray-200 rounded-r-lg"><Minus size={16} /></button>
                                    <span className="w-8 text-center font-bold">{item.count}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-gray-200 rounded-l-lg"><Plus size={16} /></button>
                                </div>
                                <div className="font-bold text-lg text-primary w-20 text-center">
                                    {(item.currentPrice * item.count)} ر.س
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2">
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:w-1/3">
                    <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24">
                        <h2 className="text-xl font-bold mb-4">ملخص الطلب</h2>
                        <div className="space-y-2 mb-6 text-gray-600">
                            <div className="flex justify-between">
                                <span>المجموع الفرعي</span>
                                <span>{total} ر.س</span>
                            </div>
                            <div className="flex justify-between">
                                <span>الضريبة (15%)</span>
                                <span>{(total * 0.15).toFixed(2)} ر.س</span>
                            </div>
                            <div className="border-t border-gray-100 my-2 pt-2 flex justify-between font-bold text-lg text-gray-900">
                                <span>الإجمالي</span>
                                <span className="text-primary">{(total * 1.15).toFixed(2)} ر.س</span>
                            </div>
                        </div>
                        <button className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-green-600 shadow-lg shadow-green-200 mb-3 block text-center">
                            إتمام الشراء
                        </button>
                        <button className="w-full bg-secondary text-white font-bold py-4 rounded-xl hover:bg-amber-600 shadow-lg shadow-amber-200 flex items-center justify-center gap-2">
                            <Package size={20} />
                            شراء للمجموعة
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Mock Data ---
const INITIAL_PRODUCTS = [
    {
        id: 1,
        title: "صندوق طماطم محمي (5 كجم)",
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000",
        originalPrice: 45,
        currentPrice: 25,
        unit: "كرتون",
        quantity: "5",
        category: "المواد الغذائية",
        expiry: "24 ساعة",
        targetQuantity: 50,
        soldQuantity: 15
    },
    {
        id: 2,
        title: "بيبسي علب (كرتون 24)",
        image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&q=80&w=1000",
        originalPrice: 75,
        currentPrice: 60,
        unit: "كرتون",
        quantity: "24",
        category: "المشروبات الغازية",
        expiry: "12 ساعة",
        targetQuantity: 100,
        soldQuantity: 45
    },
    {
        id: 3,
        title: "ارز بسمتي (10 كجم)",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1000",
        originalPrice: 90,
        currentPrice: 65,
        unit: "شوال",
        quantity: "10",
        category: "المواد الغذائية",
        expiry: "48 ساعة",
        targetQuantity: 40,
        soldQuantity: 10
    },
    {
        id: 4,
        title: "مسحوق غسيل (5 كجم)",
        image: "https://images.unsplash.com/photo-1584620023465-b1a9fe2a3f7f?auto=format&fit=crop&q=80&w=1000",
        originalPrice: 45,
        currentPrice: 30,
        unit: "كيس",
        quantity: "5",
        category: "المنظفات",
        expiry: "72 ساعة",
        targetQuantity: 60,
        soldQuantity: 25
    }
];

const INITIAL_CATEGORIES = [
    { id: 'all', name: 'الرئيسية', icon: 'Home' },
    { id: 'drinks', name: 'المشروبات الغازية', icon: 'Coffee' },
    { id: 'food', name: 'المواد الغذائية', icon: 'Utensils' },
    { id: 'cleaning', name: 'المنظفات', icon: 'Sparkles' }
];

// --- Main Application ---
const App = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [page, setPage] = useState('home'); // home, admin, cart
    const [cart, setCart] = useState([]);
    const [products, setProducts] = useState(INITIAL_PRODUCTS);
    const [categories, setCategories] = useState(INITIAL_CATEGORIES);
    const [selectedCategory, setSelectedCategory] = useState('الرئيسية');
    const [heroContent, setHeroContent] = useState({
        title: "تسوق بذكاء، وفر أكثر مع مجموعة!",
        subtitle: "انضم إلى صفقات الشراء الجماعي ووفر على مشترياتك اليومية.",
        image: null
    });
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    const updateHeroContent = (newContent) => {
        setHeroContent(newContent);
        showToast('تم تحديث البنر الرئيسي بنجاح');
    };

    const toggleAdmin = () => setPage('admin');

    const addToCart = (product, count = 1) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, count: item.count + count } : item);
            }
            return [...prev, { ...product, count }];
        });
        showToast(`تم إضافة ${product.title} (${count}) إلى السلة`);
    };

    const updateQuantity = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                return { ...item, count: Math.max(1, item.count + delta) };
            }
            return item;
        }));
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const addProduct = (newProduct) => {
        setProducts([...products, { ...newProduct, id: Date.now(), currentBuyers: 0 }]); // Ensure ID is unique
        showToast('تم إضافة المنتج بنجاح');
    };

    const updateProduct = (updatedProduct) => {
        setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
        showToast('تم تحديث المنتج');
    };

    const addCategory = (name) => {
        const id = name.toLowerCase().replace(/\s+/g, '-');
        setCategories([...categories, { id, name, icon: 'Circle' }]);
        showToast(`تم إضافة قسم ${name}`);
    };

    const deleteCategory = (id) => {
        setCategories(categories.filter(c => c.id !== id));
        showToast('تم حذف القسم');
    };

    if (!isLoggedIn) {
        return <AuthPage onLogin={() => setIsLoggedIn(true)} />;
    }

    const filteredProducts = selectedCategory === 'الرئيسية'
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="min-h-screen pb-20">
            <Header
                cartCount={cart.reduce((sum, item) => sum + item.count, 0)}
                toggleAdmin={toggleAdmin}
                setPage={setPage}
                onLogout={() => setIsLoggedIn(false)}
            />

            <main className="pt-20">
                {page === 'home' && (
                    <>
                        <CategoryNav
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onSelect={setSelectedCategory}
                        />

                        {selectedCategory === 'الرئيسية' && <Hero content={heroContent} />}

                        <div className="container mx-auto px-4 mt-8">
                            <div className="flex items-center justify-between mb-6 mt-6">
                                <h2 className="text-xl font-bold text-gray-800">
                                    {selectedCategory === 'الرئيسية' ? 'أحدث العروض' : selectedCategory}
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        addToCart={addToCart}
                                    />
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {page === 'admin' && (
                    <div className="container mx-auto px-4 py-8">
                        <AdminDashboard
                            products={products}
                            categories={categories}
                            updateProduct={updateProduct}
                            addProduct={addProduct}
                            addCategory={addCategory}
                            deleteCategory={deleteCategory}
                            heroContent={heroContent}
                            updateHeroContent={updateHeroContent}
                        />
                    </div>
                )}

                {page === 'cart' && (
                    <Cart
                        cart={cart}
                        updateQuantity={updateQuantity}
                        removeFromCart={removeFromCart}
                        setPage={setPage}
                    />
                )}
            </main>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
};

export default App;
