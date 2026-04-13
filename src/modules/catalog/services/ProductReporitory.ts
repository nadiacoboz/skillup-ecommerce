import { ProductDTO } from "../domain/ProductDTO";


export const mockProducts: ProductDTO[] = [
  {
    id: "p-001",
    name: "Auriculares Inalámbricos Pro",
    description: "Auriculares Bluetooth con cancelación activa de ruido.",
    price: 129.99,
    stock: 45,
    imageURL: "https://example.com/images/auriculares-pro.jpg",
    isActive: true
  },
  {
    id: "p-002",
    name: "Teclado Mecánico RGB",
    description: "Teclado mecánico con switches rojos y retroiluminación RGB.",
    price: 89.5,
    stock: 30,
    imageURL: "https://example.com/images/teclado-rgb.jpg",
    isActive: false
  },
  {
    id: "p-003",
    name: "Mouse Gamer 7200 DPI",
    description: "Mouse ergonómico con sensor óptico de alta precisión.",
    price: 39.99,
    stock: 80,
    imageURL: "https://example.com/images/mouse-gamer.jpg",
    isActive: true
  },
  {
    id: "p-004",
    name: "Monitor 27'' 144Hz",
    description: "Monitor IPS de 27 pulgadas con tasa de refresco de 144Hz.",
    price: 249.0,
    stock: 12,
    imageURL: "https://example.com/images/monitor-27.jpg",
    isActive: true
  },
  {
    id: "p-005",
    name: "Silla Ergonómica",
    description: "Silla de oficina con soporte lumbar ajustable.",
    price: 199.99,
    stock: 20,
    imageURL: "https://example.com/images/silla-ergonomica.jpg",
    isActive: true
  },
  {
    id: "p-006",
    name: "Webcam Full HD",
    description: "Cámara web 1080p con micrófono integrado.",
    price: 59.99,
    stock: 50,
    imageURL: "https://example.com/images/webcam-hd.jpg",
    isActive: true
  },
  {
    id: "p-007",
    name: "Laptop Ultrabook 14''",
    description: "Ultrabook liviana con procesador de última generación.",
    price: 899.0,
    stock: 8,
    imageURL: "https://example.com/images/ultrabook-14.jpg",
    isActive: true
  },
  {
    id: "p-008",
    name: "Smartwatch Deportivo",
    description: "Reloj inteligente con GPS y medición de ritmo cardíaco.",
    price: 149.99,
    stock: 60,
    imageURL: "https://example.com/images/smartwatch.jpg",
    isActive: true
  },
  {
    id: "p-009",
    name: "Cargador Rápido USB-C",
    description: "Cargador de 30W compatible con carga rápida.",
    price: 24.99,
    stock: 100,
    imageURL: "https://example.com/images/cargador-usbc.jpg",
    isActive: true
  },
  {
    id: "p-010",
    name: "Parlante Bluetooth Portátil",
    description: "Parlante resistente al agua con sonido envolvente.",
    price: 59.0,
    stock: 40,
    imageURL: "https://example.com/images/parlante-bluetooth.jpg",
    isActive: false
  }
];
export async function getAllProducts(): Promise<ProductDTO[]> {
    return mockProducts;
}   
