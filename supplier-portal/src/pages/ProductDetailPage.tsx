import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useToast } from '../utils/useToast';
import { Input, Textarea, Select } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import { ToastContainer } from '../components/common/Toast';
import type { ProductStatus, ProductCategory } from '../types';
import './ProductDetailPage.css';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, updateProduct } = useApp();
  const { toasts, showToast, removeToast } = useToast();

  const product = products.find(p => p.id === id);

  const [formData, setFormData] = useState({
    productName: '',
    category: 'Sofa' as ProductCategory,
    color: '',
    material: '',
    weight: '',
    weightUnit: 'kg' as 'kg' | 'g',
    width: '',
    height: '',
    depth: '',
    collectionName: '',
    season: '',
    description: '',
    status: 'Pending Review' as ProductStatus,
  });

  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.productName,
        category: product.category,
        color: product.color,
        material: product.material,
        weight: product.weight.toString(),
        weightUnit: product.weightUnit,
        width: product.dimensions.width.toString(),
        height: product.dimensions.height.toString(),
        depth: product.dimensions.depth.toString(),
        collectionName: product.collectionName,
        season: product.season,
        description: product.description,
        status: product.status,
      });
    }
  }, [product]);

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="not-found">
            <h1>Product Not Found</h1>
            <Button onClick={() => navigate('/admin')}>Back to Admin</Button>
          </div>
        </div>
      </div>
    );
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateProduct(product.id, {
      productName: formData.productName,
      category: formData.category,
      color: formData.color,
      material: formData.material,
      weight: parseFloat(formData.weight),
      weightUnit: formData.weightUnit,
      dimensions: {
        width: parseFloat(formData.width),
        height: parseFloat(formData.height),
        depth: parseFloat(formData.depth),
      },
      collectionName: formData.collectionName,
      season: formData.season,
      description: formData.description,
      status: formData.status,
    });
    showToast('Product updated successfully!', 'success');
  };

  const handleArchive = () => {
    if (window.confirm('Are you sure you want to archive this product?')) {
      updateProduct(product.id, { status: 'Archived' });
      showToast('Product archived', 'info');
      navigate('/admin');
    }
  };

  return (
    <div className="product-detail-page">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <header className="detail-header">
        <div className="container">
          <div className="header-content">
            <Button variant="ghost" onClick={() => navigate('/admin')}>
              ← Back to Products
            </Button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="detail-container">
          <div className="detail-sidebar">
            <div className="product-image-section">
              <img src={product.image} alt={product.productName} className="product-detail-image" />
            </div>
            <div className="product-meta-section">
              <div className="meta-item">
                <span className="meta-label">Supplier:</span>
                <span className="meta-value">{product.supplierName}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Upload Date:</span>
                <span className="meta-value">{new Date(product.uploadDate).toLocaleString()}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Current Status:</span>
                <StatusBadge status={product.status} />
              </div>
            </div>
          </div>

          <div className="detail-main">
            <h1 className="detail-title">Edit Product Details</h1>

            <div className="detail-form">
              <div className="form-grid">
                <Input
                  label="Product Name"
                  name="productName"
                  value={formData.productName}
                  onChange={handleInputChange}
                />

                <Select
                  label="Category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option value="Sofa">Sofa</option>
                  <option value="Chair">Chair</option>
                  <option value="Table">Table</option>
                  <option value="Fabric">Fabric</option>
                  <option value="Other">Other</option>
                </Select>

                <Input
                  label="Color"
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
                />

                <Input
                  label="Material"
                  name="material"
                  value={formData.material}
                  onChange={handleInputChange}
                />

                <div className="weight-group">
                  <Input
                    label="Weight"
                    name="weight"
                    type="number"
                    step="0.01"
                    value={formData.weight}
                    onChange={handleInputChange}
                  />
                  <Select
                    label="Unit"
                    name="weightUnit"
                    value={formData.weightUnit}
                    onChange={handleInputChange}
                  >
                    <option value="kg">kg</option>
                    <option value="g">g</option>
                  </Select>
                </div>

                <Input
                  label="Width (cm)"
                  name="width"
                  type="number"
                  value={formData.width}
                  onChange={handleInputChange}
                />

                <Input
                  label="Height (cm)"
                  name="height"
                  type="number"
                  value={formData.height}
                  onChange={handleInputChange}
                />

                <Input
                  label="Depth (cm)"
                  name="depth"
                  type="number"
                  value={formData.depth}
                  onChange={handleInputChange}
                />

                <Input
                  label="Collection Name"
                  name="collectionName"
                  value={formData.collectionName}
                  onChange={handleInputChange}
                />

                <Input
                  label="Season / Year"
                  name="season"
                  value={formData.season}
                  onChange={handleInputChange}
                />

                <Select
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Pending Review">Pending Review</option>
                  <option value="Approved">Approved</option>
                  <option value="Archived">Archived</option>
                </Select>
              </div>

              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
              />

              <div className="form-actions">
                <Button variant="danger" onClick={handleArchive}>
                  Archive Product
                </Button>
                <div className="form-actions-right">
                  <Button variant="secondary" onClick={() => navigate('/admin')}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={handleSave}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
