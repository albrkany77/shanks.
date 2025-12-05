document.addEventListener('DOMContentLoaded', function () {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.shop-card');
  const pageButtons = document.querySelectorAll('.page-btn');

  if (!cards.length) return;

  let currentFilter = 'all';
  let currentPage = 1;
  const maxPage = 2; // عدد الصفحات (بنضيف ألعاب صفحة 2 لاحقًا)

  function applyFilters() {
    cards.forEach(card => {
      const categories = card.dataset.category.split(' ');
      const page = parseInt(card.dataset.page);

      const matchFilter = currentFilter === 'all' || categories.includes(currentFilter);
      const matchPage = page === currentPage;

      if (matchFilter && matchPage) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // فلترة حسب النوع
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentFilter = btn.dataset.filter;
      currentPage = 1; // نرجع الصفحة إلى 1 عند تغيير الفلتر

      // تحديث أزرار الصفحات
      pageButtons.forEach(pb => {
        if (pb.dataset.page === "1") pb.classList.add('active');
        else if (!['prev', 'next'].includes(pb.dataset.page)) pb.classList.remove('active');
      });

      applyFilters();
    });
  });

  // الترقيم (السلايدر)
  pageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.page;

      if (val === 'prev') {
        currentPage = Math.max(1, currentPage - 1);
      } else if (val === 'next') {
        currentPage = Math.min(maxPage, currentPage + 1);
      } else {
        currentPage = parseInt(val);
      }

      pageButtons.forEach(pb => {
        if (pb.dataset.page === String(currentPage)) pb.classList.add('active');
        else if (!['prev', 'next'].includes(pb.dataset.page)) pb.classList.remove('active');
      });

      applyFilters();
    });
  });

  // تشغيل أولي
  applyFilters();
});
