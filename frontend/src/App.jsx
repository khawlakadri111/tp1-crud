
import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/products`;

const images = [
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700',
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700',
  'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700',
  'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=700',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700'
];

const translations = {
  fr: {
    home: 'Accueil',
    products: 'Produits',
    contact: 'Contact',
    heroTag: 'TECHNOLOGIE & INNOVATION',
    heroTitle: 'La technologie, simplement.',
    heroText: 'Découvrez une sélection de produits électroniques pour accompagner votre quotidien.',
    explore: 'Découvrir les produits',
    delivery: 'Livraison rapide',
    deliveryText: 'Partout en Tunisie',
    payment: 'Paiement sécurisé',
    paymentText: 'Achats en confiance',
    quality: 'Qualité garantie',
    qualityText: 'Produits sélectionnés',
    catalogue: 'NOTRE COLLECTION',
    title: 'Nos produits',
    subtitle: 'La technologie qui vous simplifie la vie.',
    search: 'Rechercher un produit...',
    add: 'Ajouter un produit',
    name: 'Nom du produit',
    description: 'Description',
    price: 'Prix (DT)',
    quantity: 'Quantité',
    save: 'Enregistrer',
    cancel: 'Annuler',
    edit: 'Modifier',
    delete: 'Supprimer',
    available: 'Disponible',
    stock: 'Stock',
    count: 'produit(s)',
    empty: 'Aucun produit trouvé.',
    loading: 'Chargement des produits...',
    footer: 'Votre boutique de produits électroniques en Tunisie.',
    rights: 'Tous droits réservés.',
    addSuccess: 'Produit ajouté avec succès !',
    editSuccess: 'Produit modifié avec succès !',
    deleteSuccess: 'Produit supprimé avec succès !',
    confirm: 'Voulez-vous supprimer ce produit ?',
    error: 'Une erreur est survenue. Vérifiez le serveur.',
    formTitle: 'Gestion du catalogue'
  },
  ar: {
    home: 'الرئيسية',
    products: 'المنتجات',
    contact: 'اتصل بنا',
    heroTag: 'التكنولوجيا والابتكار',
    heroTitle: 'التكنولوجيا، ببساطة.',
    heroText: 'اكتشفوا مجموعتنا من المنتجات الإلكترونية التي تسهّل حياتكم اليومية.',
    explore: 'اكتشف المنتجات',
    delivery: 'توصيل سريع',
    deliveryText: 'إلى جميع أنحاء تونس',
    payment: 'دفع آمن',
    paymentText: 'تسوّق بكل ثقة',
    quality: 'جودة مضمونة',
    qualityText: 'منتجات مختارة بعناية',
    catalogue: 'مجموعتنا',
    title: 'منتجاتنا',
    subtitle: 'تكنولوجيا تجعل حياتك أسهل.',
    search: 'ابحث عن منتج...',
    add: 'إضافة منتج',
    name: 'اسم المنتج',
    description: 'الوصف',
    price: 'السعر (د.ت)',
    quantity: 'الكمية',
    save: 'حفظ',
    cancel: 'إلغاء',
    edit: 'تعديل',
    delete: 'حذف',
    available: 'متوفر',
    stock: 'المخزون',
    count: 'منتج',
    empty: 'لم يتم العثور على منتجات.',
    loading: 'جاري تحميل المنتجات...',
    footer: 'متجرك للمنتجات الإلكترونية في تونس.',
    rights: 'جميع الحقوق محفوظة.',
    addSuccess: 'تمت إضافة المنتج بنجاح!',
    editSuccess: 'تم تعديل المنتج بنجاح!',
    deleteSuccess: 'تم حذف المنتج بنجاح!',
    confirm: 'هل تريد حذف هذا المنتج؟',
    error: 'حدث خطأ. تحقق من الخادم.',
    formTitle: 'إدارة المنتجات'
  }
};

function App() {
  const [language, setLanguage] = useState('fr');
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formVisible, setFormVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: ''
  });

  const t = translations[language];
  const isArabic = language === 'ar';

  const loadProducts = async () => {
    try {
      setError('');
      const response = await axios.get(API);
      setProducts(response.data);
    } catch (err) {
      console.error('Loading error:', err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const resetForm = () => {
    setForm({ name: '', description: '', price: '', quantity: '' });
    setEditingId(null);
    setFormVisible(false);
  };

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity)
    };

    if (!data.name || form.price === '' || form.quantity === '') return;

    try {
      if (editingId !== null) {
        await axios.put(`${API}/${editingId}`, data);
        alert(t.editSuccess);
      } else {
        await axios.post(API, data);
        alert(t.addSuccess);
      }

      resetForm();
      await loadProducts();
    } catch (err) {
      console.error('Save error:', err);
      alert(t.error);
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price ?? '',
      quantity: product.quantity ?? ''
    });
    setFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm(t.confirm)) return;

    try {
      await axios.delete(`${API}/${id}`);
      alert(t.deleteSuccess);
      await loadProducts();
    } catch (err) {
      console.error('Delete error:', err);
      alert(t.error);
    }
  };

  const filteredProducts = products.filter((product) =>
    `${product.name || ''} ${product.description || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getImage = (product, index) => {
    const name = `${product.name || ''} ${product.description || ''}`.toLowerCase();

    if (/casque|headphone|écouteur|jbl|samsung buds/.test(name)) {
      return images[4];
    }

    return images[index % 4];
  };

  return (
    <div className="shop" dir={isArabic ? 'rtl' : 'ltr'} lang={language}>
      <nav className="navbar">
        <a href="#home" className="logo">Electro<span>Shop.</span></a>

        <div className="nav-links">
          <a href="#home">{t.home}</a>
          <a href="#products">{t.products}</a>
          <a href="#contact">{t.contact}</a>
        </div>

        <button
          className="language-button"
          onClick={() => setLanguage(isArabic ? 'fr' : 'ar')}
          type="button"
        >
          {isArabic ? 'FR Français' : 'عربي AR'}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">{t.heroTag}</span>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <a href="#products" className="hero-button">
            {t.explore} <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="hero-image">
          <img src={images[1]} alt="Ordinateur portable" />
        </div>
      </section>

      <section className="features">
        <div className="feature-item">
          <span className="feature-icon">↗</span>
          <div><strong>{t.delivery}</strong><small>{t.deliveryText}</small></div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">◇</span>
          <div><strong>{t.payment}</strong><small>{t.paymentText}</small></div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">☆</span>
          <div><strong>{t.quality}</strong><small>{t.qualityText}</small></div>
        </div>
      </section>

      <main>
        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t.catalogue}</span>
              <h2>{t.title}</h2>
              <p>{t.subtitle}</p>
            </div>

            <button
              className="add-button"
              type="button"
              onClick={() => {
                if (formVisible && editingId === null) {
                  resetForm();
                } else {
                  setEditingId(null);
                  setForm({ name: '', description: '', price: '', quantity: '' });
                  setFormVisible(true);
                }
              }}
            >
              + {t.add}
            </button>
          </div>

          {formVisible && (
            <form className="product-form" onSubmit={handleSubmit}>
              <h3>{t.formTitle}</h3>
              <input
                name="name"
                placeholder={t.name}
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="description"
                placeholder={t.description}
                value={form.description}
                onChange={handleChange}
              />

              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder={t.price}
                value={form.price}
                onChange={handleChange}
                required
              />

              <input
                name="quantity"
                type="number"
                min="0"
                placeholder={t.quantity}
                value={form.quantity}
                onChange={handleChange}
                required
              />

              <div className="form-actions">
                <button className="add-button" type="submit">
                  {t.save}
                </button>
                <button
                  className="cancel-button"
                  type="button"
                  onClick={resetForm}
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder={t.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="catalogue-info">
            <strong>{filteredProducts.length} {t.count}</strong>
          </div>

          {loading ? (
            <p className="empty-message">{t.loading}</p>
          ) : error ? (
            <p className="empty-message">{error}</p>
          ) : filteredProducts.length === 0 ? (
            <p className="empty-message">{t.empty}</p>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product, index) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img
                      src={getImage(product, index)}
                      alt={product.name}
                    />
                    <span className="product-tag">
                      {t.available}
                    </span>
                  </div>

                  <div className="product-info">
                    <span className="product-category">
                      ELECTRONIQUE
                    </span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>

                    <div className="product-bottom">
                      <strong>
                        {Number(product.price).toFixed(2)} DT
                      </strong>
                      <span>{t.stock}: {product.quantity}</span>
                    </div>

                    <div className="product-actions">
                      <button
                        className="edit-button"
                        onClick={() => editProduct(product)}
                      >
                        {t.edit}
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => deleteProduct(product.id)}
                      >
                        {t.delete}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer id="contact" className="footer">
        <h2>Electro<span>Shop.</span></h2>
        <p>{t.footer}</p>
        <small>© 2026 ElectroShop. {t.rights}</small>
      </footer>
    </div>
  );
}

export default App;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
