import React, { useContext, useMemo, useState } from 'react'
import './SingleProduct.css'
import { useParams, Link } from 'react-router-dom'
import ProductContext from '../contexts/ProductContext'

const SingleProduct1 = () => {
  const { prodid } = useParams()
  const { products = [] } = useContext(ProductContext)
  const [qty, setQty] = useState(1)
  const [wish, setWish] = useState(false)

  const product = useMemo(
    () => products.find((p) => String(p.id) === prodid),
    [products, prodid]
  )

  // Loading skeleton while products haven't arrived yet
  if (!products.length) {
    return (
      <div className="sp-wrap">
        <div className="sp-grid">
          <div className="sp-skel sp-skel-img" />
          <div>
            <div className="sp-skel sp-skel-line w40" />
            <div className="sp-skel sp-skel-line w90 tall" />
            <div className="sp-skel sp-skel-line w70" />
            <div className="sp-skel sp-skel-line w30 tall" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="sp-empty">
        <i className="bi bi-bag-x"></i>
        <h3>Product not found</h3>
        <Link to="/" className="sp-btn sp-btn-dark">Continue shopping</Link>
      </div>
    )
  }

  const rate = product.rating?.rate ?? 4.5
  const count = product.rating?.count ?? 0
  const mrp = (product.price * 1.25).toFixed(2)

  return (
    <div className="sp-wrap">
      <nav className="sp-crumbs">
        <Link to="/">Home</Link>
        <i className="bi bi-chevron-right"></i>
        <span className="text-capitalize">{product.category}</span>
        <i className="bi bi-chevron-right"></i>
        <span className="sp-crumb-current">{product.title}</span>
      </nav>

      <div className="sp-grid">
        {/* Image */}
        <div className="sp-media">
          <span className="sp-badge">-20%</span>
          <button
            className={`sp-wish ${wish ? 'active' : ''}`}
            onClick={() => setWish(!wish)}
            aria-label="Add to wishlist"
          >
            <i className={`bi ${wish ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
          <img src={product.image} alt={product.title} />
        </div>

        {/* Info */}
        <div className="sp-info">
          <span className="sp-category">{product.category}</span>
          <h1 className="sp-title">{product.title}</h1>

          <div className="sp-rating">
            <span className="sp-stars">
              {[1, 2, 3, 4, 5].map((i) => (
                <i
                  key={i}
                  className={`bi ${
                    rate >= i ? 'bi-star-fill' : rate >= i - 0.5 ? 'bi-star-half' : 'bi-star'
                  }`}
                ></i>
              ))}
            </span>
            <span>{rate}</span>
            <span className="sp-muted">({count} reviews)</span>
          </div>

          <div className="sp-price-row">
            <span className="sp-price">${product.price}</span>
            <span className="sp-mrp">${mrp}</span>
            <span className="sp-save">Save 20%</span>
          </div>
          <p className="sp-muted sp-tax">Inclusive of all taxes</p>

          <p className="sp-desc">{product.description}</p>

          <div className="sp-qty-row">
            <span className="sp-label">Quantity</span>
            <div className="sp-qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <i className="bi bi-dash"></i>
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>
                <i className="bi bi-plus"></i>
              </button>
            </div>
          </div>

          <div className="sp-actions">
            <button className="sp-btn sp-btn-outline">
              <i className="bi bi-cart-plus"></i> Add to Cart
            </button>
            <button className="sp-btn sp-btn-dark">
              <i className="bi bi-lightning-charge-fill"></i> Buy Now
            </button>
          </div>

          <div className="sp-trust">
            <div><i className="bi bi-truck"></i><span>Free delivery</span></div>
            <div><i className="bi bi-arrow-repeat"></i><span>7-day returns</span></div>
            <div><i className="bi bi-shield-check"></i><span>Secure payment</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SingleProduct1