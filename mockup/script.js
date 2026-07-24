(() => {
  'use strict';

  const STORAGE_KEY = 'taskboard-mockup';

  const LISTS = [
    { id: 'todo', name: '未着手' },
    { id: 'doing', name: '進行中' },
    { id: 'done', name: '完了' },
  ];

  const boardEl = document.getElementById('board');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const cardTitleInput = document.getElementById('cardTitleInput');
  const cardDescInput = document.getElementById('cardDescInput');
  const modalError = document.getElementById('modalError');
  const saveCardBtn = document.getElementById('saveCardBtn');
  const deleteCardBtn = document.getElementById('deleteCardBtn');

  let cards = [];
  let editingCardId = null;

  function nowIso() {
    return new Date().toISOString();
  }

  function makeId() {
    return 'card-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function seedInitialCards() {
    const t = nowIso();
    return [
      { id: makeId(), title: '資料を作る', description: '', listId: 'todo', createdAt: t, updatedAt: t, order: 0 },
      { id: makeId(), title: '請求書を送る', description: 'A社宛。金額を再確認してから送付', listId: 'todo', createdAt: t, updatedAt: t, order: 1 },
      { id: makeId(), title: '見積書を送る', description: '', listId: 'doing', createdAt: t, updatedAt: t, order: 0 },
      { id: makeId(), title: '打ち合わせ日程調整', description: '', listId: 'done', createdAt: t, updatedAt: t, order: 0 },
      { id: makeId(), title: '議事録作成', description: '', listId: 'done', createdAt: t, updatedAt: t, order: 1 },
    ];
  }

  function loadCards() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedInitialCards();
      saveCardsToStorage(seeded);
      return seeded;
    }
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {
      // 壊れたデータの場合は初期データで作り直す
    }
    const seeded = seedInitialCards();
    saveCardsToStorage(seeded);
    return seeded;
  }

  function saveCardsToStorage(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function persist() {
    saveCardsToStorage(cards);
  }

  function cardsByList(listId) {
    return cards
      .filter((c) => c.listId === listId)
      .sort((a, b) => a.order - b.order);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ---------- 描画 ----------

  function renderBoard() {
    boardEl.innerHTML = '';
    LISTS.forEach((list) => {
      boardEl.appendChild(renderList(list));
    });
  }

  function renderList(list) {
    const listCards = cardsByList(list.id);

    const listEl = document.createElement('section');
    listEl.className = 'list';
    listEl.dataset.listId = list.id;

    const header = document.createElement('div');
    header.className = 'list-header';
    header.innerHTML =
      '<span class="list-title">' + escapeHtml(list.name) + '</span>' +
      '<span class="list-count">' + listCards.length + '</span>';
    listEl.appendChild(header);

    const cardListEl = document.createElement('div');
    cardListEl.className = 'card-list';
    cardListEl.dataset.listId = list.id;
    listCards.forEach((card) => {
      cardListEl.appendChild(renderCard(card));
    });
    listEl.appendChild(cardListEl);

    attachListDropEvents(listEl, cardListEl);

    const form = document.createElement('form');
    form.className = 'add-card-form';
    form.innerHTML =
      '<textarea class="add-card-input" rows="1" placeholder="+ 新しいタスク..."></textarea>' +
      '<div class="add-card-actions">' +
      '<button type="submit" class="btn btn-primary">追加</button>' +
      '</div>';
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const textarea = form.querySelector('textarea');
      const title = textarea.value.trim();
      if (!title) return;
      addCard(list.id, title);
      textarea.value = '';
      textarea.focus();
    });
    listEl.appendChild(form);

    return listEl;
  }

  function renderCard(card) {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    cardEl.draggable = true;
    cardEl.dataset.cardId = card.id;

    const titleEl = document.createElement('div');
    titleEl.className = 'card-title';
    titleEl.textContent = card.title;
    cardEl.appendChild(titleEl);

    if (card.description) {
      const descEl = document.createElement('div');
      descEl.className = 'card-desc-preview';
      descEl.textContent = card.description;
      cardEl.appendChild(descEl);
    }

    cardEl.addEventListener('click', () => openModal(card.id));

    cardEl.addEventListener('dragstart', () => {
      cardEl.classList.add('dragging');
    });
    cardEl.addEventListener('dragend', () => {
      cardEl.classList.remove('dragging');
      commitOrderFromDom();
    });

    return cardEl;
  }

  // ---------- カードCRUD ----------

  function addCard(listId, title) {
    const t = nowIso();
    const order = cardsByList(listId).length;
    cards.push({
      id: makeId(),
      title,
      description: '',
      listId,
      createdAt: t,
      updatedAt: t,
      order,
    });
    persist();
    renderBoard();
  }

  function updateCard(id, title, description) {
    const card = cards.find((c) => c.id === id);
    if (!card) return;
    card.title = title;
    card.description = description;
    card.updatedAt = nowIso();
    persist();
    renderBoard();
  }

  function deleteCard(id) {
    cards = cards.filter((c) => c.id !== id);
    persist();
    renderBoard();
  }

  // ---------- モーダル ----------

  function openModal(id) {
    const card = cards.find((c) => c.id === id);
    if (!card) return;
    editingCardId = id;
    cardTitleInput.value = card.title;
    cardDescInput.value = card.description || '';
    modalError.textContent = '';
    modalOverlay.classList.add('open');
    cardTitleInput.focus();
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    editingCardId = null;
  }

  saveCardBtn.addEventListener('click', () => {
    const title = cardTitleInput.value.trim();
    if (!title) {
      modalError.textContent = 'タイトルを入力してください。';
      cardTitleInput.focus();
      return;
    }
    updateCard(editingCardId, title, cardDescInput.value.trim());
    closeModal();
  });

  deleteCardBtn.addEventListener('click', () => {
    if (!editingCardId) return;
    deleteCard(editingCardId);
    closeModal();
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeModal();
    }
  });

  // ---------- ドラッグ&ドロップ ----------

  function getDragAfterElement(container, y) {
    const els = [...container.querySelectorAll('.card:not(.dragging)')];
    return els.reduce(
      (closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
          return { offset, element: child };
        }
        return closest;
      },
      { offset: Number.NEGATIVE_INFINITY, element: null }
    ).element;
  }

  function attachListDropEvents(listEl, cardListEl) {
    cardListEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      const dragging = document.querySelector('.card.dragging');
      if (!dragging) return;
      const afterElement = getDragAfterElement(cardListEl, e.clientY);
      if (afterElement == null) {
        cardListEl.appendChild(dragging);
      } else {
        cardListEl.insertBefore(dragging, afterElement);
      }
    });

    listEl.addEventListener('dragenter', () => {
      listEl.classList.add('drag-over');
    });
    listEl.addEventListener('dragleave', (e) => {
      if (!listEl.contains(e.relatedTarget)) {
        listEl.classList.remove('drag-over');
      }
    });
    listEl.addEventListener('drop', () => {
      listEl.classList.remove('drag-over');
    });
  }

  function commitOrderFromDom() {
    document.querySelectorAll('.list').forEach((listEl) => {
      document.querySelectorAll('.list').forEach((l) => l.classList.remove('drag-over'));
    });

    const t = nowIso();
    document.querySelectorAll('.card-list').forEach((cardListEl) => {
      const listId = cardListEl.dataset.listId;
      [...cardListEl.children].forEach((cardEl, index) => {
        const card = cards.find((c) => c.id === cardEl.dataset.cardId);
        if (!card) return;
        if (card.listId !== listId || card.order !== index) {
          card.listId = listId;
          card.order = index;
          card.updatedAt = t;
        }
      });
    });
    persist();
    renderBoard();
  }

  // ---------- 初期化 ----------

  cards = loadCards();
  renderBoard();
})();
