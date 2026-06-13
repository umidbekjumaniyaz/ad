const Stack = require('./stack/Stack');
const Queue = require('./queue/Queue');
const PriorityQueue = require('./queue/PriorityQueue');
const BST = require('./tree/BST');
const HashTable = require('./hashing/HashTable');
const Graph = require('./graph/Graph');
const Dijkstra = require('./graph/Dijkstra');
const Prim = require('./graph/Prim');
const Kruskal = require('./graph/Kruskal');

function pause(ms = 2000) {
return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║   MA\'LUMOTLAR TUZILMASI VA ALGORITMLAR DEMO          ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// STACK DEMO
console.log('\n 1️ STEK (STACK) - Oxirgi kirgan birinchi chiqadi (LIFO)');
console.log('─────────────────────────────────────────────────────');
const stek = new Stack();
console.log(' 10 sonini stekka qo\'shamiz...');
stek.push(10);
await pause(1000);

console.log(' 20 sonini stekka qo\'shamiz...');
stek.push(20);
await pause(1000);

console.log(' 30 sonini stekka qo\'shamiz...');
stek.push(30);
await pause(1000);

console.log(' Stekda nima bor:');
stek.print();
await pause(1500);

console.log(' Stekdan chiqaramiz (pop):');
console.log('    Chiqqan qiymat:', stek.pop());
await pause(1000);

console.log(' Stekdagi yuqoridagi qiymat (peek):');
console.log('    Top qiymat:', stek.peek());
await pause(2000);

// QUEUE DEMO
console.log('\n\n 2️ NAVBAT (QUEUE) - Birinchi kirgan birinchi chiqadi (FIFO)');
console.log('─────────────────────────────────────────────────────');
const navbat = new Queue();
console.log(' Birinchi shaxs navbatga turadi (1)...');
navbat.enqueue('1-shaxs');
await pause(1000);

console.log(' Ikkinchi shaxs navbatga turadi (2)...');
navbat.enqueue('2-shaxs');
await pause(1000);

console.log(' Uchinchi shaxs navbatga turadi (3)...');
navbat.enqueue('3-shaxs');
await pause(1000);

console.log(' Navbat:', navbat.items);
await pause(1500);

console.log(' Birinchi navbatdagisi chiqadi (dequeue):');
console.log('   ', navbat.dequeue());
await pause(1000);

console.log(' Keyingi navbatdagisi:', navbat.front());
await pause(2000);

// PRIORITY QUEUE DEMO
console.log('\n\n 3️ USTUNLIK NAVBATI (PRIORITY QUEUE)');
console.log('─────────────────────────────────────────────────────');
const ustunlik_navbati = new PriorityQueue();
console.log(' Bemor A (ustunlik: 3 - oddiy)');
ustunlik_navbati.enqueue('Bemor A', 3);
await pause(1000);

console.log(' Bemor B (ustunlik: 1 - favqulodda)');
ustunlik_navbati.enqueue('Bemor B', 1);
await pause(1000);

console.log(' Bemor C (ustunlik: 2 - o\'rta)');
ustunlik_navbati.enqueue('Bemor C', 2);
await pause(1000);

console.log(' Bemorlar navbati (ustunlik bo\'yicha):\n   ');
ustunlik_navbati.print();
await pause(2000);

// BST DEMO
console.log('\n\n 4️ IKKILIK QIDIRUV DARAXTI (BST)');
console.log('─────────────────────────────────────────────────────');
const daraxti = new BST();
const raqamlar = [50, 30, 70, 20, 40, 60, 80];

for (let raqam of raqamlar) {
console.log(` ${raqam} sonini daraxtga joylashtirish...`);
daraxti.insert(raqam);
await pause(800);
}

console.log('\n Daraxtni in-order bo\'yicha o\'qish:', daraxti.inOrder());
await pause(1500);

console.log(' Daraxtni pre-order bo\'yicha o\'qish:', daraxti.preOrder());
await pause(1500);

console.log(' Daraxtni post-order bo\'yicha o\'qish:', daraxti.postOrder());
await pause(1500);

console.log(' 40 raqami daraxtda bormi? ' + (daraxti.search(40) ? ' HA' : ' YO\'Q'));
await pause(1000);

console.log(' 100 raqami daraxtda bormi? ' + (daraxti.search(100) ? ' HA' : ' YO\'Q'));
await pause(2000);

// HASH TABLE DEMO
console.log('\n\n 5️ XESH JADVALI (HASH TABLE)');
console.log('─────────────────────────────────────────────────────');
const jadvali = new HashTable();

console.log(' Ism: Shoxruzbek Abduraxmonov');
jadvali.set('ism', 'Shoxruzbek Abduraxmonov');
await pause(1000);

console.log(' Yosh: 25 yil');
jadvali.set('yosh', '25 yil');
await pause(1000);

console.log(' Shahar: Toshkent');
jadvali.set('shahar', 'Toshkent');
await pause(1000);

console.log('\n Ism kalitining qiymati:', jadvali.get('ism'));
await pause(1000);

console.log(' Yosh kalitining qiymati:', jadvali.get('yosh'));
await pause(1000);

console.log(' Barcha kalit-qiymatlar:');
console.log('   Kalitlar:', jadvali.keys());
console.log('   Qiymatlar:', jadvali.values());
await pause(2000);

// GRAPH & DIJKSTRA DEMO
console.log('\n\n 6️ GRAF VA DIJKSTRA ALGORITMI (ENG QISQA YO\'L)');
console.log('─────────────────────────────────────────────────────');
const graf = new Graph();

console.log(' Shaharlarni grafga qo\'shamiz: Toshkent, Xiva, Buxoro, Samarqand, Farg\'ona');
['Toshkent', 'Xiva', 'Bukhoro', 'Samarqand', 'Farg\'ona'].forEach(v => {
graf.addVertex(v);
});
await pause(1500);

console.log('\n Shaharlar o\'rtasidagi yo\'llarni qo\'shamiz (masofa bilan)...');
const yollar = [
['Toshkent', 'Xiva', 4],
['Toshkent', 'Bukhoro', 2],
['Xiva', 'Bukhoro', 1],
['Xiva', 'Samarqand', 5],
['Bukhoro', 'Samarqand', 8],
['Bukhoro', 'Farg\'ona', 10],
['Samarqand', 'Farg\'ona', 2]
];

for (let [a, b, m] of yollar) {
console.log(`   ${a} → ${b} (${m} km)`);
graf.addEdge(a, b, m);
await pause(600);
}

console.log('\n Toshkentdan barcha shaharlargacha eng qisqa yo\'llar:');
const { distances, previous } = Dijkstra.dijkstraAlgorithm(graf, 'Toshkent');
console.log('   ', distances);
await pause(1500);

const yo_l = Dijkstra.getPath(previous, 'Toshkent', 'Farg\'ona');
console.log('\n Toshkent → Farg\'ona eng qisqa yo\'li:', yo_l.join(' → '));
await pause(2000);

// PRIM MST DEMO
console.log('\n\n 7️ PRIM ALGORITMI (MINIMAL TARMOQ)');
console.log('─────────────────────────────────────────────────────');
console.log(' Minimal xarajat bilan internet tarmog\'ini quramiz...');
await pause(1500);

const primNatija = Prim.primMST(graf);
console.log(' Tanlanagan yo\'llar:');
primNatija.mst.forEach((el, i) => {
console.log(`   ${i+1}. ${el.u} → ${el.v} (${el.weight} km)`);
});
console.log(' Jami xarajat:', primNatija.totalWeight, 'km');
await pause(2000);

// KRUSKAL MST DEMO
console.log('\n\n 8️ KRUSKAL ALGORITMI (MINIMAL TARMOQ-2)');
console.log('─────────────────────────────────────────────────────');
console.log(' Kruskal usulida minimal tarmoqni quramiz...');
await pause(1500);

const qirralar = [
{ u: 0, v: 1, weight: 4 },
{ u: 0, v: 2, weight: 2 },
{ u: 1, v: 2, weight: 1 },
{ u: 1, v: 3, weight: 5 },
{ u: 2, v: 3, weight: 8 },
{ u: 2, v: 4, weight: 10 },
{ u: 3, v: 4, weight: 2 }
];

const kruskalNatija = Kruskal.kruskalMST(5, qirralar);
console.log(' Tanlanagan yo\'llar:');
kruskalNatija.mst.forEach((el, i) => {
console.log(`   ${i+1}. ${el.u} → ${el.v} (${el.weight} km)`);
});
console.log(' Jami xarajat:', kruskalNatija.totalWeight, 'km');
}

main();
