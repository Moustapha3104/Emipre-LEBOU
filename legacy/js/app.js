(() => {
  'use strict'

  const identityHash = new URLSearchParams(window.location.hash.slice(1))
  if (['recovery_token', 'invite_token', 'confirmation_token', 'email_change_token'].some((token) => identityHash.has(token))) {
    window.location.replace(`/admin/recovery.html${window.location.hash}`)
    return
  }

  const WHATSAPP_NUMBER = '221786305685'
  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
  const CART_STORAGE_KEY = 'empire-lebuu-cart-v1'
  const CATEGORIES = ['HOMME', 'FEMME', 'UNISEXE']
  const SIZES = ['À confirmer', 'XS', 'S', 'M', 'L', 'XL', 'XXL']
  const currency = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 })

  const PRODUCTS = {
    HOMME: [
      { id: 'm-lin-noir', name: 'Ensemble Lin Noir', description: 'Ensemble deux pièces en lin premium : haut col V et pantalon large taille haute. Coupe décontractée et raffinée, idéal pour toutes occasions.', image: 'products/p1.jpg', alt: 'Homme en ensemble lin noir col V et pantalon large', price: 45000, sizeRequired: true },
      { id: 'm-all-black', name: 'Tenue Noire All Black', description: 'Chemise noire boutonnée oversize associée à un pantalon large fluide. Le look monochrome urbain par excellence, élégant au quotidien.', image: 'products/p2.jpg', alt: 'Homme en chemise noire boutonnée et pantalon noir', price: 42000, sizeRequired: true },
      { id: 'm-lin-blanc', name: 'Pantalon Lin Blanc', description: 'Pantalon ample en lin blanc naturel, taille élastiquée avec cordon ajustable. Légèreté et confort pour un style estival chic.', image: 'products/p3.jpg', alt: 'Pantalon en lin blanc avec cordon de serrage', price: 25000, sizeRequired: true },
      { id: 'm-lin-sable', name: 'Pantalon Lin Sable', description: 'Pantalon wide-leg en lin sable, taille à cordon, tombé impeccable. Pièce polyvalente qui se porte du matin au soir avec style.', image: 'products/p6.jpg', alt: 'Homme en pantalon large lin beige sable', price: 30000, sizeRequired: true },
    ],
    FEMME: [
      { id: 'f-ensemble-blanc', name: 'Ensemble Blanc Fluide', description: 'Ensemble blanc fluide composé d’un haut ample et d’un pantalon long. Une silhouette lumineuse et élégante pour les sorties et événements.', image: 'collection/WhatsApp Image 2026-10-07 at 19.48.00 (3).jpeg', alt: 'Femme portant un ensemble blanc dans un intérieur lumineux', price: 45000, sizeRequired: true },
      { id: 'f-robe-rose', name: 'Robe Mini Rayée Rose', description: 'Robe mini rayée rose. Une pièce confortable et raffinée pour toutes les occasions.', image: 'collection/robe-mini-rayee-rose.jpg', alt: 'Femme portant une robe mini rayée rose', price: 35000, sizeRequired: true },
      { id: 'f-kaftan-signature', name: 'Kaftan Rose Fuchsia — Vue Signature', description: 'Kaftan en broderie ajourée rose fuchsia, col V profond, manches kimono. Pièce statement lumineuse pour les soirées et cérémonies.', image: 'products/p7.jpg', alt: 'Femme en kaftan rose fuchsia brodé ajouré, portrait', price: 55000, sizeRequired: true },
      { id: 'f-kaftan-silhouette', name: 'Kaftan Rose Fuchsia — Silhouette Complète', description: 'Kaftan rose fuchsia en dentelle florale, longueur midi asymétrique avec volant bas. Allure festive et légère, idéal pour les événements.', image: 'products/p8.jpg', alt: 'Femme en kaftan rose fuchsia ajouré pleine longueur', price: 58000, sizeRequired: true },
      { id: 'f-robe-bleue', name: 'Robe Mini Rayée Bleue', description: 'Mini robe bleue à rayures blanches, col V et manches bouffantes. Une coupe féminine et affirmée pour un style printanier.', image: 'products/p9.jpg', alt: 'Femme portant une mini robe bleue à rayures blanches', price: 39000, sizeRequired: true },
      { id: 'f-kaftan-nuit', name: 'Kaftan Rose Fuchsia — Look de Nuit', description: 'Le kaftan rose fuchsia porté en soirée, sous les lumières de la ville. Éclat garanti pour les fêtes, mariages et occasions spéciales.', image: 'products/p10.jpg', alt: "Femme en kaftan rose fuchsia la nuit au bord de l'eau", price: 55000, sizeRequired: true },
    ],
    UNISEXE: [
      { id: 'u-chemise-lin-blanc', name: 'Chemise Lin Blanche Oversize', description: 'Chemise oversize en lin naturel blanc, col ouvert, manches longues retroussables. Pièce intemporelle portée seule ou en superposition.', image: 'products/p5.jpg', alt: 'Chemise oversize en lin blanc portée de façon décontractée', price: 32000, sizeRequired: true },
      { id: 'u-chemise-blanche', name: 'Chemise Blanche Épurée', description: "Chemise blanche structurée à coupe droite, col classique. Le basique ultime qui s'adapte à tous les styles, femme comme homme.", image: 'products/p5.jpg', alt: 'Chemise blanche épurée portée simplement', price: 32000, sizeRequired: true },
      { id: 'u-lin-blanc', name: 'Pantalon Lin Blanc Unisexe', description: 'Pantalon ample en lin blanc naturel, taille élastiquée avec cordon ajustable. Porté par tous, légèreté et élégance assurées.', image: 'products/p3.jpg', alt: 'Pantalon en lin blanc avec cordon de serrage', price: 25000, sizeRequired: true },
      { id: 'u-chemise-noire', name: 'Chemise Noire Signature', description: 'Chemise noire à coupe nette, col chevalier, manches longues. Pièce versatile et affirmée qui se porte indifféremment par tous.', image: 'collection/chemise-noire-boutons.jpg', alt: 'Chemise noire portée avec style', price: 32000, sizeRequired: true },
      { id: 'u-sac-signature', name: 'Sac Signature Empire Lebuu', description: 'Sac textile beige signature Empire Lebuu. Un accessoire du quotidien à emporter partout.', image: 'collection/sac-empire-lebuu.jpg', alt: 'Sac beige Empire Lebuu avec logo imprimé', price: 18000, sizeRequired: false },
      { id: 'u-ensemble-noir', name: 'Ensemble Noir — Ligne Libre', description: 'Une silhouette noire composée de pièces fluides, sélectionnée pour celles et ceux qui aiment les lignes simples.', image: 'products/p2.jpg', alt: 'Silhouette en ensemble noir fluide', price: 42000, sizeRequired: true },
    ],
  }

  const SCENES = [
    { productId: 'm-lin-noir', title: ['Noir', 'Signature'], label: 'Noir Signature', category: 'HOMME' },
    { productId: 'm-lin-sable', title: ['Lin', 'Sable'], label: 'Lin Sable', category: 'HOMME' },
    { productId: 'f-robe-rose', title: ['Lignes', 'Roses'], label: 'Lignes Roses', category: 'FEMME' },
    { productId: 'f-ensemble-blanc', title: ['Blanc', 'Solaire'], label: 'Blanc Solaire', category: 'FEMME' },
    { productId: 'f-kaftan-signature', title: ['Rose', 'Majesté'], label: 'Rose Majesté', category: 'FEMME' },
    { productId: 'u-chemise-noire', title: ['Libre', 'Essentiel'], label: 'Libre Essentiel', category: 'UNISEXE' },
  ]

  let catalogProducts = []
  let activeCategory = 'HOMME'
  let activeSceneIndex = 0
  let isTransitioning = false
  let transitionVersion = 0
  let pointerStart = null
  let cart = readCart()

  const WA_ICON_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z'

  function el(tag, className = '', attrs = {}, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
    if (text !== undefined) node.textContent = text
    return node
  }

  function waIcon(className) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('class', className)
    svg.setAttribute('viewBox', '0 0 24 24')
    svg.setAttribute('fill', 'currentColor')
    svg.setAttribute('aria-hidden', 'true')
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path.setAttribute('d', WA_ICON_PATH)
    svg.append(path)
    return svg
  }

  function allProducts() {
    return Object.entries(PRODUCTS).flatMap(([category, products]) =>
      products.map((product) => ({ ...product, category })),
    ).concat(catalogProducts)
  }

  function productById(id) {
    return allProducts().find((product) => product.id === id)
  }

  function formatPrice(price) {
    return currency.format(price)
  }

  function readCart() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || '[]')
      if (!Array.isArray(saved)) return []
      return saved.filter((item) =>
        item && typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.image === 'string' &&
        Number.isSafeInteger(item.price) && item.price > 0 &&
        Number.isSafeInteger(item.quantity) && item.quantity > 0 &&
        item.quantity <= 99 &&
        (SIZES.includes(item.size) || item.size === 'Taille unique'),
      ).slice(0, 40)
    } catch (error) {
      console.warn('Le sac enregistré n’a pas pu être restauré :', error)
      return []
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch (error) {
      console.warn('Le sac ne peut pas être enregistré sur cet appareil :', error)
    }
  }

  function setNotice(message) {
    const notice = document.getElementById('site-notice')
    notice.textContent = message
    notice.classList.add('is-visible')
    window.clearTimeout(setNotice.timer)
    setNotice.timer = window.setTimeout(() => notice.classList.remove('is-visible'), 2800)
  }

  function sceneProduct(scene) {
    return productById(scene.productId)
  }

  function updateCategoryButtons() {
    document.querySelectorAll('[data-cat]').forEach((button) => {
      const selected = button.dataset.cat === activeCategory
      button.setAttribute('aria-pressed', String(selected))
      button.classList.toggle('text-[#c9a86c]', selected)
      button.classList.toggle('text-[#9c9084]', !selected)
      button.querySelector('.underline-dot').classList.toggle('hidden', !selected)
    })
    document.querySelectorAll('[data-filter]').forEach((button) => {
      const selected = button.dataset.filter === activeCategory
      button.setAttribute('aria-pressed', String(selected))
    })
  }

  function renderThumbnails() {
    const container = document.getElementById('hero-thumbnails')
    container.replaceChildren(...SCENES.map((scene, index) => {
      const product = sceneProduct(scene)
      const button = el('button', 'hero-thumb', {
        type: 'button',
        'data-scene-index': String(index),
        'aria-label': `Découvrir ${scene.label}, collection ${scene.category.toLowerCase()}`,
        'aria-pressed': String(index === activeSceneIndex),
      })
      const image = el('img', '', { src: product.image, alt: '', loading: 'lazy', decoding: 'async' })
      const caption = el('span', '', {}, scene.label)
      button.append(image, caption)
      return button
    }))
  }

  function productCard(product) {
    const article = el('article', 'product-card')
    const imageLink = el('button', 'product-image-button', { type: 'button', 'data-look': product.id, 'aria-label': `Voir ${product.name} dans la scène` })
    imageLink.append(el('img', 'product-image', {
      src: product.image,
      alt: product.alt,
      width: '600',
      height: '800',
      loading: 'lazy',
      decoding: 'async',
    }))
    const meta = el('div', 'product-meta')
    meta.append(
      el('span', 'product-category', {}, product.category),
      el('span', 'product-demo-label', {}, 'Prix démo'),
    )
    const title = el('h3', 'product-title font-display', {}, product.name)
    const description = el('p', 'product-description', {}, product.description)
    const price = el('p', 'product-price', {}, formatPrice(product.price))
    const details = el('button', 'product-look-link', { type: 'button', 'data-look': product.id }, 'Voir dans la scène ↗')
    const controls = el('div', 'product-controls')

    if (product.sizeRequired !== false) {
      const sizeLabel = el('label', 'product-size-label', {}, 'Taille souhaitée')
      const select = el('select', 'product-size', { 'aria-label': `Taille souhaitée pour ${product.name}`, 'data-size-for': product.id })
      SIZES.forEach((size) => select.append(el('option', '', { value: size }, size)))
      sizeLabel.append(select)
      controls.append(sizeLabel)
    } else {
      controls.append(el('span', 'product-size-label accessory-note', {}, 'Accessoire — taille unique'))
    }

    const add = el('button', 'product-add-button', { type: 'button', 'data-add': product.id }, 'Ajouter au sac')
    controls.append(add)
    article.append(imageLink, meta, title, description, price, details, controls)
    return article
  }

  function renderProducts() {
    const products = allProducts().filter((product) => activeCategory === 'TOUT' || product.category === activeCategory)
    const grid = document.getElementById('grid')
    grid.replaceChildren(...products.map(productCard))
    document.getElementById('catalogue-title').textContent = activeCategory === 'TOUT'
      ? 'Toutes les pièces'
      : `Collection ${activeCategory.toLowerCase()}`
    updateCategoryButtons()
  }

  function updateScene(index) {
    activeSceneIndex = (index + SCENES.length) % SCENES.length
    const scene = SCENES[activeSceneIndex]
    const product = sceneProduct(scene)
    const next = sceneProduct(SCENES[(activeSceneIndex + 1) % SCENES.length])
    const nextAfter = sceneProduct(SCENES[(activeSceneIndex + 2) % SCENES.length])
    const heroImage = document.getElementById('hero-image')
    heroImage.src = product.image
    heroImage.alt = product.alt
    document.getElementById('hero-secondary-image').src = next.image
    document.getElementById('hero-tertiary-image').src = nextAfter.image
    document.getElementById('hero-backdrop-word').textContent = scene.label.toUpperCase()
    document.getElementById('hero-title-1').textContent = scene.title[0]
    document.getElementById('hero-title-2').textContent = scene.title[1]
    document.getElementById('hero-subtitle').textContent = product.description
    document.getElementById('hero-product-name').textContent = product.name
    document.getElementById('hero-category-caption').textContent = scene.category
    document.getElementById('hero-look-category').textContent = scene.category
    document.getElementById('hero-progress').textContent = `${String(activeSceneIndex + 1).padStart(2, '0')} / ${String(SCENES.length).padStart(2, '0')}`
    document.getElementById('hero-badge').classList.toggle('hidden', scene.category !== 'UNISEXE')
    const heroSize = document.getElementById('hero-size')
    document.getElementById('hero-size-control').hidden = product.sizeRequired === false
    heroSize.disabled = product.sizeRequired === false
    heroSize.value = 'À confirmer'
    document.querySelector('[data-hero-add]').disabled = false
    document.querySelectorAll('[data-scene-index]').forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.sceneIndex) === activeSceneIndex))
    })

    activeCategory = scene.category
    renderProducts()
    history.replaceState(null, '', `#${scene.category.toLowerCase()}`)
  }

  function transitionToScene(nextIndex, direction) {
    if ((nextIndex + SCENES.length) % SCENES.length === activeSceneIndex) return
    const version = ++transitionVersion
    isTransitioning = true
    const panel = document.querySelector('.hero-image-panel')
    const copy = document.querySelector('.hero-copy')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    panel.dataset.direction = direction > 0 ? 'next' : 'previous'
    panel.classList.add('is-exiting')
    copy.classList.add('is-exiting')

    window.setTimeout(() => {
      if (version !== transitionVersion) return
      panel.classList.remove('is-exiting')
      copy.classList.remove('is-exiting')
      updateScene(nextIndex)
      void panel.offsetWidth
      void copy.offsetWidth
      panel.classList.add('is-entering')
      copy.classList.add('is-entering')
      window.setTimeout(() => {
        if (version !== transitionVersion) return
        panel.classList.remove('is-entering')
        copy.classList.remove('is-entering')
        isTransitioning = false
      }, reducedMotion ? 20 : 700)
    }, reducedMotion ? 0 : 210)
  }

  function changeScene(direction) {
    transitionToScene(activeSceneIndex + direction, direction)
  }

  function openCart() {
    const drawer = document.getElementById('cart-drawer')
    drawer.hidden = false
    document.querySelector('[data-cart-close].cart-overlay').hidden = false
    document.body.classList.add('cart-is-open')
    renderCart()
    drawer.querySelector('.cart-close').focus()
  }

  function closeCart() {
    document.getElementById('cart-drawer').hidden = true
    document.querySelector('[data-cart-close].cart-overlay').hidden = true
    document.body.classList.remove('cart-is-open')
    document.querySelector('[data-cart-open]').focus()
  }

  function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0)
    document.querySelectorAll('[data-cart-count]').forEach((node) => {
      node.textContent = String(count)
    })
    document.querySelector('[data-cart-open]').setAttribute('aria-label', `Ouvrir le sac, ${count} article${count > 1 ? 's' : ''}`)
  }

  function renderCart() {
    const container = document.getElementById('cart-items')
    const empty = document.getElementById('cart-empty')
    const footer = document.getElementById('cart-footer')
    const checkout = document.getElementById('cart-checkout')
    container.replaceChildren()
    empty.hidden = cart.length > 0
    footer.hidden = cart.length === 0

    cart.forEach((item, index) => {
      const row = el('article', 'cart-item')
      row.append(el('img', 'cart-item-image', { src: item.image, alt: '', width: '88', height: '112', loading: 'lazy' }))
      const details = el('div', 'cart-item-details')
      details.append(
        el('h3', 'cart-item-name font-display', {}, item.name),
        el('p', 'cart-item-size', {}, item.size === 'À confirmer' ? 'Taille à confirmer' : `Taille souhaitée : ${item.size}`),
        el('p', 'cart-item-price', {}, formatPrice(item.price)),
      )
      const quantity = el('div', 'cart-quantity', { 'aria-label': `Quantité de ${item.name}` })
      const decrement = el('button', '', { type: 'button', 'data-quantity': '-1', 'data-cart-index': String(index), 'aria-label': `Diminuer la quantité de ${item.name}` }, '−')
      const value = el('span', 'cart-quantity-value', {}, String(item.quantity))
      const increment = el('button', '', { type: 'button', 'data-quantity': '1', 'data-cart-index': String(index), 'aria-label': `Augmenter la quantité de ${item.name}` }, '+')
      quantity.append(decrement, value, increment)
      const remove = el('button', 'cart-remove', { type: 'button', 'data-remove': String(index) }, 'Retirer')
      details.append(quantity, remove)
      row.append(details)
      container.append(row)
    })

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    document.getElementById('cart-subtotal').textContent = formatPrice(subtotal)
    const orderLines = cart.map((item) => `• ${item.name} — ${item.size} — quantité : ${item.quantity} — prix indicatif : ${formatPrice(item.price)} (démo)`)
    const message = `Bonjour Empire Lebuu, je souhaite vérifier la disponibilité et le prix de cette sélection :\n${orderLines.join('\n')}\nSous-total de démonstration : ${formatPrice(subtotal)}. Merci de confirmer les informations avant toute commande.`
    checkout.href = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
    updateCartCount()
  }

  function addToCart(product, size) {
    if (!product) return
    const selectedSize = product.sizeRequired === false ? 'Taille unique' : (SIZES.includes(size) ? size : 'À confirmer')
    const existing = cart.find((item) => item.id === product.id && item.size === selectedSize)
    if (existing) {
      existing.quantity = Math.min(99, existing.quantity + 1)
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        size: selectedSize,
        quantity: 1,
      })
    }
    saveCart()
    renderCart()
    setNotice(`${product.name} ajouté au sac.`)
  }

  function findSceneIndex(productId) {
    return SCENES.findIndex((scene) => scene.productId === productId)
  }

  function goToProductLook(productId) {
    const product = productById(productId)
    if (!product) return
    const sceneIndex = findSceneIndex(productId)
    if (sceneIndex >= 0) {
      const direction = sceneIndex >= activeSceneIndex ? 1 : -1
      transitionToScene(sceneIndex, direction)
    } else {
      const representativeScene = SCENES.findIndex((scene) => scene.category === product.category)
      if (representativeScene >= 0) updateScene(representativeScene)
    }
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  function selectCategory(category, scrollToTop = true) {
    if (category !== 'TOUT' && !CATEGORIES.includes(category)) return
    if (category === 'TOUT') {
      activeCategory = 'TOUT'
      renderProducts()
      return
    }
    activeCategory = category
    renderProducts()
    const firstScene = SCENES.findIndex((scene) => scene.category === category)
    if (firstScene !== -1 && firstScene !== activeSceneIndex) {
      const direction = firstScene >= activeSceneIndex ? 1 : -1
      transitionToScene(firstScene, direction)
    }
    if (scrollToTop && window.scrollY > 0) window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  document.querySelectorAll('[data-shortcut]').forEach((button) => {
    button.addEventListener('click', () => {
      selectCategory(button.dataset.shortcut, false)
      document.getElementById('catalogue').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    })
  })

  document.querySelectorAll('[data-cat]').forEach((button) => {
    button.addEventListener('click', () => selectCategory(button.dataset.cat))
  })

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.filter === 'TOUT') {
        activeCategory = 'TOUT'
        renderProducts()
      } else {
        selectCategory(button.dataset.filter)
      }
    })
  })

  document.querySelector('[data-hero-prev]').addEventListener('click', () => changeScene(-1))
  document.querySelector('[data-hero-next]').addEventListener('click', () => changeScene(1))
  document.querySelector('[data-hero-add]').addEventListener('click', () => {
    const product = sceneProduct(SCENES[activeSceneIndex])
    const size = document.getElementById('hero-size').value
    addToCart(product, size)
  })

  document.getElementById('hero-thumbnails').addEventListener('click', (event) => {
    const button = event.target.closest('[data-scene-index]')
    if (!button) return
    const index = Number(button.dataset.sceneIndex)
    transitionToScene(index, index >= activeSceneIndex ? 1 : -1)
  })

  document.getElementById('grid').addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]')
    if (addButton) {
      const product = productById(addButton.dataset.add)
      const sizeControl = Array.from(document.querySelectorAll('[data-size-for]')).find((select) => select.dataset.sizeFor === addButton.dataset.add)
      const size = sizeControl?.value || 'À confirmer'
      addToCart(product, size)
      return
    }
    const lookButton = event.target.closest('[data-look]')
    if (lookButton) goToProductLook(lookButton.dataset.look)
  })

  document.querySelector('[data-cart-open]').addEventListener('click', openCart)
  document.querySelectorAll('[data-cart-close]').forEach((button) => button.addEventListener('click', closeCart))
  document.querySelector('[data-cart-continue]').addEventListener('click', closeCart)

  document.getElementById('cart-items').addEventListener('click', (event) => {
    const quantityButton = event.target.closest('[data-quantity]')
    const removeButton = event.target.closest('[data-remove]')
    if (removeButton) {
      cart.splice(Number(removeButton.dataset.remove), 1)
    } else if (quantityButton) {
      const item = cart[Number(quantityButton.dataset.cartIndex)]
      if (!item) return
      item.quantity = Math.max(0, Math.min(99, item.quantity + Number(quantityButton.dataset.quantity)))
      if (item.quantity === 0) cart.splice(Number(quantityButton.dataset.cartIndex), 1)
    } else {
      return
    }
    saveCart()
    renderCart()
  })

  document.addEventListener('keydown', (event) => {
    const target = event.target
    const drawer = document.getElementById('cart-drawer')
    if (event.key === 'Escape' && !drawer.hidden) {
      closeCart()
      return
    }
    if (!drawer.hidden && event.key === 'Tab') {
      const focusable = Array.from(drawer.querySelectorAll('a[href], button:not([disabled]), select:not([disabled])'))
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
      return
    }
    if (event.altKey || event.ctrlKey || event.metaKey || !drawer.hidden) return
    if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      changeScene(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      changeScene(1)
    }
  })

  const heroScene = document.getElementById('hero-scene')
  heroScene.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button, a, select, input')) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.pointerType === 'mouse') event.preventDefault()
    pointerStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
    try {
      event.target.setPointerCapture?.(event.pointerId)
    } catch (error) {
      if (event.pointerType !== 'mouse') console.debug('Capture du pointeur tactile indisponible :', error)
    }
  })
  heroScene.addEventListener('pointerup', (event) => {
    if (!pointerStart || pointerStart.pointerId !== event.pointerId) return
    const deltaX = event.clientX - pointerStart.x
    const deltaY = event.clientY - pointerStart.y
    pointerStart = null
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) changeScene(deltaX < 0 ? 1 : -1)
  })
  heroScene.addEventListener('pointercancel', () => { pointerStart = null })

  const heroPanel = document.querySelector('.hero-image-panel')
  if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    heroPanel.addEventListener('pointermove', (event) => {
      const bounds = heroPanel.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      heroPanel.style.setProperty('--pointer-x', `${x * 14}px`)
      heroPanel.style.setProperty('--pointer-y', `${y * 14}px`)
      heroPanel.style.setProperty('--pointer-x-back', `${x * -8}px`)
      heroPanel.style.setProperty('--pointer-y-back', `${y * -8}px`)
      heroPanel.style.setProperty('--pointer-x-front', `${x * 19}px`)
      heroPanel.style.setProperty('--pointer-y-front', `${y * 19}px`)
      heroPanel.style.setProperty('--pointer-x-word', `${x * -18}px`)
      heroPanel.style.setProperty('--pointer-y-word', `${y * -18}px`)
    })
    heroPanel.addEventListener('pointerleave', () => {
      for (const property of ['--pointer-x', '--pointer-y', '--pointer-x-back', '--pointer-y-back', '--pointer-x-front', '--pointer-y-front', '--pointer-x-word', '--pointer-y-word']) {
        heroPanel.style.setProperty(property, '0px')
      }
    })
  }

  document.getElementById('newsletter-form').addEventListener('submit', (event) => {
    event.preventDefault()
    const email = document.getElementById('newsletter-email').value.trim()
    if (!email) return
    const message = `Bonjour Empire Lebuu, je souhaite recevoir vos nouveautés. Mon adresse e-mail : ${email}`
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    document.getElementById('newsletter-status').textContent = 'Votre demande est prête dans WhatsApp. Envoyez le message pour nous la transmettre.'
    event.currentTarget.reset()
  })

  document.querySelectorAll('[data-wa]').forEach((node) => node.setAttribute('href', WHATSAPP_URL))
  document.querySelectorAll('[data-wa-icon]').forEach((node) => node.replaceWith(waIcon(node.dataset.waIcon)))
  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()) })

  function startLogoReveal() {
    const reveal = document.getElementById('intro-reveal')
    const skip = document.getElementById('intro-skip')
    let introSeen = false
    try {
      introSeen = window.sessionStorage.getItem('empire-lebuu-intro-seen') === '1'
    } catch (error) {
      console.warn('La préférence de présentation ne peut pas être mémorisée :', error)
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || introSeen) {
      reveal.remove()
      return
    }
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      reveal.classList.add('intro-leaving')
      try {
        window.sessionStorage.setItem('empire-lebuu-intro-seen', '1')
      } catch (error) {
        console.warn('La présentation ne peut pas être mémorisée pour cette session :', error)
      }
      window.setTimeout(() => reveal.remove(), 650)
    }
    skip.addEventListener('click', finish)
    window.setTimeout(finish, 1800)
  }

  activeCategory = 'HOMME'
  renderThumbnails()
  updateScene(0)
  renderCart()
  startLogoReveal()

  fetch('/data/catalog-products.json', { cache: 'no-cache' })
    .then((response) => {
      if (!response.ok) throw new Error(`Chargement du catalogue impossible (HTTP ${response.status}).`)
      return response.json()
    })
    .then((products) => {
      if (!Array.isArray(products)) throw new TypeError('Le catalogue reçu n’est pas une liste de produits.')
      catalogProducts = products.map((product, index) => ({
        ...product,
        id: `cms-${product.category}-${index}`,
        price: 35000,
        sizeRequired: true,
      }))
      renderProducts()
    })
    .catch((error) => console.error('Les nouveaux produits du catalogue n’ont pas pu être chargés :', error))
})()
