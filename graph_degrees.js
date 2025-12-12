
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calculateDegrees(edgesString) {
  const degrees = {};
  
  // Dividir la cadena en pares de vértices (edges)
  const edges = edgesString.split(';');
  
  edges.forEach(edge => {
    if (edge.trim() === '') return;
    
    // Dividir cada par en origen y destino
    const parts = edge.split(':');
    const source = parts[0].trim();
    const destinations = parts[1] ? parts[1].trim().split('') : [];
    
    // Inicializar el vértice origen si no existe
    if (!degrees[source]) {
      degrees[source] = 0;
    }
    
    // Procesar cada destino
    destinations.forEach(dest => {
      if (dest === ':') return;
      
      // Incrementar grado del origen (out-degree)
      degrees[source]++;
      
      // Incrementar grado del destino (in-degree)
      if (!degrees[dest]) {
        degrees[dest] = 0;
      }
      degrees[dest]++;
    });
  });
  
  return degrees;
}

function formatOutput(degrees) {
  const vertices = Object.keys(degrees).sort();
  const result = vertices.map(vertex => `${vertex}=${degrees[vertex]}`).join(', ');
  return result;
}

function processInput() {
  let testCases = 0;
  let currentCase = 0;
  let results = [];
  
  console.log('Ingrese el número de casos de prueba:');
  
  rl.on('line', (line) => {
    if (testCases === 0) {
      testCases = parseInt(line);
      console.log(`\nIngrese el caso ${currentCase + 1}:`);
    } else {
      currentCase++;
      
      const degrees = calculateDegrees(line);
      const output = formatOutput(degrees);
      results.push(output);
      
      if (currentCase < testCases) {
        console.log(`\nIngrese el caso ${currentCase + 1}:`);
      } else {
        console.log('\n=== RESULTADOS ===');
        results.forEach((result, index) => {
          console.log(result);
        });
        rl.close();
      }
    }
  });
}

// Iniciar el programa
console.log('=== Calculadora de Grados de Vértices en Grafos Dirigidos ===\n');
console.log('Formato de entrada: A:BCD;B::C;D;D:BC');
console.log('(origen:destinos separados por ; para cada vértice)\n');

processInput();