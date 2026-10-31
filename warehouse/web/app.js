import {serialize} from './dom.js';
const select = document.querySelector('#dataset');
const reports = [
 ['inventory.html','01','Наличности','Количество, цена и стойност по артикули.','HTML'],
 ['reorder.html','02','Дозареждане','Консумативи под минималния запас.','HTML'],
 ['partners.html','03','Партньори','Доставчици и сладкарски обекти.','HTML'],
 ['movements.html','04','Движения','Проследимост на приходите и разходите.','HTML'],
 ['stock.xml','05','Обмен на наличности','Опростен XML за външна система.','XML'],
 ['orders.xml','06','Поръчки по доставчик','Недостигащите количества в XML.','XML'],
 ['inventory.txt','07','Текстова справка','Наличности в обикновен текст.','TEXT'],
 ['dispatch.txt','08','Експедиция','Списък за изписване по клиенти.','TEXT']
];
let generated = '';
function render() {
 const name = `warehouse-${String(select.selectedIndex + 1).padStart(2,'0')}`;
 document.querySelector('#source').href = `../data/${name}.xml`;
 const container = document.querySelector('#reports'); container.replaceChildren();
 for (const [file, number, title, description, type] of reports) {
  const link = document.createElement('a'); link.className = 'card'; link.href = `../reports/${name}/${file}`;
  const badge = document.createElement('small'); badge.textContent = `${number} / ${type}`;
  const heading = document.createElement('h3'); heading.textContent = title;
  const body = document.createElement('p'); body.textContent = description;
  link.append(badge, heading, body); container.append(link);
 }
 generated = ''; document.querySelector('#download').disabled = true;
 document.querySelector('#xml').textContent = 'Тук ще се покаже генерираният документ.';
 document.querySelector('#status').textContent = 'Готовност за създаване на избрания отчет.';
}
select.addEventListener('change', render); render();
document.querySelector('#generate').addEventListener('click', async () => {
 const index = select.selectedIndex;
 const button = document.querySelector('#generate'); button.disabled = true;
 const status = document.querySelector('#status');
 try {
  const xml = serialize(index);
  document.querySelector('#xml').textContent = xml;
  status.textContent = 'Валидиране…';
  const response = await fetch('/api/validate', {method:'POST', headers:{'Content-Type':'application/xml'}, body:xml});
  const result = await response.json();
  if (select.selectedIndex !== index) return;
  status.textContent = result.message;
  generated = result.valid ? xml : '';
  document.querySelector('#download').disabled = !result.valid;
 } catch (error) {status.textContent = 'Грешка: '+error.message+'. Стартирай scripts/server.py.';}
 finally {button.disabled = false;}
});
document.querySelector('#download').addEventListener('click', () => {
 if (!generated) return;
 const url = URL.createObjectURL(new Blob([generated], {type:'application/xml;charset=utf-8'}));
 const link = document.createElement('a'); link.href = url; link.download = `warehouse-${String(select.selectedIndex+1).padStart(2,'0')}.xml`;
 link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});
