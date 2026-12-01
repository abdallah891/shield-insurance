/* =========================================================
   SHIELD INSURANCE — بيانات مشتركة للنسخة التجريبية
   كل صفحات المنصة (الزبون، الفريق) بتقرا وبتكتب بنفس المخزن،
   فأي طلب من الزبون بيوصل للوحة الفريق فوراً.
   بالنسخة الحقيقية هاد كله بينتقل لـ Firebase.
   ========================================================= */
(function () {
  const KEY = 'opsroom_demo_v1';
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const D = (n, base) => { const d = base ? new Date(base + 'T00:00') : new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);

  const OFFICE = { phone: '0599432658', wa: '970599432658', city: 'رام الله', cityEn: 'Ramallah' };

  const END_TYPES = [['vehicle', 'تعديل مركبة', 'Vehicle change'], ['driver_add', 'إضافة سائق', 'Add driver'], ['driver_remove', 'حذف سائق', 'Remove driver'],
    ['cover', 'تغيير تغطية', 'Change cover'], ['insured', 'تغيير المؤمَّن له / المستفيد', 'Change insured / beneficiary'], ['mortgage', 'إضافة أو شطب رهن', 'Add / remove lien'],
    ['extend', 'تمديد الفترة', 'Extend period'], ['cancel', 'إلغاء الوثيقة', 'Cancel policy'], ['other', 'أخرى', 'Other']];
  const END_ST = [['requested', 'طلب جديد', '#4f7fe0'], ['sent', 'مُرسل للشركة', '#e0a84a'], ['approved', 'معتمد', '#3fb37f'], ['rejected', 'مرفوض', '#e5484d']];

  function validId(v) {
    v = String(v || '').trim();
    if (!/^\d{1,9}$/.test(v)) return false;
    v = v.padStart(9, '0'); let t = 0;
    for (let i = 0; i < 9; i++) { let d = +v[i] * (i % 2 ? 2 : 1); if (d > 9) d -= 9; t += d; }
    return t % 10 === 0;
  }

  function seed() {
    const now = Date.now(), m = {};
    const C = [['c1', 'محمد الجعبري', '0599123456', 'الخليل', 1, '401234562'], ['c2', 'سارة القواسمي', '0568234567', 'رام الله', 0, '402345672'], ['c3', 'أحمد التميمي', '0597345678', 'بيت لحم', 0, '853456788'],
      ['c4', 'خالد النتشة', '0599456789', 'الخليل', 1, '904567898'], ['c5', 'ليلى أبو سنينة', '0562567890', 'البيرة', 0, '935678904'], ['c6', 'يوسف الشرباتي', '0598678901', 'نابلس', 0, '806789012'],
      ['c7', 'رنا الزعتري', '0569789012', 'رام الله', 0, '417890126'], ['c8', 'شركة النور للمقاولات', '0222234567', 'رام الله', 1, '568901235']];
    m.clients = C.map(([id, name, phone, city, vip, idNo], i) => ({ id, name, phone, city, vip: !!vip, idNo, pin: '1234', createdAt: now - i * 864e5 }));
    const P = [['p1', 'c1', 'car', 'شامل', 'ترست', 2400, 'ILS', D(4), 'Hyundai Tucson 2022'], ['p2', 'c2', 'travel', 'شنغن', 'التكافل', 45, 'EUR', D(12), ''], ['p3', 'c3', 'car', 'إلزامي', 'المشرق', 1300, 'ILS', D(26), 'Kia Picanto 2019'],
      ['p4', 'c4', 'vip', 'باقة VIP عائلية', 'ترست', 3200, 'USD', D(95), ''], ['p5', 'c8', 'property', 'إصابات عمل', 'الوطنية', 5600, 'ILS', D(210), ''], ['p6', 'c5', 'car', 'طرف ثالث', 'التكافل', 900, 'ILS', D(-9), 'Skoda Octavia 2018'],
      ['p7', 'c6', 'property', 'حريق وسرقة', 'المشرق', 650, 'JOD', D(-38), ''], ['p8', 'c7', 'travel', 'عمرة', 'ترست', 30, 'USD', D(-120), ''], ['p9', 'c1', 'property', 'منزل', 'الوطنية', 1100, 'ILS', D(160), ''],
      ['p10', 'c4', 'car', 'شامل', 'ترست', 3100, 'ILS', D(1), 'BMW X5 2021'], ['p11', 'c2', 'car', 'شامل', 'ترست', 2750, 'ILS', D(48), 'Toyota Corolla 2023']];
    m.policies = P.map(([id, clientId, type, subType, insurer, premium, premiumCur, end, vehicle], i) => ({ id, clientId, type, subType, insurer, premium, premiumCur, end, vehicle, start: D(-365, end), policyNo: '25-1-01-01-00' + (7310 + i * 17), createdAt: now - i * 36e5 }));
    m.claims = [['k1', 'c1', 'car', 'حادث سير — صدمة خلفية', 'new', 4200, 'ILS', D(-2), 'p1'], ['k2', 'c3', 'car', 'كسر زجاج أمامي', 'review', 850, 'ILS', D(-6), 'p3'], ['k3', 'c8', 'property', 'إصابة عامل بالموقع', 'docs', 12000, 'ILS', D(-15), 'p5'],
      ['k4', 'c2', 'travel', 'إلغاء رحلة', 'approved', 300, 'EUR', D(-20), 'p2'], ['k5', 'c4', 'vip', 'علاج بالخارج', 'paid', 2500, 'USD', D(-40), 'p4'], ['k6', 'c6', 'property', 'تسرّب مياه', 'rejected', 700, 'JOD', D(-30), 'p7']]
      .map(([id, clientId, type, title, status, amount, amountCur, date, policyId], i) => ({ id, clientId, type, title, status, amount, amountCur, date, policyId, policyNo: m.policies.find(p => p.id === policyId)?.policyNo || '', createdAt: now - i * 72e5 }));
    m.endorsements = [{ id: 'e1', clientId: 'c1', policyId: 'p1', policyNo: m.policies[0].policyNo, kind: 'vehicle', status: 'sent', effective: D(3), premiumDiff: 180, premiumDiffCur: 'ILS', details: 'تغيير لون المركبة وتركيب جنط جديد', createdAt: now - 5e6 },
      { id: 'e2', clientId: 'c3', policyId: 'p3', policyNo: m.policies[2].policyNo, kind: 'driver_add', status: 'requested', effective: D(1), premiumDiff: 0, premiumDiffCur: 'ILS', details: 'إضافة الابن كسائق (رخصة جديدة)', createdAt: now - 2e6 },
      { id: 'e3', clientId: 'c2', policyId: 'p11', policyNo: m.policies[10].policyNo, kind: 'mortgage', status: 'approved', effective: D(-10), premiumDiff: 0, premiumDiffCur: 'ILS', details: 'إضافة رهن لصالح البنك', createdAt: now - 9e7 }];
    m.tasks = [['t1', 'جهّز عروض تجديد للبوالص اللي بتخلص هالشهر', 'staff', 'high', 'todo', D(1)], ['t2', 'تابع أوراق مطالبة شركة النور مع الوطنية', 'staff', 'high', 'doing', D(0)], ['t3', 'صمّم بوست لتأمين السفر', 'staff', 'mid', 'todo', D(3)],
      ['t4', 'وقّع اتفاقية العمولات الجديدة مع التكافل', 'admin', 'mid', 'doing', D(5)], ['t5', 'رتّب أرشيف ملفات 2023', 'staff', 'low', 'todo', D(10)], ['t6', 'راجع كشف حساب المشرق', 'admin', 'mid', 'done', D(-1)]]
      .map(([id, title, assignee, priority, status, due], i) => ({ id, title, assignee, priority, status, due, createdAt: now - i * 5e6 }));
    m.campaigns = [{ id: 'g1', name: 'تأمين السفر — موسم الصيف', channel: 'فيسبوك', status: 'live', start: D(-12), end: D(18), budget: 600, budgetCur: 'ILS', leads: 14 }, { id: 'g2', name: 'خصم تجديد الشامل', channel: 'واتساب', status: 'plan', start: D(5), end: D(35), budget: 200, budgetCur: 'ILS', leads: 0 }];
    m.calls = [{ id: 'l1', name: 'سارة القواسمي', phone: '0568234567', direction: 'out', purpose: 'تجديد', outcome: 'بدها عرض سعر للسفر', followUp: D(0), createdAt: now - 3e6 }, { id: 'l2', name: 'أبو مازن', phone: '0597001122', direction: 'in', purpose: 'استفسار', outcome: 'سأل عن تأمين شامل لسيارة 2019', followUp: D(2), createdAt: now - 9e6 }];
    m.leads = [{ id: 'n1', name: 'أبو مازن', phone: '0597001122', interest: 'car', source: 'اتصال', stage: 'new' }, { id: 'n2', name: 'هبة الرجبي', phone: '0569112233', interest: 'travel', source: 'إنستغرام', stage: 'contacted' }, { id: 'n3', name: 'مصنع الأمل', phone: '0222998877', interest: 'property', source: 'توصية زبون', stage: 'quoted' }];
    m.debts = [{ id: 'd1', clientId: 'c5', desc: 'قسط بوليصة طرف ثالث', amount: 900, amountCur: 'ILS', paid: 300, due: D(-12) }, { id: 'd2', clientId: 'c8', desc: 'دفعة ثانية — إصابات عمل', amount: 2800, amountCur: 'ILS', paid: 0, due: D(8) },
      { id: 'd3', clientId: 'c6', desc: 'تأمين حريق وسرقة', amount: 650, amountCur: 'JOD', paid: 400, due: D(-40) }, { id: 'd4', clientId: 'c4', desc: 'باقة VIP', amount: 3200, amountCur: 'USD', paid: 2000, due: D(20) }, { id: 'd5', clientId: 'c1', desc: 'ملحق تعديل مركبة', amount: 180, amountCur: 'ILS', paid: 0, due: D(10) }];
    m.insurerAcc = [{ id: 'i1', company: 'ترست', dir: 'in', amount: 3400, amountCur: 'ILS', desc: 'عمولات الربع الثالث', date: D(-20) }, { id: 'i2', company: 'ترست', dir: 'out', amount: 8200, amountCur: 'ILS', desc: 'أقساط محصّلة لصالح الشركة', date: D(-10) }, { id: 'i3', company: 'التكافل', dir: 'in', amount: 1250, amountCur: 'ILS', desc: 'عمولات سفر', date: D(-15) }];
    m.files = [{ id: 'f1', title: 'بوالص سيارات 2022', category: 'بوالص', status: 'done', location: 'رف 1', count: 140 }, { id: 'f2', title: 'مطالبات 2023 المغلقة', category: 'مطالبات', status: 'progress', location: 'درج المطالبات', count: 65 }, { id: 'f3', title: 'كشوفات حسابات الشركات القديمة', category: 'حسابات', status: 'pending', location: 'صندوق 3', count: 40 }];
    m.activity = [{ id: 'a1', ts: now - 6e5, by: 'client-c3', byName: 'أحمد التميمي', role: 'client', action: 'end_req', col: 'endorsements', title: 'إضافة سائق — أحمد التميمي' }, { id: 'a2', ts: now - 36e5, by: 'team-staff', byName: 'الموظف', role: 'staff', action: 'move', col: 'claims', title: 'كسر زجاج أمامي (أحمد التميمي)', extra: 'قيد المراجعة' }];
    m.meta = [{ id: 'settings', agencyName: 'SHIELD INSURANCE', managerName: 'المدير', cc: '970' }];
    return m;
  }

  const bc = (() => { try { return new BroadcastChannel('opsroom'); } catch { return null; } })();
  function load() { let m = null; try { m = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!m || !m.clients) { m = seed(); save(m, false); } if (!m.endorsements) m.endorsements = []; return m; }
  function save(m, notify = true) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch {} if (notify) try { bc && bc.postMessage(1); } catch {} }
  function onChange(cb) { if (bc) bc.addEventListener('message', cb); addEventListener('storage', e => { if (e.key === KEY) cb(); }); }

  window.SHIELD_DATA = { KEY, seed, load, save, onChange, uid, D, iso, validId, OFFICE, END_TYPES, END_ST };
})();
