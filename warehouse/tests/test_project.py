import sys
import unittest
from copy import deepcopy
from decimal import Decimal
from pathlib import Path
from lxml import etree as E
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from core import ROOT, validate, transform
class ProjectTests(unittest.TestCase):
    def setUp(self):
        self.sources=sorted((ROOT/'data').glob('*.xml'))
        self.doc=validate(self.sources[0].read_bytes())
    def reject(self,doc):
        with self.assertRaises((ValueError,E.XMLSyntaxError)):validate(E.tostring(doc))
    def test_assignment_coverage(self):
        schema=E.DTD(str(ROOT/'schema/warehouse.dtd')); elements=list(schema.iterelements())
        self.assertGreaterEqual(len(elements),20)
        self.assertGreaterEqual(len({a.name for e in elements for a in e.iterattributes()}),5)
        self.assertEqual(len(self.sources),5)
        sheets=list((ROOT/'xslt').glob('*/*.xsl'))
        self.assertEqual(len(sheets),8)
        self.assertEqual([sum(s.parent.name==k for s in sheets) for k in ('html','xml','text')],[4,2,2])
        for path in self.sources:
            doc=validate(path.read_bytes())
            for group,child in [('suppliers','supplier'),('customers','customer')]:
                nodes=doc.findall(f'{group}/{child}')
                self.assertEqual(len(nodes),3)
                self.assertTrue(all(len(node)>=3 for node in nodes))
    def test_all_transforms_match_independent_stock_calculation(self):
        for path in self.sources:
            doc=validate(path.read_bytes())
            expected={p.get('id'):int(p.findtext('openingStock')) for p in doc.findall('products/product')}
            for m in doc.findall('movements/movement'):
                expected[m.get('productRef')]+=int(m.findtext('quantity'))*(1 if m.get('type')=='приход' else -1)
            low={p.get('id'):int(p.findtext('minimumStock'))-expected[p.get('id')] for p in doc.findall('products/product') if expected[p.get('id')]<int(p.findtext('minimumStock'))}
            for sheet in (ROOT/'xslt').glob('*/*.xsl'):
                result=transform(doc,sheet)
                self.assertTrue(result)
                if sheet.parent.name=='html':
                    html=E.HTML(result);self.assertTrue(html.xpath('//h1'))
                    self.assertEqual(html.get('lang'),'bg')
                elif sheet.parent.name=='xml': E.fromstring(result)
                else:self.assertIn('СПИСЪК' if sheet.stem=='dispatch' else 'СПРАВКА',result.decode())
            stock=E.fromstring(transform(doc,ROOT/'xslt/xml/stock.xsl'))
            self.assertEqual({p.get('code'):int(p.findtext('available')) for p in stock},expected)
            for p in doc.findall('products/product'):
                item=stock.xpath('item[@code=$code]',code=p.get('id'))[0]
                self.assertEqual(Decimal(item.findtext('value')),expected[p.get('id')]*Decimal(p.findtext('unitPrice')))
            orders=E.fromstring(transform(doc,ROOT/'xslt/xml/orders.xsl'))
            self.assertEqual({p.get('product'):int(p.findtext('quantity')) for p in orders.findall('order/line')},low)
            html=E.HTML(transform(doc,ROOT/'xslt/html/reorder.xsl'))
            self.assertEqual(len(html.xpath('//tr[@class="low"]')),len(low))
    def test_known_example(self):
        stock=E.fromstring(transform(self.doc,ROOT/'xslt/xml/stock.xsl'))
        self.assertEqual(stock.findtext('item/available'),'11')
        self.assertEqual(stock.findtext('item/value'),'49.50')
    def test_missing_required_attribute(self):
        del self.doc.attrib['date'];self.reject(self.doc)
    def test_wrong_partner_kind(self):
        self.doc.find('movements/movement').set('partnerRef','клиент-роза');self.reject(self.doc)
    def test_wrong_supplier_kind(self):
        self.doc.find('products/product').set('supplierRef','клиент-роза');self.reject(self.doc)
    def test_dangling_reference(self):
        self.doc.find('movements/movement').set('productRef','липсващ');self.reject(self.doc)
    def test_duplicate_id(self):
        self.doc.find('products/product').set('id','доставчик-чаши');self.reject(self.doc)
    def test_bad_numbers(self):
        for value in ['-1','0','1.5','NaN','Infinity','текст']:
            doc=deepcopy(self.doc);doc.find('movements/movement/quantity').text=value;self.reject(doc)
    def test_negative_balance(self):
        self.doc.findall('movements/movement')[1].find('quantity').text='999';self.reject(self.doc)
    def test_negative_intermediate_balance(self):
        self.doc.find('products/product/openingStock').text='0'
        movements=self.doc.find('movements');outgoing=movements[1];movements.remove(outgoing);movements.insert(0,outgoing)
        self.reject(self.doc)
    def test_bad_dates(self):
        for value in ['2026-02-30','20261101','2026-11-02']:
            doc=deepcopy(self.doc);doc.find('movements/movement').set('date',value);self.reject(doc)
    def test_external_entity_rejected(self):
        text=E.tostring(self.doc,encoding='unicode').replace('Централен склад София','&secret;')
        data=('<!DOCTYPE warehouse [<!ENTITY secret SYSTEM "file:///etc/passwd">]>'+text).encode()
        with self.assertRaises(ValueError):validate(data)
    def test_empty_movements_and_at_minimum(self):
        self.doc.find('movements').clear()
        for p in self.doc.findall('products/product'):p.find('openingStock').text=p.findtext('minimumStock')
        validate(E.tostring(self.doc))
        orders=E.fromstring(transform(self.doc,ROOT/'xslt/xml/orders.xsl'))
        self.assertEqual(len(orders.findall('order/line')),0)
if __name__=='__main__':unittest.main(verbosity=2)
