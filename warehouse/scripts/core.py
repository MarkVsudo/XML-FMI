"""DTD validation, domain rules and XSLT rendering (no browser XSLT dependency)."""
from pathlib import Path
from datetime import date
from decimal import Decimal, InvalidOperation
from io import BytesIO
from lxml import etree as ET
ROOT = Path(__file__).resolve().parents[1]

def validate(data):
    # Ignore caller-provided external DTDs; validate against our local trusted schema.
    parser = ET.XMLParser(resolve_entities=False, load_dtd=False, no_network=True)
    doc = ET.fromstring(data, parser)
    if any(isinstance(node, ET._Entity) for node in doc.iter()):
        raise ValueError('XML entities are not supported')
    schema = ET.DTD(str(ROOT / 'schema/warehouse.dtd'))
    if not schema.validate(doc):
        raise ValueError(str(schema.error_log))
    def require(condition, message):
        if not condition: raise ValueError(message)
    def day(value):
        try:
            parsed = date.fromisoformat(value)
            require(parsed.isoformat() == value, 'Датата трябва да е YYYY-MM-DD')
            return parsed
        except (ValueError, TypeError): raise ValueError('Невалидна дата: '+str(value))
    def number(node, field, positive=False, integer=True):
        raw = node.findtext(field)
        try: value = Decimal(raw)
        except (InvalidOperation, TypeError): raise ValueError('Невалидно число: '+field)
        require(value.is_finite(), 'Числото трябва да е крайно: '+field)
        require(value > 0 if positive else value >= 0, 'Невалидна стойност: '+field)
        require(not integer or value == value.to_integral_value(), 'Нужно е цяло число: '+field)
        if field == 'unitPrice': require(value.as_tuple().exponent >= -2, 'Цената е с до 2 десетични знака')
        return value
    for node in doc.iter():
        if len(node) == 0 and node.tag != 'movements': require(bool((node.text or '').strip()), 'Празен елемент: '+node.tag)
    snapshot = day(doc.get('date'))
    suppliers = {p.get('id') for p in doc.findall('suppliers/supplier')}
    customers = {p.get('id') for p in doc.findall('customers/customer')}
    products = {p.get('id'): p for p in doc.findall('products/product')}
    balance = {}
    for pid, product in products.items():
        require(product.get('supplierRef') in suppliers, 'supplierRef трябва да сочи доставчик')
        balance[pid] = number(product, 'openingStock')
        number(product, 'minimumStock'); number(product, 'packSize', True)
        number(product, 'unitPrice', True, False)
        number(product.find('location'), 'rack', True); number(product.find('location'), 'shelf', True)
    movements = doc.findall('movements/movement')
    for m in movements:
        require(m.get('productRef') in products, 'productRef трябва да сочи артикул')
        partners = suppliers if m.get('type') == 'приход' else customers
        require(m.get('partnerRef') in partners, 'Невалиден вид партньор за движението')
        require(day(m.get('date')) <= snapshot, 'Движение след датата на отчета')
        number(m, 'quantity', True)
    # Stable date sort preserves document order for movements on the same date.
    for m in sorted(movements, key=lambda n: n.get('date')):
        pid = m.get('productRef')
        balance[pid] += number(m, 'quantity', True) * (1 if m.get('type') == 'приход' else -1)
        require(balance[pid] >= 0, 'Недостатъчна наличност: '+pid)
    return doc

def transform(doc, stylesheet):
    xslt = ET.XSLT(ET.parse(str(stylesheet)), access_control=ET.XSLTAccessControl.DENY_ALL)
    return bytes(xslt(doc))

def build():
    count = 0
    for source in sorted((ROOT/'data').glob('*.xml')):
        doc = validate(source.read_bytes())
        target = ROOT/'reports'/source.stem
        target.mkdir(parents=True, exist_ok=True)
        for sheet in sorted((ROOT/'xslt').glob('*/*.xsl')):
            ext = {'html': 'html', 'xml': 'xml', 'text': 'txt'}[sheet.parent.name]
            (target/(sheet.stem+'.'+ext)).write_bytes(transform(doc, sheet))
            count += 1
        print(source.name+': DTD + бизнес правила OK; 8 трансформации')
    print(f'Готово: {count} справки.')

if __name__ == '__main__': build()
