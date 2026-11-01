const scenarios = [
  {
    "id": "склад-централен",
    "date": "2026-11-01",
    "name": "Централен склад София",
    "city": "София",
    "street": "ул. Складова 10",
    "postal": "1000",
    "stock": [
      "24",
      "40",
      "30",
      "15",
      "32",
      "18",
      "20",
      "25"
    ],
    "movements": [
      [
        "5",
        "Доставка-01-001"
      ],
      [
        "18",
        "Изписване-01-001"
      ],
      [
        "5",
        "Доставка-01-002"
      ],
      [
        "3",
        "Изписване-01-002"
      ],
      [
        "5",
        "Доставка-01-003"
      ],
      [
        "3",
        "Изписване-01-003"
      ],
      [
        "5",
        "Доставка-01-004"
      ],
      [
        "3",
        "Изписване-01-004"
      ],
      [
        "5",
        "Доставка-01-005"
      ],
      [
        "3",
        "Изписване-01-005"
      ],
      [
        "5",
        "Доставка-01-006"
      ],
      [
        "3",
        "Изписване-01-006"
      ],
      [
        "5",
        "Доставка-01-007"
      ],
      [
        "3",
        "Изписване-01-007"
      ],
      [
        "5",
        "Доставка-01-008"
      ],
      [
        "3",
        "Изписване-01-008"
      ]
    ]
  },
  {
    "id": "склад-пловдив",
    "date": "2026-11-02",
    "name": "Регионален склад Пловдив",
    "city": "Пловдив",
    "street": "ул. Индустриална 5",
    "postal": "4000",
    "stock": [
      "27",
      "43",
      "33",
      "18",
      "35",
      "21",
      "23",
      "28"
    ],
    "movements": [
      [
        "6",
        "Доставка-02-001"
      ],
      [
        "4",
        "Изписване-02-001"
      ],
      [
        "6",
        "Доставка-02-002"
      ],
      [
        "4",
        "Изписване-02-002"
      ],
      [
        "6",
        "Доставка-02-003"
      ],
      [
        "4",
        "Изписване-02-003"
      ],
      [
        "6",
        "Доставка-02-004"
      ],
      [
        "4",
        "Изписване-02-004"
      ],
      [
        "6",
        "Доставка-02-005"
      ],
      [
        "4",
        "Изписване-02-005"
      ],
      [
        "6",
        "Доставка-02-006"
      ],
      [
        "4",
        "Изписване-02-006"
      ],
      [
        "6",
        "Доставка-02-007"
      ],
      [
        "4",
        "Изписване-02-007"
      ],
      [
        "6",
        "Доставка-02-008"
      ],
      [
        "4",
        "Изписване-02-008"
      ]
    ]
  },
  {
    "id": "склад-варна",
    "date": "2026-11-03",
    "name": "Регионален склад Варна",
    "city": "Варна",
    "street": "ул. Пристанищна 9",
    "postal": "9000",
    "stock": [
      "30",
      "46",
      "36",
      "21",
      "38",
      "24",
      "26",
      "31"
    ],
    "movements": [
      [
        "7",
        "Доставка-03-001"
      ],
      [
        "5",
        "Изписване-03-001"
      ],
      [
        "7",
        "Доставка-03-002"
      ],
      [
        "5",
        "Изписване-03-002"
      ],
      [
        "7",
        "Доставка-03-003"
      ],
      [
        "5",
        "Изписване-03-003"
      ],
      [
        "7",
        "Доставка-03-004"
      ],
      [
        "5",
        "Изписване-03-004"
      ],
      [
        "7",
        "Доставка-03-005"
      ],
      [
        "5",
        "Изписване-03-005"
      ],
      [
        "7",
        "Доставка-03-006"
      ],
      [
        "5",
        "Изписване-03-006"
      ],
      [
        "7",
        "Доставка-03-007"
      ],
      [
        "5",
        "Изписване-03-007"
      ],
      [
        "7",
        "Доставка-03-008"
      ],
      [
        "5",
        "Изписване-03-008"
      ]
    ]
  },
  {
    "id": "склад-сезонен",
    "date": "2026-12-01",
    "name": "Сезонен склад за празнични поръчки",
    "city": "София",
    "street": "ул. Складова 12",
    "postal": "1000",
    "stock": [
      "33",
      "49",
      "39",
      "24",
      "41",
      "27",
      "29",
      "34"
    ],
    "movements": [
      [
        "8",
        "Доставка-04-001"
      ],
      [
        "6",
        "Изписване-04-001"
      ],
      [
        "8",
        "Доставка-04-002"
      ],
      [
        "6",
        "Изписване-04-002"
      ],
      [
        "8",
        "Доставка-04-003"
      ],
      [
        "6",
        "Изписване-04-003"
      ],
      [
        "8",
        "Доставка-04-004"
      ],
      [
        "6",
        "Изписване-04-004"
      ],
      [
        "8",
        "Доставка-04-005"
      ],
      [
        "6",
        "Изписване-04-005"
      ],
      [
        "8",
        "Доставка-04-006"
      ],
      [
        "6",
        "Изписване-04-006"
      ],
      [
        "8",
        "Доставка-04-007"
      ],
      [
        "6",
        "Изписване-04-007"
      ],
      [
        "8",
        "Доставка-04-008"
      ],
      [
        "6",
        "Изписване-04-008"
      ]
    ]
  },
  {
    "id": "склад-минимален",
    "date": "2026-12-02",
    "name": "Склад с критични наличности",
    "city": "Бургас",
    "street": "ул. Търговска 6",
    "postal": "8000",
    "stock": [
      "14",
      "17",
      "12",
      "10",
      "12",
      "10",
      "10",
      "12"
    ],
    "movements": [
      [
        "9",
        "Доставка-05-001"
      ],
      [
        "12",
        "Изписване-05-001"
      ],
      [
        "9",
        "Доставка-05-002"
      ],
      [
        "12",
        "Изписване-05-002"
      ],
      [
        "9",
        "Доставка-05-003"
      ],
      [
        "12",
        "Изписване-05-003"
      ],
      [
        "9",
        "Доставка-05-004"
      ],
      [
        "12",
        "Изписване-05-004"
      ],
      [
        "9",
        "Доставка-05-005"
      ],
      [
        "12",
        "Изписване-05-005"
      ],
      [
        "9",
        "Доставка-05-006"
      ],
      [
        "12",
        "Изписване-05-006"
      ],
      [
        "9",
        "Доставка-05-007"
      ],
      [
        "12",
        "Изписване-05-007"
      ],
      [
        "9",
        "Доставка-05-008"
      ],
      [
        "12",
        "Изписване-05-008"
      ]
    ]
  }
];

