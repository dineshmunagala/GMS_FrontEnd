import React, { createContext, useContext, useState } from 'react';

const InventoryContext = createContext();

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
};

export const InventoryProvider = ({ children }) => {
  // Inventory Items
  const [items, setItems] = useState([
    { 
      id: 1, 
      sku: 'OIL-5W30-001', 
      name: 'Engine Oil 5W-30', 
      category: 'Oils & Lubricants',
      currentStock: 45,
      minLevel: 20,
      maxLevel: 100,
      reorderPoint: 30,
      costPrice: 450,
      sellingPrice: 650,
      markup: 44.4,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100',
      description: 'Premium synthetic engine oil',
      dateAdded: '2024-01-15',
      lastMovement: '2024-12-15'
    },
    { 
      id: 2, 
      sku: 'BRAKE-PAD-002', 
      name: 'Brake Pad Set', 
      category: 'Brake Parts',
      currentStock: 12,
      minLevel: 15,
      maxLevel: 50,
      reorderPoint: 20,
      costPrice: 1200,
      sellingPrice: 1800,
      markup: 50,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=100',
      description: 'High-performance ceramic brake pads',
      dateAdded: '2024-01-20',
      lastMovement: '2024-12-18'
    },
    { 
      id: 3, 
      sku: 'FILTER-AIR-003', 
      name: 'Air Filter', 
      category: 'Filters',
      currentStock: 0,
      minLevel: 10,
      maxLevel: 50,
      reorderPoint: 15,
      costPrice: 250,
      sellingPrice: 400,
      markup: 60,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=100',
      description: 'High-efficiency air filter',
      dateAdded: '2024-02-01',
      lastMovement: '2024-12-19'
    },
    { 
      id: 4, 
      sku: 'SPARK-PLUG-004', 
      name: 'Spark Plug Set', 
      category: 'Electrical',
      currentStock: 85,
      minLevel: 20,
      maxLevel: 60,
      reorderPoint: 25,
      costPrice: 350,
      sellingPrice: 550,
      markup: 57.1,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=100',
      description: 'Iridium spark plugs',
      dateAdded: '2024-02-10',
      lastMovement: '2024-12-17'
    },
    { 
      id: 5, 
      sku: 'BATTERY-12V-005', 
      name: '12V Car Battery', 
      category: 'Batteries',
      currentStock: 8,
      minLevel: 10,
      maxLevel: 30,
      reorderPoint: 12,
      costPrice: 3500,
      sellingPrice: 5000,
      markup: 42.9,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=100',
      description: 'High-capacity maintenance-free battery',
      dateAdded: '2024-02-15',
      lastMovement: '2024-12-16'
    }
  ]);

  // Purchase Orders
  const [purchaseOrders, setPurchaseOrders] = useState([
    { 
      id: 1, 
      poNumber: 'PO-2024-001', 
      vendor: 'AutoParts Suppliers Ltd',
      orderDate: '2024-12-15',
      expectedDelivery: '2024-12-22',
      totalAmount: 45000,
      status: 'Pending',
      items: [
        { itemId: 1, itemName: 'Engine Oil 5W-30', qty: 50, price: 450 },
        { itemId: 2, itemName: 'Brake Pad Set', qty: 20, price: 1200 }
      ],
      createdBy: 'John Doe',
      requiresApproval: false
    },
    { 
      id: 2, 
      poNumber: 'PO-2024-002', 
      vendor: 'Premium Parts Co',
      orderDate: '2024-12-18',
      expectedDelivery: '2024-12-25',
      totalAmount: 125000,
      status: 'Pending Approval',
      items: [
        { itemId: 4, itemName: 'Spark Plug Set', qty: 100, price: 350 },
        { itemId: 5, itemName: '12V Car Battery', qty: 30, price: 3500 }
      ],
      createdBy: 'Jane Smith',
      requiresApproval: true
    },
    { 
      id: 3, 
      poNumber: 'PO-2024-003', 
      vendor: 'Global Auto Components',
      orderDate: '2024-12-10',
      expectedDelivery: '2024-12-20',
      totalAmount: 35000,
      status: 'Received',
      items: [
        { itemId: 3, itemName: 'Air Filter', qty: 50, price: 250 }
      ],
      createdBy: 'Mike Johnson',
      requiresApproval: false
    }
  ]);

  // Vendors
  const [vendors, setVendors] = useState([
    { 
      id: 1, 
      name: 'AutoParts Suppliers Ltd', 
      contact: '+91 98765 43210',
      email: 'sales@autoparts.com',
      onTimeDelivery: 95,
      qualityRating: 4.5,
      totalPOs: 45,
      tier: 'Gold',
      status: 'Active',
      address: '123 Industrial Area, Mumbai',
      gst: '27AABCU9603R1ZM',
      paymentTerms: 'Net 30',
      since: '2023-01-15'
    },
    { 
      id: 2, 
      name: 'Premium Parts Co', 
      contact: '+91 98765 43211',
      email: 'orders@premiumparts.com',
      onTimeDelivery: 88,
      qualityRating: 4.2,
      totalPOs: 32,
      tier: 'Silver',
      status: 'Active',
      address: '456 Market Road, Delhi',
      gst: '07AABCU9603R1ZN',
      paymentTerms: 'Net 45',
      since: '2023-03-20'
    },
    { 
      id: 3, 
      name: 'Global Auto Components', 
      contact: '+91 98765 43212',
      email: 'info@globalauto.com',
      onTimeDelivery: 92,
      qualityRating: 4.7,
      totalPOs: 58,
      tier: 'Platinum',
      status: 'Active',
      address: '789 Export Zone, Bangalore',
      gst: '29AABCU9603R1ZO',
      paymentTerms: 'Net 15',
      since: '2022-11-10'
    }
  ]);

  // Stock Movements
  const [stockMovements, setStockMovements] = useState([
    { 
      id: 1, 
      date: '2024-12-19 10:30 AM', 
      itemSku: 'FILTER-AIR-003',
      itemName: 'Air Filter',
      quantity: 5,
      movementType: 'Outward',
      reference: 'JC-2024-145',
      createdBy: 'Inventory Manager',
      notes: 'Issued for job card'
    },
    { 
      id: 2, 
      date: '2024-12-18 02:15 PM', 
      itemSku: 'OIL-5W30-001',
      itemName: 'Engine Oil 5W-30',
      quantity: 20,
      movementType: 'Inward',
      reference: 'GRN-2024-089',
      createdBy: 'Inventory Manager',
      notes: 'Purchase order received'
    },
    { 
      id: 3, 
      date: '2024-12-17 11:45 AM', 
      itemSku: 'BRAKE-PAD-002',
      itemName: 'Brake Pad Set',
      quantity: 2,
      movementType: 'Adjustment',
      reference: 'ADJ-2024-012',
      createdBy: 'Inventory Manager',
      notes: 'Damaged during handling'
    }
  ]);

  // Add Item
  const addItem = (item) => {
    const newItem = {
      ...item,
      id: items.length + 1,
      dateAdded: new Date().toISOString().split('T')[0],
      lastMovement: new Date().toISOString().split('T')[0]
    };
    setItems([...items, newItem]);
  };

  // Update Item
  const updateItem = (id, updatedItem) => {
    setItems(items.map(item => item.id === id ? { ...item, ...updatedItem } : item));
  };

  // Delete Item
  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Add Purchase Order
  const addPurchaseOrder = (po) => {
    const newPO = {
      ...po,
      id: purchaseOrders.length + 1,
      poNumber: `PO-2024-${String(purchaseOrders.length + 1).padStart(3, '0')}`,
      orderDate: new Date().toISOString().split('T')[0],
      createdBy: 'Inventory Manager'
    };
    setPurchaseOrders([...purchaseOrders, newPO]);
  };

  // Update Purchase Order
  const updatePurchaseOrder = (id, updatedPO) => {
    setPurchaseOrders(purchaseOrders.map(po => po.id === id ? { ...po, ...updatedPO } : po));
  };

  // Delete Purchase Order
  const deletePurchaseOrder = (id) => {
    setPurchaseOrders(purchaseOrders.filter(po => po.id !== id));
  };

  // Add Vendor
  const addVendor = (vendor) => {
    const newVendor = {
      ...vendor,
      id: vendors.length + 1,
      totalPOs: 0,
      since: new Date().toISOString().split('T')[0]
    };
    setVendors([...vendors, newVendor]);
  };

  // Update Vendor
  const updateVendor = (id, updatedVendor) => {
    setVendors(vendors.map(vendor => vendor.id === id ? { ...vendor, ...updatedVendor } : vendor));
  };

  // Delete Vendor
  const deleteVendor = (id) => {
    setVendors(vendors.filter(vendor => vendor.id !== id));
  };

  // Add Stock Movement
  const addStockMovement = (movement) => {
    const newMovement = {
      ...movement,
      id: stockMovements.length + 1,
      date: new Date().toLocaleString('en-IN', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      createdBy: 'Inventory Manager'
    };
    setStockMovements([newMovement, ...stockMovements]);

    // Update item stock based on movement type
    if (movement.itemId) {
      const item = items.find(i => i.id === movement.itemId);
      if (item) {
        let newStock = item.currentStock;
        if (movement.movementType === 'Inward') {
          newStock += movement.quantity;
        } else if (movement.movementType === 'Outward') {
          newStock -= movement.quantity;
        } else if (movement.movementType === 'Adjustment') {
          newStock += movement.quantity; // Can be negative
        }
        updateItem(movement.itemId, { currentStock: newStock });
      }
    }
  };

  const value = {
    items,
    addItem,
    updateItem,
    deleteItem,
    purchaseOrders,
    addPurchaseOrder,
    updatePurchaseOrder,
    deletePurchaseOrder,
    vendors,
    addVendor,
    updateVendor,
    deleteVendor,
    stockMovements,
    addStockMovement
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
};
