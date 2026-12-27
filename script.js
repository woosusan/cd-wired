(() => {
  const email = 'admin@cd-wired.cn';
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  let preferred = 'en';
  try { preferred = localStorage.getItem('wired-language') || 'en'; } catch (_) {}
  const setLanguage = (lang) => {
    lang = lang === 'zh' ? 'zh' : 'en';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = lang === 'zh' ? '威达机电 | 工业电气解决方案' : 'WIRED | Industrial Electrical Solutions';
    document.querySelectorAll('[data-en][data-zh]').forEach(el => { el.textContent = el.dataset[lang]; });
    document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
    nav.setAttribute('aria-label', lang === 'zh' ? '主导航' : 'Main navigation');
    menu.setAttribute('aria-label', lang === 'zh' ? '展开或收起导航' : 'Toggle navigation');
    document.querySelectorAll('[data-rfq]').forEach(el => {
      const category = el.dataset.rfq;
      const categoryName = lang === 'zh' ? (el.dataset.rfqZh || category) : category;
      const subject = lang === 'zh' ? (category === 'general' ? '产品询价' : category === 'custom' ? '电气箱体定制询价' : `${categoryName} 询价`) : (category === 'general' ? 'Request for Quotation' : category === 'custom' ? 'Custom Enclosure Inquiry' : `${categoryName} Inquiry`);
      const body = lang === 'zh' ? '您好，威达机电：\n\n请协助报价。\n公司名称：\n产品型号 / 项目要求：\n数量：\n交货地区：\n其他要求：\n\n如有图纸或 BOM，请添加为邮件附件。\n谢谢！' : 'Hello Wired,\n\nPlease provide a quotation for the following.\nCompany name:\nPart number / project requirements:\nQuantity:\nDelivery destination:\nAdditional requirements:\n\nPlease attach drawings or BOM files if applicable.\nThank you.';
      el.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
    try { localStorage.setItem('wired-language', lang); } catch (_) {}
  };
  document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    nav.querySelectorAll('a').forEach(link => link.classList.toggle('active', link === a));
  }));
  document.getElementById('year').textContent = new Date().getFullYear();
  setLanguage(preferred);
})();