// Един XML документ, създаден изцяло чрез JavaScript DOM.
function createWarehouse(index) {
  const type = document.implementation.createDocumentType('warehouse', '', '../schema/warehouse.dtd');
  const xml = document.implementation.createDocument(null, 'warehouse', type);
  const root = xml.documentElement;
  root.setAttribute('id', 'склад-централен');
  root.setAttribute('date', '2026-11-01');
  root.setAttribute('currency', 'EUR');

  // Помощна функция: създава елемент и по желание текстов възел.
  function add(parent, name, text) {
    const element = xml.createElement(name);
    if (text !== undefined) element.appendChild(xml.createTextNode(text));
    parent.appendChild(element);
    return element;
  }
  function address(parent, city, street, postalCode) {
    const node = add(parent, 'address');
    add(node, 'city', city);
    add(node, 'street', street);
    add(node, 'postalCode', postalCode);
  }
  function contact(parent, tag, name, phone, email) {
    const node = add(parent, tag);
    add(node, 'fullName', name);
    add(node, 'phone', phone);
    add(node, 'email', email);
  }
  add(root, 'name', 'Централен склад София');
  address(root, 'София', 'ул. Складова 10', '1000');
  contact(root, 'manager', 'Николай Георгиев', '+359888000000', 'contact0@example.test');

  const suppliers = [
    ["доставчик-хартия", "Еко Опаковки ООД", "София", "ул. Искър 12", "1000", "Анна Петрова", "+359888000001", "contact1@example.test"],
    ["доставчик-чаши", "Чаши и Капаци ООД", "Пловдив", "ул. Марица 8", "4000", "Иван Димов", "+359888000002", "contact2@example.test"],
    ["доставчик-кутии", "Сладък Пакет ЕООД", "Варна", "ул. Преслав 16", "9000", "Елена Стоянова", "+359888000003", "contact3@example.test"]
  ];
  const suppliersNode = add(root, 'suppliers');
  for (const row of suppliers) {
    const node = add(suppliersNode, 'supplier');
    node.setAttribute('id', row[0]);
    add(node, 'name', row[1]);
    address(node, row[2], row[3], row[4]);
    contact(node, 'contact', row[5], row[6], row[7]);
  }

  const customers = [
    ["клиент-роза", "Сладкарница Роза", "София", "ул. Рила 4", "1000", "Мария Иванова", "+359888000001", "contact1@example.test", "сладкарница"],
    ["клиент-ванилия", "Кафе Ванилия", "Пловдив", "ул. Родопи 7", "4000", "Петър Колев", "+359888000002", "contact2@example.test", "кафе-сладкарница"],
    ["клиент-коричка", "Пекарна Златна коричка", "Варна", "ул. Морска 3", "9000", "Десислава Попова", "+359888000003", "contact3@example.test", "пекарна"]
  ];
  const customersNode = add(root, 'customers');
  for (const row of customers) {
    const node = add(customersNode, 'customer');
    node.setAttribute('id', row[0]);
    node.setAttribute('type', row[8]);
    add(node, 'name', row[1]);
    address(node, row[2], row[3], row[4]);
    contact(node, 'contact', row[5], row[6], row[7]);
  }

  const products = [
    ["артикул-сламки", "доставчик-хартия", "Хартиени сламки", "Сламки", "Хартия", "250", "4.50", "24", "12", "Зона А", "1", "1", "Хартиени сламки за професионална употреба в сладкарски заведения."],
    ["артикул-чаши", "доставчик-чаши", "Чаши за кафе 250 мл", "Чаши", "Картон", "50", "3.20", "40", "15", "Зона А", "1", "2", "Чаши за кафе 250 мл за професионална употреба в сладкарски заведения."],
    ["артикул-капаци", "доставчик-чаши", "Капаци за чаши 80 мм", "Капаци", "Полипропилен", "50", "2.10", "30", "10", "Зона А", "1", "3", "Капаци за чаши 80 мм за професионална употреба в сладкарски заведения."],
    ["артикул-кутии", "доставчик-кутии", "Кутии за торта 30 см", "Кутии", "Картон", "25", "18.00", "15", "8", "Зона А", "2", "1", "Кутии за торта 30 см за професионална употреба в сладкарски заведения."],
    ["артикул-салфетки", "доставчик-хартия", "Бели салфетки", "Салфетки", "Целулоза", "500", "5.80", "32", "10", "Зона Б", "2", "2", "Бели салфетки за професионална употреба в сладкарски заведения."],
    ["артикул-лъжички", "доставчик-хартия", "Дървени лъжички", "Прибори", "Дърво", "100", "3.90", "18", "8", "Зона Б", "2", "3", "Дървени лъжички за професионална употреба в сладкарски заведения."],
    ["артикул-подложки", "доставчик-кутии", "Подложки за торта 28 см", "Подложки", "Картон", "10", "6.40", "20", "8", "Зона Б", "3", "1", "Подложки за торта 28 см за професионална употреба в сладкарски заведения."],
    ["артикул-пликове", "доставчик-хартия", "Хартиени пликове", "Пликове", "Хартия", "100", "7.20", "25", "10", "Зона Б", "3", "2", "Хартиени пликове за професионална употреба в сладкарски заведения."]
  ];
  const productsNode = add(root, 'products');
  for (const row of products) {
    const node = add(productsNode, 'product');
    node.setAttribute('id', row[0]);
    node.setAttribute('supplierRef', row[1]);
    node.setAttribute('unit', 'опаковка');
    const fields = ['name', 'category', 'material', 'packSize', 'unitPrice', 'openingStock', 'minimumStock'];
    fields.forEach((name, index) => add(node, name, row[index + 2]));
    const location = add(node, 'location');
    add(location, 'zone', row[9]);
    add(location, 'rack', row[10]);
    add(location, 'shelf', row[11]);
    add(node, 'description', row[12]);
  }

  const movements = [
    ["движение-1-приход", "приход", "2026-11-01", "артикул-сламки", "доставчик-хартия", "5", "Доставка-01-001", "Получена доставка"],
    ["движение-1-разход", "разход", "2026-11-01", "артикул-сламки", "клиент-роза", "18", "Изписване-01-001", "Заявка за консумативи от сладкарски обект"],
    ["движение-2-приход", "приход", "2026-11-01", "артикул-чаши", "доставчик-чаши", "5", "Доставка-01-002", "Получена доставка"],
    ["движение-2-разход", "разход", "2026-11-01", "артикул-чаши", "клиент-ванилия", "3", "Изписване-01-002", "Заявка за консумативи от сладкарски обект"],
    ["движение-3-приход", "приход", "2026-11-01", "артикул-капаци", "доставчик-чаши", "5", "Доставка-01-003", "Получена доставка"],
    ["движение-3-разход", "разход", "2026-11-01", "артикул-капаци", "клиент-коричка", "3", "Изписване-01-003", "Заявка за консумативи от сладкарски обект"],
    ["движение-4-приход", "приход", "2026-11-01", "артикул-кутии", "доставчик-кутии", "5", "Доставка-01-004", "Получена доставка"],
    ["движение-4-разход", "разход", "2026-11-01", "артикул-кутии", "клиент-роза", "3", "Изписване-01-004", "Заявка за консумативи от сладкарски обект"],
    ["движение-5-приход", "приход", "2026-11-01", "артикул-салфетки", "доставчик-хартия", "5", "Доставка-01-005", "Получена доставка"],
    ["движение-5-разход", "разход", "2026-11-01", "артикул-салфетки", "клиент-ванилия", "3", "Изписване-01-005", "Заявка за консумативи от сладкарски обект"],
    ["движение-6-приход", "приход", "2026-11-01", "артикул-лъжички", "доставчик-хартия", "5", "Доставка-01-006", "Получена доставка"],
    ["движение-6-разход", "разход", "2026-11-01", "артикул-лъжички", "клиент-коричка", "3", "Изписване-01-006", "Заявка за консумативи от сладкарски обект"],
    ["движение-7-приход", "приход", "2026-11-01", "артикул-подложки", "доставчик-кутии", "5", "Доставка-01-007", "Получена доставка"],
    ["движение-7-разход", "разход", "2026-11-01", "артикул-подложки", "клиент-роза", "3", "Изписване-01-007", "Заявка за консумативи от сладкарски обект"],
    ["движение-8-приход", "приход", "2026-11-01", "артикул-пликове", "доставчик-хартия", "5", "Доставка-01-008", "Получена доставка"],
    ["движение-8-разход", "разход", "2026-11-01", "артикул-пликове", "клиент-ванилия", "3", "Изписване-01-008", "Заявка за консумативи от сладкарски обект"]
  ];
  const movementsNode = add(root, 'movements');
  for (const row of movements) {
    const node = add(movementsNode, 'movement');
    const attributes = ['id', 'type', 'date', 'productRef', 'partnerRef'];
    attributes.forEach((name, index) => node.setAttribute(name, row[index]));
    add(node, 'quantity', row[5]);
    add(node, 'documentNumber', row[6]);
    add(node, 'note', row[7]);
  }
  // Променя стойностите в създаденото DOM дърво за избрания екземпляр.
  const scenario = scenarios[index];
  if (!scenario) throw new Error('Невалиден номер на документ.');
  root.setAttribute('id', scenario.id);
  root.setAttribute('date', scenario.date);
  root.getElementsByTagName('name')[0].textContent = scenario.name;
  const warehouseAddress = root.getElementsByTagName('address')[0];
  warehouseAddress.getElementsByTagName('city')[0].textContent = scenario.city;
  warehouseAddress.getElementsByTagName('street')[0].textContent = scenario.street;
  warehouseAddress.getElementsByTagName('postalCode')[0].textContent = scenario.postal;
  [...root.getElementsByTagName('product')].forEach((node, i) => {
    node.getElementsByTagName('openingStock')[0].textContent = scenario.stock[i];
  });
  [...root.getElementsByTagName('movement')].forEach((node, i) => {
    node.setAttribute('date', scenario.date);
    node.getElementsByTagName('quantity')[0].textContent = scenario.movements[i][0];
    node.getElementsByTagName('documentNumber')[0].textContent = scenario.movements[i][1];
  });
  return xml;

}

