(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/CUSTOM-AGNE/lib/mock-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOCK_CHATS",
    ()=>MOCK_CHATS,
    "MOCK_CONDUCTORES",
    ()=>MOCK_CONDUCTORES,
    "MOCK_DELIVERY_STEPS",
    ()=>MOCK_DELIVERY_STEPS,
    "MOCK_ORDENES",
    ()=>MOCK_ORDENES,
    "MOCK_PRODUCTOS",
    ()=>MOCK_PRODUCTOS,
    "MOCK_TRANSACCIONES",
    ()=>MOCK_TRANSACCIONES,
    "MOCK_USERS",
    ()=>MOCK_USERS
]);
const MOCK_USERS = [
    {
        id: "admin-1",
        email: "admin@gea.com",
        nombre: "Juan",
        apellido: "Administrador",
        rol: "ADMIN",
        password: "admin123",
        estado: "ACTIVO",
        createdAt: new Date().toISOString()
    },
    {
        id: "agr-1",
        email: "agricultor1@gea.com",
        nombre: "Carlos",
        apellido: "García",
        rol: "AGRICULTOR",
        password: "agricultor123",
        estado: "ACTIVO",
        createdAt: new Date().toISOString()
    },
    {
        id: "agr-2",
        email: "agricultor2@gea.com",
        nombre: "Rosa",
        apellido: "Mendoza",
        rol: "AGRICULTOR",
        password: "agricultor123",
        estado: "ACTIVO",
        createdAt: new Date().toISOString()
    },
    {
        id: "client-1",
        email: "cliente@gea.com",
        nombre: "María",
        apellido: "López",
        rol: "CLIENTE",
        password: "cliente123",
        estado: "ACTIVO",
        createdAt: new Date().toISOString()
    },
    {
        id: "client-2",
        email: "juancomprador@gea.com",
        nombre: "Juan",
        apellido: "Pérez",
        rol: "CLIENTE",
        password: "cliente123",
        estado: "ACTIVO",
        createdAt: new Date().toISOString()
    }
];
const MOCK_PRODUCTOS = [
    {
        id: "prod-1",
        nombre: "Tomates Frescos Roma",
        descripcion: "Tomates rojos orgánicos de la mejor calidad, cosecha reciente",
        precioTonelada: 1200,
        imagen: "/placeholder.jpg",
        agricultorId: "agr-1",
        stockToneladas: 50,
        categoria: "Verduras",
        unidadMinima: 1,
        createdAt: new Date().toISOString()
    },
    {
        id: "prod-2",
        nombre: "Papas Nativas Andinas",
        descripcion: "Papas de variedades nativas peruanas, cultivadas sin pesticidas",
        precioTonelada: 800,
        imagen: "/placeholder.jpg",
        agricultorId: "agr-1",
        stockToneladas: 150,
        categoria: "Tubérculos",
        unidadMinima: 2,
        createdAt: new Date().toISOString()
    },
    {
        id: "prod-3",
        nombre: "Zanahorias Orgánicas",
        descripcion: "Zanahorias cultivadas sin químicos, premium quality",
        precioTonelada: 950,
        imagen: "/placeholder.jpg",
        agricultorId: "agr-2",
        stockToneladas: 75,
        categoria: "Verduras",
        unidadMinima: 1,
        createdAt: new Date().toISOString()
    },
    {
        id: "prod-4",
        nombre: "Lechuga Hidropónica",
        descripcion: "Lechuga fresca sin pesticidas, empaque especial",
        precioTonelada: 1500,
        imagen: "/placeholder.jpg",
        agricultorId: "agr-2",
        stockToneladas: 30,
        categoria: "Verduras",
        unidadMinima: 0.5,
        createdAt: new Date().toISOString()
    },
    {
        id: "prod-5",
        nombre: "Choclos de Maíz",
        descripcion: "Maíz dulce fresco, recién cosechado",
        precioTonelada: 600,
        imagen: "/placeholder.jpg",
        agricultorId: "agr-1",
        stockToneladas: 100,
        categoria: "Granos",
        unidadMinima: 2,
        createdAt: new Date().toISOString()
    }
];
const MOCK_CONDUCTORES = [
    {
        id: "cond-1",
        nombre: "Pedro",
        apellido: "Sánchez",
        email: "pedro.conductor@gea.com",
        telefono: "987654321",
        vehiculo: {
            placa: "ABC-123",
            capacidad: 10,
            tipo: "Camión refrigerado"
        },
        estado: "DISPONIBLE",
        calificacion: 4.8,
        ordenes: [],
        createdAt: new Date().toISOString()
    },
    {
        id: "cond-2",
        nombre: "Luis",
        apellido: "Morales",
        email: "luis.conductor@gea.com",
        telefono: "987654322",
        vehiculo: {
            placa: "XYZ-789",
            capacidad: 8,
            tipo: "Camión refrigerado"
        },
        estado: "DISPONIBLE",
        calificacion: 4.6,
        ordenes: [],
        createdAt: new Date().toISOString()
    },
    {
        id: "cond-3",
        nombre: "Miguel",
        apellido: "Ramírez",
        email: "miguel.conductor@gea.com",
        telefono: "987654323",
        vehiculo: {
            placa: "DEF-456",
            capacidad: 12,
            tipo: "Camión refrigerado"
        },
        estado: "DISPONIBLE",
        calificacion: 4.9,
        ordenes: [],
        createdAt: new Date().toISOString()
    }
];
const MOCK_ORDENES = [
    {
        id: "orden-1",
        clienteId: "client-1",
        agricultorId: "agr-1",
        conductoraId: "cond-1",
        productos: [
            {
                productoId: "prod-1",
                cantidad: 5,
                precioUnitario: 1200
            },
            {
                productoId: "prod-2",
                cantidad: 3,
                precioUnitario: 800
            }
        ],
        totalToneladas: 8,
        montoTotal: 8400,
        direccacion: "Av. Primavera 123, Lima",
        estado: "EN_TRANSITO",
        fechaCreacion: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        paymentStatus: "PAGADO"
    }
];
const MOCK_DELIVERY_STEPS = [
    {
        id: "step-1",
        ordenId: "orden-1",
        step: "CONFIRMADA",
        descripcion: "Orden confirmada por el agricultor",
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: "step-2",
        ordenId: "orden-1",
        step: "EMPACADA",
        descripcion: "Productos empacados y listos para transporte",
        timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: "step-3",
        ordenId: "orden-1",
        step: "EN_TRANSITO",
        descripcion: "En ruta con el conductor Pedro Sánchez",
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
    }
];
const MOCK_CHATS = [
    {
        id: "chat-1",
        ordenId: "orden-1",
        senderId: "client-1",
        senderName: "María López",
        receiverId: "agr-1",
        mensaje: "Hola, confirmo que necesito los tomates para el martes",
        tipo: "TEXTO",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        leido: true
    },
    {
        id: "chat-2",
        ordenId: "orden-1",
        senderId: "agr-1",
        senderName: "Carlos García",
        receiverId: "client-1",
        mensaje: "Perfecto, tendrás los tomates frescos en la mañana",
        tipo: "TEXTO",
        timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
        leido: true
    }
];
const MOCK_TRANSACCIONES = [
    {
        id: "trans-1",
        ordenId: "orden-1",
        monto: 8400,
        tipo: "COMPRA",
        metodo: "TARJETA",
        estado: "COMPLETADA",
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/CUSTOM-AGNE/contexts/AuthContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/lib/mock-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const AuthProvider = ({ children })=>{
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            setMounted(true);
            const storedUser = localStorage.getItem("user");
            if (storedUser) {
                try {
                    setUser(JSON.parse(storedUser));
                } catch (e) {
                    localStorage.removeItem("user");
                }
            }
            setLoading(false);
        }
    }["AuthProvider.useEffect"], []);
    const login = async (email, password)=>{
        try {
            // Buscar en usuarios regulares
            const foundUser = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_USERS"].find((u)=>u.email === email && u.password === password);
            if (foundUser) {
                const userData = {
                    id: foundUser.id,
                    email: foundUser.email,
                    nombre: foundUser.nombre,
                    apellido: foundUser.apellido,
                    rol: foundUser.rol,
                    estado: foundUser.estado
                };
                setUser(userData);
                localStorage.setItem("user", JSON.stringify(userData));
                return true;
            }
            const foundConductor = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_CONDUCTORES"].find((c)=>c.email === email);
            if (foundConductor && email === "pedro.conductor@gea.com" && password === "conductor123") {
                const userData = {
                    id: foundConductor.id,
                    email: foundConductor.email,
                    nombre: foundConductor.nombre,
                    apellido: foundConductor.apellido,
                    rol: "CONDUCTOR",
                    estado: "ACTIVO"
                };
                setUser(userData);
                localStorage.setItem("user", JSON.stringify(userData));
                return true;
            }
            throw new Error("Email o contraseña inválidos");
        } catch (error) {
            console.error("Login error:", error);
            throw error;
        }
    };
    const logout = ()=>{
        setUser(null);
        localStorage.removeItem("user");
    };
    if (!mounted) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            login,
            logout,
            loading,
            isAuthenticated: !!user
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/CUSTOM-AGNE/contexts/AuthContext.tsx",
        lineNumber: 87,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AuthProvider, "GNe1+zoziL3BfukkBIE8vZcuGoA=");
