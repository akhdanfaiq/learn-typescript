/**
 * An online marketplace sells thousands of products every day. 
 * To display complete product information, the system stores a product code, product name, selling price, 
 * stock quantity, product weight, average customer rating, and whether the product is currently discounted.
 * 
 * Task:
 * 1. Define a proper type for the product information.
 * 2. Implement a type that you defined on 3 products data.
 * 
 * display the product data using console.log.
 */

type Product = {
  productCode: string;
  productName: string;
  sellingPrice: number;
  stockQuantity: number;
  productWeight: number;
  customerRating: number;
  discounted: boolean;
};

const products: Product[] = [
  {
    productCode: "PRD001",
    productName: "Mechanical Keyboard",
    sellingPrice: 750000,
    stockQuantity: 25,
    productWeight: 0.85,
    customerRating: 4.8,
    discounted: true,
  },
  {
    productCode: "PRD002",
    productName: "Wireless Mouse",
    sellingPrice: 250000,
    stockQuantity: 50,
    productWeight: 0.12,
    customerRating: 4.6,
    discounted: false,
  },
  {
    productCode: "PRD003",
    productName: "Gaming Headset",
    sellingPrice: 450000,
    stockQuantity: 15,
    productWeight: 0.35,
    customerRating: 4.7,
    discounted: true,
  },
];

console.log(products);