let generatedXML = '';
const selection = document.getElementById('document');
const output = document.getElementById('result');
const status = document.getElementById('status');
const download = document.getElementById('download');
selection.addEventListener('change', function () {
  generatedXML = '';
  output.textContent = '';
  output.hidden = true;
  download.disabled = true;
  status.textContent = 'Натисни „Създай XML чрез DOM“ за избрания документ.';
});
document.getElementById('create').addEventListener('click', function () {
  try {
    const xml = createWarehouse(Number(selection.value));
    generatedXML = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(xml);
    const parsed = new DOMParser().parseFromString(generatedXML, 'application/xml');
    if (parsed.getElementsByTagName('parsererror').length) throw new Error('Невалиден XML синтаксис.');
    output.textContent = generatedXML;
    output.hidden = false;
    download.disabled = false;
    status.textContent = 'Документът е създаден чрез DOM и е добре конструиран. Провери DTD валидността в XML редактор.';
  } catch (error) {
    generatedXML = '';
    download.disabled = true;
    output.textContent = '';
    output.hidden = true;
    status.textContent = error.message;
  }
});
download.addEventListener('click', function () {
  if (!generatedXML) return;
  const url = URL.createObjectURL(new Blob([generatedXML], { type: 'application/xml;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'warehouse-dom-' + String(Number(selection.value) + 1).padStart(2, '0') + '.xml';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