_c = AuthProvider;
const useAuth = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/CUSTOM-AGNE/contexts/CartContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const CartProvider = ({ children })=>{
    _s();
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartProvider.useEffect": ()=>{
            setMounted(true);
            const saved = localStorage.getItem("cart");
            if (saved) {
                try {
                    setItems(JSON.parse(saved));
                } catch (e) {
                    localStorage.removeItem("cart");
                }
            }
        }
    }["CartProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartProvider.useEffect": ()=>{
            if (mounted) {
                localStorage.setItem("cart", JSON.stringify(items));
            }
        }
    }["CartProvider.useEffect"], [
        items,
        mounted
    ]);
    const addToCart = (product)=>{
        setItems((prev)=>{
            const existing = prev.find((i)=>i.id === product.id);
            if (existing) {
                return prev.map((i)=>i.id === product.id ? {
                        ...i,
                        quantity: i.quantity + 1
                    } : i);
            }
            return [
                ...prev,
                {
                    ...product,
                    quantity: 1
                }
            ];
        });
    };
    const removeFromCart = (id)=>setItems((prev)=>prev.filter((i)=>i.id !== id));
    const updateQuantity = (id, qty)=>{
        if (qty < 1) return removeFromCart(id);
        setItems((prev)=>prev.map((i)=>i.id === id ? {
                    ...i,
                    quantity: qty
                } : i));
    };
    const clearCart = ()=>{
        setItems([]);
        localStorage.removeItem("cart");
    };
    const total = items.reduce((sum, i)=>sum + i.price * i.quantity, 0);
    const itemCount = items.reduce((sum, i)=>sum + i.quantity, 0);
    if (!mounted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
            value: {
                items: [],
                addToCart: ()=>{},
                removeFromCart: ()=>{},
                updateQuantity: ()=>{},
                clearCart: ()=>{},
                total: 0,
                itemCount: 0
            },
            children: children
        }, void 0, false, {
            fileName: "[project]/Desktop/CUSTOM-AGNE/contexts/CartContext.tsx",
            lineNumber: 76,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: {
            items,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            total,
            itemCount
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/CUSTOM-AGNE/contexts/CartContext.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(CartProvider, "Yx/Oflb9DESUSy9E5gyJIMlo99I=");
_c = CartProvider;
const useCart = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
    if (!context) throw new Error("useCart must be used within CartProvider");
    return context;
};
_s1(useCart, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "CartProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/CUSTOM-AGNE/contexts/DataContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataProvider",
    ()=>DataProvider,
    "useData",
    ()=>useData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/lib/mock-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const DataContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const DataProvider = ({ children })=>{
    _s();
    const [productos, setProductos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTOS"]);
    const [ordenes, setOrdenes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_ORDENES"]);
    const [conductores, setConductores] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_CONDUCTORES"]);
    const [mensajes, setMensajes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_CHATS"]);
    const [deliverySteps, setDeliverySteps] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_DELIVERY_STEPS"]);
    const [transacciones, setTransacciones] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_TRANSACCIONES"]);
    // Productos
    const agregarProducto = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[agregarProducto]": (producto)=>{
            setProductos({
                "DataProvider.useCallback[agregarProducto]": (prev)=>[
                        ...prev,
                        producto
                    ]
            }["DataProvider.useCallback[agregarProducto]"]);
            localStorage.setItem("productos", JSON.stringify([
                ...productos,
                producto
            ]));
        }
    }["DataProvider.useCallback[agregarProducto]"], [
        productos
    ]);
    const actualizarProducto = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[actualizarProducto]": (id, changes)=>{
            setProductos({
                "DataProvider.useCallback[actualizarProducto]": (prev)=>prev.map({
                        "DataProvider.useCallback[actualizarProducto]": (p)=>p.id === id ? {
                                ...p,
                                ...changes
                            } : p
                    }["DataProvider.useCallback[actualizarProducto]"])
            }["DataProvider.useCallback[actualizarProducto]"]);
        }
    }["DataProvider.useCallback[actualizarProducto]"], []);
    const eliminarProducto = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[eliminarProducto]": (id)=>{
            setProductos({
                "DataProvider.useCallback[eliminarProducto]": (prev)=>prev.filter({
                        "DataProvider.useCallback[eliminarProducto]": (p)=>p.id !== id
                    }["DataProvider.useCallback[eliminarProducto]"])
            }["DataProvider.useCallback[eliminarProducto]"]);
        }
    }["DataProvider.useCallback[eliminarProducto]"], []);
    // Órdenes
    const crearOrden = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[crearOrden]": (orden)=>{
            setOrdenes({
                "DataProvider.useCallback[crearOrden]": (prev)=>[
                        ...prev,
                        orden
                    ]
            }["DataProvider.useCallback[crearOrden]"]);
        }
    }["DataProvider.useCallback[crearOrden]"], []);
    const actualizarOrden = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[actualizarOrden]": (id, changes)=>{
            setOrdenes({
                "DataProvider.useCallback[actualizarOrden]": (prev)=>prev.map({
                        "DataProvider.useCallback[actualizarOrden]": (o)=>o.id === id ? {
                                ...o,
                                ...changes
                            } : o
                    }["DataProvider.useCallback[actualizarOrden]"])
            }["DataProvider.useCallback[actualizarOrden]"]);
        }
    }["DataProvider.useCallback[actualizarOrden]"], []);
    const obtenerOrdenesPorCliente = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerOrdenesPorCliente]": (clienteId)=>ordenes.filter({
                "DataProvider.useCallback[obtenerOrdenesPorCliente]": (o)=>o.clienteId === clienteId
            }["DataProvider.useCallback[obtenerOrdenesPorCliente]"])
    }["DataProvider.useCallback[obtenerOrdenesPorCliente]"], [
        ordenes
    ]);
    const obtenerOrdenesPorAgricultor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerOrdenesPorAgricultor]": (agricultorId)=>ordenes.filter({
                "DataProvider.useCallback[obtenerOrdenesPorAgricultor]": (o)=>o.agricultorId === agricultorId
            }["DataProvider.useCallback[obtenerOrdenesPorAgricultor]"])
    }["DataProvider.useCallback[obtenerOrdenesPorAgricultor]"], [
        ordenes
    ]);
    const obtenerOrdenesPorConductor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerOrdenesPorConductor]": (conductoraId)=>ordenes.filter({
                "DataProvider.useCallback[obtenerOrdenesPorConductor]": (o)=>o.conductoraId === conductoraId
            }["DataProvider.useCallback[obtenerOrdenesPorConductor]"])
    }["DataProvider.useCallback[obtenerOrdenesPorConductor]"], [
        ordenes
    ]);
    // Conductores
    const crearConductor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[crearConductor]": (conductor)=>{
            setConductores({
                "DataProvider.useCallback[crearConductor]": (prev)=>[
                        ...prev,
                        conductor
                    ]
            }["DataProvider.useCallback[crearConductor]"]);
        }
    }["DataProvider.useCallback[crearConductor]"], []);
    const actualizarConductor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[actualizarConductor]": (id, changes)=>{
            setConductores({
                "DataProvider.useCallback[actualizarConductor]": (prev)=>prev.map({
                        "DataProvider.useCallback[actualizarConductor]": (c)=>c.id === id ? {
                                ...c,
                                ...changes
                            } : c
                    }["DataProvider.useCallback[actualizarConductor]"])
            }["DataProvider.useCallback[actualizarConductor]"]);
        }
    }["DataProvider.useCallback[actualizarConductor]"], []);
    const obtenerConductoresDisponibles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerConductoresDisponibles]": ()=>conductores.filter({
                "DataProvider.useCallback[obtenerConductoresDisponibles]": (c)=>c.estado === "DISPONIBLE"
            }["DataProvider.useCallback[obtenerConductoresDisponibles]"])
    }["DataProvider.useCallback[obtenerConductoresDisponibles]"], [
        conductores
    ]);
    // Chat
    const enviarMensaje = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[enviarMensaje]": (mensaje)=>{
            setMensajes({
                "DataProvider.useCallback[enviarMensaje]": (prev)=>[
                        ...prev,
                        mensaje
                    ]
            }["DataProvider.useCallback[enviarMensaje]"]);
        }
    }["DataProvider.useCallback[enviarMensaje]"], []);
    const obtenerMensajesPorOrden = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerMensajesPorOrden]": (ordenId)=>mensajes.filter({
                "DataProvider.useCallback[obtenerMensajesPorOrden]": (m)=>m.ordenId === ordenId
            }["DataProvider.useCallback[obtenerMensajesPorOrden]"])
    }["DataProvider.useCallback[obtenerMensajesPorOrden]"], [
        mensajes
    ]);
    const obtenerConversacion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerConversacion]": (usuario1Id, usuario2Id)=>mensajes.filter({
                "DataProvider.useCallback[obtenerConversacion]": (m)=>m.senderId === usuario1Id && m.receiverId === usuario2Id || m.senderId === usuario2Id && m.receiverId === usuario1Id
            }["DataProvider.useCallback[obtenerConversacion]"])
    }["DataProvider.useCallback[obtenerConversacion]"], [
        mensajes
    ]);
    // Entregas
    const agregarDeliveryStep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[agregarDeliveryStep]": (step)=>{
            setDeliverySteps({
                "DataProvider.useCallback[agregarDeliveryStep]": (prev)=>[
                        ...prev,
                        step
                    ]
            }["DataProvider.useCallback[agregarDeliveryStep]"]);
        }
    }["DataProvider.useCallback[agregarDeliveryStep]"], []);
    const obtenerDeliveryStepsPorOrden = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerDeliveryStepsPorOrden]": (ordenId)=>deliverySteps.filter({
                "DataProvider.useCallback[obtenerDeliveryStepsPorOrden]": (d)=>d.ordenId === ordenId
            }["DataProvider.useCallback[obtenerDeliveryStepsPorOrden]"])
    }["DataProvider.useCallback[obtenerDeliveryStepsPorOrden]"], [
        deliverySteps
    ]);
    // Transacciones
    const crearTransaccion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[crearTransaccion]": (transaccion)=>{
            setTransacciones({
                "DataProvider.useCallback[crearTransaccion]": (prev)=>[
                        ...prev,
                        transaccion
                    ]
            }["DataProvider.useCallback[crearTransaccion]"]);
        }
    }["DataProvider.useCallback[crearTransaccion]"], []);
    const obtenerTransaccionesPorOrden = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[obtenerTransaccionesPorOrden]": (ordenId)=>transacciones.filter({
                "DataProvider.useCallback[obtenerTransaccionesPorOrden]": (t)=>t.ordenId === ordenId
            }["DataProvider.useCallback[obtenerTransaccionesPorOrden]"])
    }["DataProvider.useCallback[obtenerTransaccionesPorOrden]"], [
        transacciones
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DataContext.Provider, {
        value: {
            productos,
            agregarProducto,
            actualizarProducto,
            eliminarProducto,
            ordenes,
            crearOrden,
            actualizarOrden,
            obtenerOrdenesPorCliente,
            obtenerOrdenesPorAgricultor,
            obtenerOrdenesPorConductor,
            conductores,
            crearConductor,
            actualizarConductor,
            obtenerConductoresDisponibles,
            mensajes,
            enviarMensaje,
            obtenerMensajesPorOrden,
            obtenerConversacion,
            deliverySteps,
            agregarDeliveryStep,
            obtenerDeliveryStepsPorOrden,
            transacciones,
            crearTransaccion,
            obtenerTransaccionesPorOrden
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/CUSTOM-AGNE/contexts/DataContext.tsx",
        lineNumber: 159,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(DataProvider, "0WtkpqOBdiaPoxWpMFd/+W+94fY=");
_c = DataProvider;
const useData = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(DataContext);
    if (!context) throw new Error("useData must be used within DataProvider");
    return context;
};
_s1(useData, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "DataProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/CUSTOM-AGNE/components/Providers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Providers",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/contexts/AuthContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$contexts$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/contexts/CartContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$contexts$2f$DataContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/contexts/DataContext.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function Providers({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$contexts$2f$AuthContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$contexts$2f$DataContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$contexts$2f$CartContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartProvider"], {
                children: children
            }, void 0, false, {
                fileName: "[project]/Desktop/CUSTOM-AGNE/components/Providers.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/CUSTOM-AGNE/components/Providers.tsx",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/CUSTOM-AGNE/components/Providers.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = Providers;
var _c;
__turbopack_context__.k.register(_c, "Providers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/CUSTOM-AGNE/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
"[project]/Desktop/CUSTOM-AGNE/node_modules/@vercel/analytics/dist/next/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Analytics",
    ()=>Analytics2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// src/nextjs/index.tsx
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// src/nextjs/utils.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/navigation.js [app-client] (ecmascript)");
"use client";
;
;
// package.json
var name = "@vercel/analytics";
var version = "1.6.1";
// src/queue.ts
var initQueue = ()=>{
    if (window.va) return;
    window.va = function a(...params) {
        (window.vaq = window.vaq || []).push(params);
    };
};
// src/utils.ts
function isBrowser() {
    return typeof window !== "undefined";
}
function detectEnvironment() {
    try {
        const env = ("TURBOPACK compile-time value", "development");
        if ("TURBOPACK compile-time truthy", 1) {
            return "development";
        }
    } catch (e) {}
    return "production";
}
function setMode(mode = "auto") {
    if (mode === "auto") {
        window.vam = detectEnvironment();
        return;
    }
    window.vam = mode;
}
function getMode() {
    const mode = isBrowser() ? window.vam : detectEnvironment();
    return mode || "production";
}
function isDevelopment() {
    return getMode() === "development";
}
function computeRoute(pathname, pathParams) {
    if (!pathname || !pathParams) {
        return pathname;
    }
    let result = pathname;
    try {
        const entries = Object.entries(pathParams);
        for (const [key, value] of entries){
            if (!Array.isArray(value)) {
                const matcher = turnValueToRegExp(value);
                if (matcher.test(result)) {
                    result = result.replace(matcher, `/[${key}]`);
                }
            }
        }
        for (const [key, value] of entries){
            if (Array.isArray(value)) {
                const matcher = turnValueToRegExp(value.join("/"));
                if (matcher.test(result)) {
                    result = result.replace(matcher, `/[...${key}]`);
                }
            }
        }
        return result;
    } catch (e) {
        return pathname;
    }
}
function turnValueToRegExp(value) {
    return new RegExp(`/${escapeRegExp(value)}(?=[/?#]|$)`);
}
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function getScriptSrc(props) {
    if (props.scriptSrc) {
        return props.scriptSrc;
    }
    if (isDevelopment()) {
        return "https://va.vercel-scripts.com/v1/script.debug.js";
    }
    if (props.basePath) {
        return `${props.basePath}/insights/script.js`;
    }
    return "/_vercel/insights/script.js";
}
// src/generic.ts
function inject(props = {
    debug: true
}) {
    var _a;
    if (!isBrowser()) return;
    setMode(props.mode);
    initQueue();
    if (props.beforeSend) {
        (_a = window.va) == null ? void 0 : _a.call(window, "beforeSend", props.beforeSend);
    }
    const src = getScriptSrc(props);
    if (document.head.querySelector(`script[src*="${src}"]`)) return;
    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    script.dataset.sdkn = name + (props.framework ? `/${props.framework}` : "");
    script.dataset.sdkv = version;
    if (props.disableAutoTrack) {
        script.dataset.disableAutoTrack = "1";
    }
    if (props.endpoint) {
        script.dataset.endpoint = props.endpoint;
    } else if (props.basePath) {
        script.dataset.endpoint = `${props.basePath}/insights`;
    }
    if (props.dsn) {
        script.dataset.dsn = props.dsn;
    }
    script.onerror = ()=>{
        const errorMessage = isDevelopment() ? "Please check if any ad blockers are enabled and try again." : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
        console.log(`[Vercel Web Analytics] Failed to load script from ${src}. ${errorMessage}`);
    };
    if (isDevelopment() && props.debug === false) {
        script.dataset.debug = "false";
    }
    document.head.appendChild(script);
}
function pageview({ route, path }) {
    var _a;
    (_a = window.va) == null ? void 0 : _a.call(window, "pageview", {
        route,
        path
    });
}
// src/react/utils.ts
function getBasePath() {
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] === "undefined" || typeof __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env === "undefined") {
        return void 0;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
}
// src/react/index.tsx
function Analytics(props) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            var _a;
            if (props.beforeSend) {
                (_a = window.va) == null ? void 0 : _a.call(window, "beforeSend", props.beforeSend);
            }
        }
    }["Analytics.useEffect"], [
        props.beforeSend
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            inject({
                framework: props.framework || "react",
                basePath: props.basePath ?? getBasePath(),
                ...props.route !== void 0 && {
                    disableAutoTrack: true
                },
                ...props
            });
        }
    }["Analytics.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            if (props.route && props.path) {
                pageview({
                    route: props.route,
                    path: props.path
                });
            }
        }
    }["Analytics.useEffect"], [
        props.route,
        props.path
    ]);
    return null;
}
;
var useRoute = ()=>{
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    if (!params) {
        return {
            route: null,
            path
        };
    }
    const finalParams = Object.keys(params).length ? params : Object.fromEntries(searchParams.entries());
    return {
        route: computeRoute(path, finalParams),
        path
    };
};
function getBasePath2() {
    if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] === "undefined" || typeof __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env === "undefined") {
        return void 0;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
}
// src/nextjs/index.tsx
function AnalyticsComponent(props) {
    const { route, path } = useRoute();
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Analytics, {
        path,
        route,
        ...props,
        basePath: getBasePath2(),
        framework: "next"
    });
}
function Analytics2(props) {
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: null
    }, /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(AnalyticsComponent, {
        ...props
    }));
}
;
 //# sourceMappingURL=index.mjs.map
}),
"[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CUSTOM$2d$AGNE$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/Desktop/CUSTOM-AGNE/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=Desktop_CUSTOM-AGNE_902a6c01._.js.map