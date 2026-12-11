document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. DATOS LOCALES SIMULADOS (MERCADOS, PRODUCTOS Y STOCK)
     ========================================================= */
  const marketsData = [
    {
      id: 1,
      name: 'Mercado Central San Isidro',
      zone: 'centro',
      zoneLabel: 'Zona Centro — Av. Libertad 450',
      schedule: 'manana',
      scheduleText: '06:30 a 14:00 (Abierto ahora)',
      status: 'open',
      budget: 'economico',
      budgetLabel: 'Económico ($)',
      stalls: 48,
      parking: 'Estacionamiento gratuito (40 cupos)',
      payments: 'Efectivo, Tarjetas Débito/Crédito, Pago QR',
      highlights: 'Papa amarilla ($1.20/kg), Tomate ($1.50/kg), Pollo fresco ($4.80/kg)',
      details: 'Cuenta con 48 puestos techados, balanzas verificadas en la entrada principal y zona de carga rápida.'
    },
    {
      id: 2,
      name: 'Feria Verde del Parque Norte',
      zone: 'norte',
      zoneLabel: 'Zona Norte — Blvd. Los Pinos 1120',
      schedule: 'manana',
      scheduleText: '07:00 a 13:30 (Abierto ahora)',
      status: 'open',
      budget: 'moderado',
      budgetLabel: 'Moderado ($$)',
      stalls: 32,
      parking: 'Estacionamiento municipal a 50 metros',
      payments: 'Pago QR, Tarjetas, Efectivo',
      highlights: 'Frutas de estación ($2.10/kg), Queso artesanal ($6.50), Miel orgánica ($7.00)',
      details: 'Feria al aire libre con productores directos del valle, puestos de jugos naturales y acceso para sillas de ruedas.'
    },
    {
      id: 3,
      name: 'Mercado Vecinal Sur',
      zone: 'sur',
      zoneLabel: 'Zona Sur — Calle Las Flores 890',
      schedule: 'tarde',
      scheduleText: '12:00 a 20:00 (Horario extendido)',
      status: 'open',
      budget: 'economico',
      budgetLabel: 'Económico ($)',
      stalls: 26,
      parking: 'Bahía de estacionamiento lateral (15 cupos)',
      payments: 'Efectivo y Billeteras Digitales QR',
      highlights: 'Abarrotes al peso, Verduras frescas ($1.30/kg), Pescado del día ($8.90/kg)',
      details: 'Ideal para compras después del trabajo. Ofertas de liquidación de frescos a partir de las 18:30.'
    },
    {
      id: 4,
      name: 'Mercado Gastronómico El Mirador',
      zone: 'centro',
      zoneLabel: 'Zona Centro — Pasaje Bolívar 210',
      schedule: 'tarde',
      scheduleText: '10:00 a 21:00 (Cierra tarde)',
      status: 'closing',
      budget: 'gourmet',
      budgetLabel: 'Especializado / Orgánico ($$$)',
      stalls: 36,
      parking: 'Estacionamiento subterráneo tarifado',
      payments: 'Todas las tarjetas, Pago sin contacto y QR',
      highlights: 'Hortalizas hidropónicas ($3.20/kg), Pan de masa madre ($4.00), Aceite de oliva ($11.50)',
      details: 'Especializado en productos orgánicos certificados, panadería artesanal y degustación en barra.'
    }
  ];

  const productsData = [
    { id: 101, name: 'Mango Kent (1 kg)', price: 2.40, category: 'frutas', tag: 'De temporada', isOffer: false, isSeason: true, icon: '🥭' },
    { id: 102, name: 'Palta Hass (1 kg)', price: 3.10, category: 'verduras', tag: 'Oferta -15%', isOffer: true, isSeason: true, icon: '🥑' },
    { id: 103, name: 'Tomate Italiano (1 kg)', price: 1.50, category: 'verduras', tag: 'Fresco hoy', isOffer: false, isSeason: false, icon: '🍅' },
    { id: 104, name: 'Fresas del Valle (500 g)', price: 2.20, category: 'frutas', tag: 'Oferta -20%', isOffer: true, isSeason: true, icon: '🍓' },
    { id: 105, name: 'Zanahoria Orgánica (1 kg)', price: 1.30, category: 'verduras', tag: 'Económico', isOffer: true, isSeason: false, icon: '🥕' },
    { id: 106, name: 'Naranja de Jugo (2 kg)', price: 2.60, category: 'frutas', tag: 'De temporada', isOffer: false, isSeason: true, icon: '🍊' }
  ];

  const stockDatabase = {
    'Canasta Básica de Verduras': { available: true, stalls: 'Puestos 4, 11 y 19', price: 12.00 },
    'Caja de Frutas de Estación': { available: true, stalls: 'Puestos 2 y 8', price: 10.00 },
    'Pack Desayuno (Pan, Queso y Huevos)': { available: true, stalls: 'Puesto 15 (Panadería Central)', price: 8.50 },
    'Pescado Fresco del Día (1 kg)': { available: true, stalls: 'Zona Fría — Puestos 21 y 22', price: 9.00 },
    'Miel Pura de Abeja (500 g)': { available: true, stalls: 'Puesto 7 (Feria Natural)', price: 7.00 }
  };

  /* =========================================================
     2. UTILIDAD DE RETROALIMENTACIÓN GLOBAL
     ========================================================= */
  const feedbackEl = document.getElementById('global-feedback');
  let feedbackTimeout;

  function showFeedback(message, isError = false) {
    clearTimeout(feedbackTimeout);
    feedbackEl.textContent = message;
    feedbackEl.classList.remove('hidden', 'error');
    if (isError) {
      feedbackEl.classList.add('error');
    }
    feedbackTimeout = setTimeout(() => {
      feedbackEl.classList.add('hidden');
    }, 4500);
  }

  /* =========================================================
     3. NAVEGACIÓN POR PESTAÑAS SIN RECARGAR LA PÁGINA
     ========================================================= */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const viewSections = document.querySelectorAll('.view-section');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      // Actualizar estado visual y ARIA de pestañas
      tabButtons.forEach((tab) => {
        tab.classList.remove('active');
        tab.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Mostrar solo la sección seleccionada y ocultar las otras dos
      viewSections.forEach((section) => {
        if (section.id === targetId) {
          section.classList.remove('hidden');
        } else {
          section.classList.add('hidden');
        }
      });

      feedbackEl.classList.add('hidden');
    });
  });

  /* =========================================================
     4. INTERFAZ 1: COMPRADORES PLANIFICADORES
     ========================================================= */
  const marketsGrid = document.getElementById('markets-grid');
  const marketModal = document.getElementById('market-modal');
  const modalTitle = document.getElementById('modal-market-title');
  const modalBody = document.getElementById('modal-market-body');

  function renderMarkets(list) {
    marketsGrid.innerHTML = '';

    if (list.length === 0) {
      marketsGrid.innerHTML = '<p class="market-card">No se encontraron mercados con esos filtros. Intenta ampliar tu búsqueda.</p>';
      return;
    }

    list.forEach((m) => {
      const card = document.createElement('article');
      card.className = 'market-card';
      card.innerHTML = `
        <div>
          <div class="market-card-top">
            <h3>${m.name}</h3>
            <span class="status-pill ${m.status === 'open' ? 'status-open' : 'status-closing'}">
              ${m.scheduleText}
            </span>
          </div>
          <ul class="market-meta">
            <li><strong>📍 Ubicación:</strong> ${m.zoneLabel}</li>
            <li><strong>🏪 Puestos disponibles:</strong> ${m.stalls} puestos activos</li>
            <li><strong>🚗 Estacionamiento:</strong> ${m.parking}</li>
            <li><strong>💳 Métodos de pago:</strong> ${m.payments}</li>
            <li><strong>💰 Nivel de precios:</strong> ${m.budgetLabel}</li>
          </ul>
        </div>
        <div class="price-preview">
          <strong>Precios de referencia hoy:</strong>
          <span>${m.highlights}</span>
        </div>
        <button type="button" class="btn btn-primary btn-block" data-market-id="${m.id}">
          Consultar detalles y puestos
        </button>
      `;
      marketsGrid.appendChild(card);
    });

    // Eventos para abrir modal de detalles
    marketsGrid.querySelectorAll('button[data-market-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const marketId = Number(btn.getAttribute('data-market-id'));
        const market = marketsData.find((item) => item.id === marketId);
        if (market) {
          modalTitle.textContent = market.name;
          modalBody.innerHTML = `
            <p><strong>Horario completo:</strong> ${market.scheduleText}</p>
            <p><strong>Dirección:</strong> ${market.zoneLabel}</p>
            <p><strong>Infraestructura:</strong> ${market.details}</p>
            <p><strong>Estacionamiento:</strong> ${market.parking}</p>
            <p><strong>Pagos aceptados:</strong> ${market.payments}</p>
            <p><strong>Productos destacados:</strong> ${market.highlights}</p>
          `;
          marketModal.classList.remove('hidden');
        }
      });
    });
  }

  // Cerrar modal
  document.getElementById('btn-close-modal').addEventListener('click', () => marketModal.classList.add('hidden'));
  document.getElementById('btn-modal-ok').addEventListener('click', () => marketModal.classList.add('hidden'));

  // Filtrado de mercados
  const filterForm = document.getElementById('market-filter-form');
  filterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('search-market').value.trim().toLowerCase();
    const zone = document.getElementById('filter-location').value;
    const schedule = document.getElementById('filter-schedule').value;
    const budget = document.getElementById('filter-budget').value;

    const filtered = marketsData.filter((m) => {
      const matchText = !query || m.name.toLowerCase().includes(query) || m.highlights.toLowerCase().includes(query);
      const matchZone = zone === 'todas' || m.zone === zone;
      const matchSchedule = schedule === 'todos' || m.schedule === schedule;
      const matchBudget = budget === 'todos' || m.budget === budget;
      return matchText && matchZone && matchSchedule && matchBudget;
    });

    renderMarkets(filtered);
    showFeedback(`Se encontraron ${filtered.length} mercado(s) según tus preferencias.`);
  });

  document.getElementById('btn-reset-markets').addEventListener('click', () => {
    filterForm.reset();
    renderMarkets(marketsData);
    showFeedback('Filtros restablecidos. Mostrando todos los mercados.');
  });

  // IA Simulada: Planificadores (Aceptar, Modificar, Rechazar)
  const aiPlanText = document.getElementById('ai-plan-text');
  const aiPlanStatus = document.getElementById('ai-plan-status');
  const aiPlanModifier = document.getElementById('ai-plan-modifier');

  document.getElementById('btn-ai-plan-accept').addEventListener('click', () => {
    aiPlanStatus.textContent = '✅ Recomendación aplicada';
    renderMarkets([marketsData[0]]);
    showFeedback('Ruta aplicada: mostrando Mercado Central San Isidro con precios económicos.');
  });

  document.getElementById('btn-ai-plan-modify').addEventListener('click', () => {
    aiPlanModifier.classList.toggle('hidden');
  });

  document.getElementById('btn-ai-plan-apply').addEventListener('click', () => {
    const priority = document.getElementById('ai-plan-priority').value;
    if (priority === 'ahorro') {
      aiPlanText.innerHTML = 'Prioridad <strong>Ahorro</strong>: Te sugerimos <strong>Mercado Central San Isidro</strong> (precios bajos y 48 puestos competitivos).';
      renderMarkets(marketsData.filter((m) => m.budget === 'economico'));
    } else if (priority === 'cercania') {
      aiPlanText.innerHTML = 'Prioridad <strong>Estacionamiento fácil</strong>: Te sugerimos <strong>Feria Verde del Parque Norte</strong> con acceso vehicular directo.';
      renderMarkets([marketsData[1]]);
    } else {
      aiPlanText.innerHTML = 'Prioridad <strong>Horario tarde/noche</strong>: Te sugerimos <strong>Mercado Vecinal Sur</strong> abierto hasta las 20:00.';
      renderMarkets(marketsData.filter((m) => m.schedule === 'tarde'));
    }
    aiPlanModifier.classList.add('hidden');
    aiPlanStatus.textContent = '🔄 Sugerencia personalizada';
    showFeedback('Recomendación de IA actualizada según tu prioridad.');
  });

  document.getElementById('btn-ai-plan-reject').addEventListener('click', () => {
    aiPlanStatus.textContent = '❌ Sugerencia descartada';
    aiPlanModifier.classList.add('hidden');
    renderMarkets(marketsData);
    showFeedback('Recomendación descartada. Puedes explorar libremente todos los mercados.');
  });

  // Render inicial de mercados
  renderMarkets(marketsData);

  /* =========================================================
     5. INTERFAZ 2: COMPRADORES EXPLORADORES
     ========================================================= */
  const productsGrid = document.getElementById('products-grid');
  const shoppingListEl = document.getElementById('shopping-list-items');
  const listCountBadge = document.getElementById('list-count-badge');
  const listTotalEl = document.getElementById('shopping-list-total');
  let shoppingCart = [];

  function renderProducts(category = 'todos') {
    productsGrid.innerHTML = '';
    const filtered = productsData.filter((p) => {
      if (category === 'todos') return true;
      if (category === 'ofertas') return p.isOffer;
      if (category === 'temporada') return p.isSeason;
      return p.category === category;
    });

    filtered.forEach((prod) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <div>
          <div class="product-visual">
            <span class="product-tag">${prod.tag}</span>
            <span aria-hidden="true">${prod.icon}</span>
          </div>
          <h3>${prod.name}</h3>
        </div>
        <div>
          <p class="product-price">$${prod.price.toFixed(2)}</p>
          <button type="button" class="btn btn-primary btn-block btn-sm" data-add-id="${prod.id}">
            + Agregar a lista
          </button>
        </div>
      `;
      productsGrid.appendChild(card);
    });

    productsGrid.querySelectorAll('button[data-add-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-add-id'));
        addToShoppingList(id);
      });
    });
  }

  function addToShoppingList(productId) {
    const product = productsData.find((p) => p.id === productId);
    if (!product) return;

    const existing = shoppingCart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      shoppingCart.push({ ...product, qty: 1 });
    }
    updateShoppingListUI();
    showFeedback(`"${product.name}" agregado a tu lista de compras.`);
  }

  function updateShoppingListUI() {
    shoppingListEl.innerHTML = '';
    if (shoppingCart.length === 0) {
      shoppingListEl.innerHTML = '<li class="empty-msg">Tu lista está vacía. Agrega productos del catálogo.</li>';
      listCountBadge.textContent = '0 ítems';
      listTotalEl.textContent = '$0.00';
      return;
    }

    let totalItems = 0;
    let totalAmount = 0;

    shoppingCart.forEach((item) => {
      totalItems += item.qty;
      totalAmount += item.price * item.qty;

      const li = document.createElement('li');
      li.className = 'shopping-list-item';
      li.innerHTML = `
        <div>
          <strong>${item.name}</strong><br>
          <small>$${item.price.toFixed(2)} c/u</small>
        </div>
        <div class="item-controls">
          <button type="button" class="mini-btn" data-action="dec" data-id="${item.id}" aria-label="Restar ${item.name}">−</button>
          <span>${item.qty}</span>
          <button type="button" class="mini-btn" data-action="inc" data-id="${item.id}" aria-label="Sumar ${item.name}">+</button>
          <button type="button" class="mini-btn remove" data-action="del" data-id="${item.id}" aria-label="Eliminar ${item.name}">✕</button>
        </div>
      `;
      shoppingListEl.appendChild(li);
    });

    listCountBadge.textContent = `${totalItems} ítem(s)`;
    listTotalEl.textContent = `$${totalAmount.toFixed(2)}`;

    shoppingListEl.querySelectorAll('button[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-id'));
        const action = btn.getAttribute('data-action');
        const index = shoppingCart.findIndex((i) => i.id === id);
        if (index === -1) return;

        if (action === 'inc') shoppingCart[index].qty += 1;
        if (action === 'dec') {
          shoppingCart[index].qty -= 1;
          if (shoppingCart[index].qty <= 0) shoppingCart.splice(index, 1);
        }
        if (action === 'del') shoppingCart.splice(index, 1);

        updateShoppingListUI();
      });
    });
  }

  // Filtros de categorías
  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.getAttribute('data-category'));
    });
  });

  document.getElementById('btn-save-list').addEventListener('click', () => {
    if (shoppingCart.length === 0) {
      showFeedback('Agrega al menos un producto antes de guardar tu lista.', true);
      return;
    }
    showFeedback('¡Lista de compras guardada correctamente para tu próxima visita!');
  });

  document.getElementById('btn-clear-list').addEventListener('click', () => {
    shoppingCart = [];
    updateShoppingListUI();
    showFeedback('Lista de compras vaciada.');
  });

  // IA Simulada: Exploradores
  let currentRecommendedIds = [101, 102]; // Mango + Palta por defecto
  const aiExpText = document.getElementById('ai-exp-text');
  const aiExpStatus = document.getElementById('ai-exp-status');
  const aiExpModifier = document.getElementById('ai-exp-modifier');

  document.getElementById('btn-ai-exp-accept').addEventListener('click', () => {
    currentRecommendedIds.forEach((id) => addToShoppingList(id));
    aiExpStatus.textContent = '✅ Ingredientes agregados';
    showFeedback('Ingredientes de la receta agregados a tu lista de compras.');
  });

  document.getElementById('btn-ai-exp-modify').addEventListener('click', () => {
    aiExpModifier.classList.toggle('hidden');
  });

  document.getElementById('btn-ai-exp-apply').addEventListener('click', () => {
    const pref = document.getElementById('ai-exp-preference').value;
    if (pref === 'saludable') {
      currentRecommendedIds = [101, 102];
      aiExpText.innerHTML = '<strong>Idea Saludable:</strong> Ensalada Fresca con <em>Mango Kent</em> y <em>Palta Hass</em> de temporada.';
    } else if (pref === 'ahorro') {
      currentRecommendedIds = [104, 105];
      aiExpText.innerHTML = '<strong>Combo Ahorro:</strong> Aprovecha <em>Fresas del Valle (-20%)</em> y <em>Zanahoria Orgánica</em> al mejor precio.';
    } else {
      currentRecommendedIds = [106, 104];
      aiExpText.innerHTML = '<strong>Desayuno Natural:</strong> Jugo energizante con <em>Naranja de Jugo</em> y <em>Fresas frescas</em>.';
    }
    aiExpModifier.classList.add('hidden');
    aiExpStatus.textContent = '🔄 Receta actualizada';
    showFeedback('Sugerencia culinaria actualizada.');
  });

  document.getElementById('btn-ai-exp-reject').addEventListener('click', () => {
    aiExpStatus.textContent = '❌ Sugerencia omitida';
    aiExpModifier.classList.add('hidden');
    showFeedback('Sugerencia omitida. Explora el catálogo libremente.');
  });

  renderProducts('todos');

  /* =========================================================
     6. INTERFAZ 3: ASISTENCIA DIGITAL (ACCESIBLE Y GUIADA)
     ========================================================= */
  const stockSelect = document.getElementById('stock-product-select');
  const stockResultBox = document.getElementById('stock-result-box');
  const orderProductSelect = document.getElementById('order-product');
  const orderQtyInput = document.getElementById('order-quantity');
  const orderNameInput = document.getElementById('order-customer-name');
  const orderModeSelect = document.getElementById('order-delivery-mode');

  const sumProduct = document.getElementById('sum-product');
  const sumQty = document.getElementById('sum-qty');
  const sumMode = document.getElementById('sum-mode');
  const sumTotal = document.getElementById('sum-total');

  function updateOrderSummary() {
    const selectedOption = orderProductSelect.options[orderProductSelect.selectedIndex];
    const productName = orderProductSelect.value;
    const unitPrice = selectedOption ? Number(selectedOption.getAttribute('data-price') || 0) : 0;
    const qty = Math.max(1, Number(orderQtyInput.value) || 1);

    sumProduct.textContent = productName || 'Ninguno seleccionado';
    sumQty.textContent = qty;
    sumMode.textContent = orderModeSelect.value;
    sumTotal.textContent = `$${(unitPrice * qty).toFixed(2)}`;
  }

  // Consultar disponibilidad simulada
  document.getElementById('btn-check-stock').addEventListener('click', () => {
    const chosen = stockSelect.value;
    const info = stockDatabase[chosen];
    if (info && info.available) {
      stockResultBox.classList.remove('hidden');
      stockResultBox.innerHTML = `✅ ¡Sí hay disponible! <strong>${chosen}</strong> está disponible hoy en <strong>${info.stalls}</strong> a <strong>$${info.price.toFixed(2)}</strong>.`;
      document.getElementById('ai-ast-step-indicator').textContent = 'Paso 2 de 3';
      document.getElementById('ai-ast-text').innerHTML = `<strong>Paso 2:</strong> ¡Excelente! Ya verificaste disponibilidad. Ahora selecciona <strong>${chosen}</strong> en el formulario de abajo y elige la cantidad.`;
    }
  });

  // Controles de cantidad grandes (+ / -)
  document.getElementById('btn-qty-minus').addEventListener('click', () => {
    const current = Number(orderQtyInput.value) || 1;
    if (current > 1) {
      orderQtyInput.value = current - 1;
      updateOrderSummary();
    }
  });

  document.getElementById('btn-qty-plus').addEventListener('click', () => {
    const current = Number(orderQtyInput.value) || 1;
    if (current < 10) {
      orderQtyInput.value = current + 1;
      updateOrderSummary();
    }
  });

  orderProductSelect.addEventListener('change', updateOrderSummary);
  orderQtyInput.addEventListener('input', updateOrderSummary);
  orderModeSelect.addEventListener('change', updateOrderSummary);

  // IA Simulada: Asistente Virtual Guiado
  const aiAstModifier = document.getElementById('ai-ast-modifier');
  const aiAstText = document.getElementById('ai-ast-text');

  document.getElementById('btn-ai-ast-accept').addEventListener('click', () => {
    const suggestedProduct = document.getElementById('ai-ast-quick-choice').value;
    stockSelect.value = suggestedProduct;
    orderProductSelect.value = suggestedProduct;
    orderQtyInput.value = 1;
    updateOrderSummary();
    document.getElementById('ai-ast-step-indicator').textContent = 'Paso 3 de 3';
    aiAstText.innerHTML = `<strong>Paso 3:</strong> Ya cargamos <strong>${suggestedProduct}</strong> en tu pedido. Solo escribe tu nombre y presiona el botón naranja <strong>"Confirmar mi pedido"</strong>.`;
    showFeedback(`El asistente cargó "${suggestedProduct}" en tu formulario.`);
  });

  document.getElementById('btn-ai-ast-modify').addEventListener('click', () => {
    aiAstModifier.classList.toggle('hidden');
  });

  document.getElementById('btn-ai-ast-apply').addEventListener('click', () => {
    const chosen = document.getElementById('ai-ast-quick-choice').value;
    stockSelect.value = chosen;
    orderProductSelect.value = chosen;
    updateOrderSummary();
    aiAstModifier.classList.add('hidden');
    aiAstText.innerHTML = `<strong>Sugerencia actualizada:</strong> Seleccionaste <strong>${chosen}</strong>. Escribe tu nombre abajo para confirmar.`;
    showFeedback(`Sugerencia cambiada a "${chosen}".`);
  });

  document.getElementById('btn-ai-ast-reject').addEventListener('click', () => {
    aiAstModifier.classList.add('hidden');
    aiAstText.innerHTML = '<strong>Modo libre activo:</strong> Completa los pasos 1, 2 y 3 a tu propio ritmo.';
    showFeedback('Ayuda automática pausada. Puedes completar el formulario manualmente.');
  });

  // Confirmar, Corregir y Cancelar Pedido
  document.getElementById('btn-confirm-order').addEventListener('click', () => {
    const product = orderProductSelect.value;
    const customer = orderNameInput.value.trim();

    if (!product) {
      showFeedback('Por favor, elige primero un producto en el Paso 2.', true);
      orderProductSelect.focus();
      return;
    }
    if (customer.length < 3) {
      showFeedback('Por favor, escribe tu nombre completo para preparar tu pedido.', true);
      orderNameInput.focus();
      return;
    }

    const total = sumTotal.textContent;
    showFeedback(`🎉 ¡Pedido confirmado para ${customer}! Producto: ${product} (${orderQtyInput.value} unid.) — Total: ${total}.`);
    document.getElementById('ai-ast-step-indicator').textContent = '✅ Pedido completado';
  });

  document.getElementById('btn-edit-order').addEventListener('click', () => {
    orderProductSelect.focus();
    showFeedback('Puedes modificar el producto, la cantidad o tu nombre en el Paso 2.');
  });

  document.getElementById('btn-cancel-order').addEventListener('click', () => {
    document.getElementById('assisted-order-form').reset();
    orderQtyInput.value = 1;
    stockResultBox.classList.add('hidden');
    updateOrderSummary();
    document.getElementById('ai-ast-step-indicator').textContent = 'Paso 1 de 3';
    showFeedback('Pedido cancelado y formulario limpiado por completo.');
  });
});